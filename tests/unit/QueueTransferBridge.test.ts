// @vitest-environment node

import {afterEach, beforeEach, describe, expect, it, vi} from 'vite-plus/test'
import {EventEmitter} from 'node:events'

vi.mock('electron', () => ({app: {getVersion: vi.fn().mockReturnValue('1.0.0'), getName: vi.fn().mockReturnValue('creelbox')}, ipcMain: {handle: vi.fn(), removeHandler: vi.fn()}}))

import {QueueTransferBridge, QUEUE_TRANSFER_TICK_MS} from '@main/services/QueueTransferBridge.js'
import {QUEUE_TRANSFER_STALE_MS} from '@main/services/download/queueTransferSamples.js'
import type {DownloadService} from '@main/services/DownloadService.js'
import type {QueueService} from '@main/services/QueueService.js'
import {IPC_CHANNELS} from '@shared/ipc.js'
import type {ProgressEvent, QueueItem, QueueTransferEventPayload} from '@shared/types.js'
import {makeItem} from '../shared/fixtures.js'

function progress(jobId: string, speedBps?: number, etaSeconds?: number): ProgressEvent {
	return {jobId, line: '[yt-dlp-bridge:progress] {}', at: '2026-06-18T10:00:00.000Z', ...(speedBps === undefined ? {} : {speedBps}), ...(etaSeconds === undefined ? {} : {etaSeconds})}
}

function makeDownloadService() {
	return new EventEmitter() as unknown as DownloadService & EventEmitter
}

// QueueService's constructor has heavy deps; the bridge only reads its snapshot.
function makeQueueService(items: QueueItem[]) {
	const snapshot = vi.fn().mockReturnValue(items)
	return {service: {snapshot} as unknown as QueueService, snapshot}
}

function makeWindow() {
	const send = vi.fn()
	const destroyed = {value: false}
	const window = {webContents: {send}, isDestroyed: () => destroyed.value} as unknown as Electron.BrowserWindow
	return {window, send, destroyed}
}

function transfers(send: ReturnType<typeof vi.fn>): QueueTransferEventPayload[] {
	return send.mock.calls.filter(([channel]) => channel === IPC_CHANNELS.queueEventTransfer).map(([, payload]) => payload as QueueTransferEventPayload)
}

const RUNNING = makeItem({id: 'item-a', status: 'running', lastJobId: 'job-a'})

beforeEach(() => {
	vi.useFakeTimers()
})

afterEach(() => {
	vi.useRealTimers()
})

