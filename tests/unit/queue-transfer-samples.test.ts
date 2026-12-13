// @vitest-environment node

import {describe, expect, it} from 'vite-plus/test'
import {QueueTransferSamples, QUEUE_TRANSFER_STALE_MS} from '@main/services/download/queueTransferSamples.js'
import {STATUS_KEY} from '@shared/schemas.js'
import {makeItem} from '../shared/fixtures.js'

const RUNNING = makeItem({id: 'a', status: 'running', lastJobId: 'job-a'})

// Rows by the job they own, as the bridge resolves them at tick time.
function owner(...items: ReturnType<typeof makeItem>[]) {
	const byJobId = new Map(items.map(item => [item.lastJobId ?? '', item]))
	return (jobId: string) => byJobId.get(jobId) ?? null
}

describe('QueueTransferSamples', () => {
	it('a running row that reported a rate is collected with its speed and ETA', () => {
		const samples = new QueueTransferSamples()
		samples.record('job-a', {speedBps: 1024, etaSeconds: 12}, 1_000)

		expect(samples.collect(1_100, owner(RUNNING))).toEqual({a: {speedBps: 1024, etaSeconds: 12}})
	})

	it('a progress event with no rate records nothing', () => {
		const samples = new QueueTransferSamples()
		samples.record('job-a', {}, 1_000)

		expect(samples.collect(1_000, owner(RUNNING))).toEqual({})
	})

	it('a reading older than the stale window is dropped rather than repeated', () => {
		const samples = new QueueTransferSamples()
		samples.record('job-a', {speedBps: 1024}, 1_000)

		expect(samples.collect(1_000 + QUEUE_TRANSFER_STALE_MS, owner(RUNNING))).toEqual({a: {speedBps: 1024}})
		expect(samples.collect(1_001 + QUEUE_TRANSFER_STALE_MS, owner(RUNNING))).toEqual({})
		// Dropped for good: a later collect inside the window cannot resurrect it.
		expect(samples.size).toBe(0)
	})

	it('a fresh reading extends the window', () => {
		const samples = new QueueTransferSamples()
		samples.record('job-a', {speedBps: 1024}, 1_000)
		samples.record('job-a', {speedBps: 2048}, 3_000)

		expect(samples.collect(1_001 + QUEUE_TRANSFER_STALE_MS, owner(RUNNING))).toEqual({a: {speedBps: 2048}})
	})

	it.each(['paused-active', 'paused-held', 'done', 'error', 'cancelled'] as const)('a %s row reports no speed', status => {
		const samples = new QueueTransferSamples()
		samples.record('job-a', {speedBps: 1024}, 1_000)

		expect(samples.collect(1_100, owner(makeItem({id: 'a', status, lastJobId: 'job-a'})))).toEqual({})
	})

	it('a row whose last status is a post-download phase reports no speed', () => {
		const samples = new QueueTransferSamples()
		samples.record('job-a', {speedBps: 1024}, 1_000)
		const merging = makeItem({id: 'a', status: 'running', lastJobId: 'job-a', lastStatus: {key: STATUS_KEY.mergingFormats}})

		expect(samples.collect(1_100, owner(merging))).toEqual({})
	})

	it('a row that left the queue reports no speed', () => {
		const samples = new QueueTransferSamples()
		samples.record('job-a', {speedBps: 1024}, 1_000)

		expect(samples.collect(1_100, () => null)).toEqual({})
	})

	it('clear drops everything it held', () => {
		const samples = new QueueTransferSamples()
		samples.record('job-a', {speedBps: 1024}, 1_000)
		samples.clear()

		expect(samples.collect(1_100, owner(RUNNING))).toEqual({})
	})

	it('collects every running row that reported', () => {
		const samples = new QueueTransferSamples()
		samples.record('job-a', {speedBps: 1024, etaSeconds: 2}, 1_000)
		samples.record('job-b', {speedBps: 2048}, 1_000)

		const items = owner(RUNNING, makeItem({id: 'b', status: 'running', lastJobId: 'job-b'}))
		expect(samples.collect(1_100, items)).toEqual({a: {speedBps: 1024, etaSeconds: 2}, b: {speedBps: 2048}})
	})
})