describe('QueueTransferBridge', () => {
	it('a running job that reports a rate reaches the window keyed by item id', () => {
		const downloads = makeDownloadService()
		const {service} = makeQueueService([RUNNING])
		const {window, send} = makeWindow()
		new QueueTransferBridge(downloads, service, window).attach()

		downloads.emit('progress', progress('job-a', 1_048_576, 5))
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS)

		expect(transfers(send)).toEqual([{items: {'item-a': {speedBps: 1_048_576, etaSeconds: 5}}}])
	})

	it('nothing is sent while no job reports a rate', () => {
		const downloads = makeDownloadService()
		const {service} = makeQueueService([RUNNING])
		const {window, send} = makeWindow()
		new QueueTransferBridge(downloads, service, window).attach()

		downloads.emit('progress', progress('job-a'))
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS * 4)

		expect(transfers(send)).toEqual([])
	})

	it('a rate that stops arriving decays to nothing, and the feed then goes quiet', () => {
		const downloads = makeDownloadService()
		const {service} = makeQueueService([RUNNING])
		const {window, send} = makeWindow()
		new QueueTransferBridge(downloads, service, window).attach()

		downloads.emit('progress', progress('job-a', 2_000))
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS)
		expect(transfers(send).at(-1)).toEqual({items: {'item-a': {speedBps: 2_000}}})

		// Past the stale window the row drops out; the clearing payload is sent
		// once and no further tick follows it.
		vi.advanceTimersByTime(QUEUE_TRANSFER_STALE_MS + QUEUE_TRANSFER_TICK_MS)
		expect(transfers(send).at(-1)).toEqual({items: {}})
		const sentSoFar = transfers(send).length
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS * 10)
		expect(transfers(send)).toHaveLength(sentSoFar)
	})

	it('a new rate after the feed went quiet starts it again', () => {
		const downloads = makeDownloadService()
		const {service} = makeQueueService([RUNNING])
		const {window, send} = makeWindow()
		new QueueTransferBridge(downloads, service, window).attach()

		downloads.emit('progress', progress('job-a', 2_000))
		vi.advanceTimersByTime(QUEUE_TRANSFER_STALE_MS + QUEUE_TRANSFER_TICK_MS * 2)
		send.mockClear()

		downloads.emit('progress', progress('job-a', 4_000))
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS)

		expect(transfers(send)).toEqual([{items: {'item-a': {speedBps: 4_000}}}])
	})

	it('a row that pauses mid-transfer is cleared rather than left at its last rate', () => {
		const downloads = makeDownloadService()
		const {service, snapshot} = makeQueueService([RUNNING])
		const {window, send} = makeWindow()
		new QueueTransferBridge(downloads, service, window).attach()

		downloads.emit('progress', progress('job-a', 2_000))
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS)
		snapshot.mockReturnValue([makeItem({id: 'item-a', status: 'paused-active', lastJobId: 'job-a'})])
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS)

		expect(transfers(send)).toEqual([{items: {'item-a': {speedBps: 2_000}}}, {items: {}}])
	})

	it('one payload carries every running row, so the renderer can total them from a single reading', () => {
		const downloads = makeDownloadService()
		const {service} = makeQueueService([RUNNING, makeItem({id: 'item-b', status: 'running', lastJobId: 'job-b'})])
		const {window, send} = makeWindow()
		new QueueTransferBridge(downloads, service, window).attach()

		downloads.emit('progress', progress('job-a', 1_000, 10))
		downloads.emit('progress', progress('job-b', 3_000))
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS)

		expect(transfers(send)).toEqual([{items: {'item-a': {speedBps: 1_000, etaSeconds: 10}, 'item-b': {speedBps: 3_000}}}])
	})

	it('a progress event for a job no row owns puts nothing on the wire', () => {
		const downloads = makeDownloadService()
		const {service} = makeQueueService([RUNNING])
		const {window, send} = makeWindow()
		new QueueTransferBridge(downloads, service, window).attach()

		downloads.emit('progress', progress('job-gone', 9_000))
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS * 2)

		expect(transfers(send)).toEqual([])
	})

	it('detach stops the feed and drops what it had', () => {
		const downloads = makeDownloadService()
		const {service} = makeQueueService([RUNNING])
		const {window, send} = makeWindow()
		const bridge = new QueueTransferBridge(downloads, service, window)
		bridge.attach()

		downloads.emit('progress', progress('job-a', 2_000))
		bridge.detach()
		downloads.emit('progress', progress('job-a', 2_000))
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS * 4)

		expect(transfers(send)).toEqual([])
	})

	it('attach twice does not double the feed', () => {
		const downloads = makeDownloadService()
		const {service} = makeQueueService([RUNNING])
		const {window, send} = makeWindow()
		const bridge = new QueueTransferBridge(downloads, service, window)
		bridge.attach()
		bridge.attach()

		downloads.emit('progress', progress('job-a', 2_000))
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS)

		expect(transfers(send)).toHaveLength(1)
	})

	it('a destroyed window stops the feed instead of sending into it', () => {
		const downloads = makeDownloadService()
		const {service} = makeQueueService([RUNNING])
		const {window, send, destroyed} = makeWindow()
		new QueueTransferBridge(downloads, service, window).attach()

		downloads.emit('progress', progress('job-a', 2_000))
		destroyed.value = true
		vi.advanceTimersByTime(QUEUE_TRANSFER_TICK_MS * 4)

		expect(transfers(send)).toEqual([])
	})
})
