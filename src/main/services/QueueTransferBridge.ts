// Sends the running rows' transfer rates to a window, on their own cadence.
//
// Why a channel of its own rather than a field on QueueItem: a rate belongs to
// the transfer, not to the queue, and QueueItem is what the queue file holds.
// Keeping it here means there is nothing speed-shaped to strip before a save,
// and the renderer gets one small payload per tick covering every running row
// instead of a whole QueueItem per progress burst.
//
// It joins two services because neither alone has both halves: DownloadService
// emits the progress events that carry the rate, keyed by job, and QueueService
// says which row owns that job and whether it is still transferring.
//
// The feed is lazy. It ticks only while something has reported, sends one last
// payload when the final row drops out — so the renderer clears rather than
// freezing — and then stops until the next rate arrives.

import type {BrowserWindow} from 'electron'
import {IPC_CHANNELS} from '@shared/ipc.js'
import type {ProgressEvent, QueueTransferEventPayload} from '@shared/types.js'
import {QueueTransferSamples} from './download/queueTransferSamples.js'
import type {DownloadService} from './DownloadService.js'
import type {QueueService} from './QueueService.js'

// Fast enough to read as live, slow enough that a queue of running rows costs
// one small message per tick instead of one per progress line per job.
export const QUEUE_TRANSFER_TICK_MS = 500

export class QueueTransferBridge {
	private readonly samples = new QueueTransferSamples()
	private onProgress?: (event: ProgressEvent) => void
	private timer: NodeJS.Timeout | null = null
	// Whether the window currently holds a reading from us, so the feed sends a
	// clearing payload only when there is something to clear.
	private reported = false

	constructor(
		private readonly downloadService: DownloadService,
		private readonly queueService: QueueService,
		private readonly window: BrowserWindow
	) {}

	attach(): void {
		// off() instead of removeAllListeners() — preserves any external listeners.
		if (this.onProgress) this.downloadService.off('progress', this.onProgress)

		this.onProgress = (event: ProgressEvent) => {
			if (event.speedBps === undefined) return
			this.samples.record(event.jobId, event, Date.now())
			this.start()
		}

		this.downloadService.on('progress', this.onProgress)
	}

	detach(): void {
		if (this.onProgress) this.downloadService.off('progress', this.onProgress)
		this.onProgress = undefined
		this.stop()
		this.samples.clear()
		this.reported = false
	}

	private start(): void {
		if (this.timer) return
		this.timer = setInterval(() => this.tick(), QUEUE_TRANSFER_TICK_MS)
		// Electron's own lifecycle keeps main alive; this feed should not.
		this.timer.unref()
	}

	private stop(): void {
		if (!this.timer) return
		clearInterval(this.timer)
		this.timer = null
	}

	private tick(): void {
		if (this.window.isDestroyed()) {
			this.stop()
			return
		}
		const items = this.samples.collect(Date.now(), jobId => (typeof this.queueService.findByJobId === 'function' ? this.queueService.findByJobId(jobId) : this.queueService.snapshot().find(item => item.lastJobId === jobId)) ?? null)
		const empty = Object.keys(items).length === 0
		// Nothing to report and nothing on screen to clear: go quiet without
		// putting an empty payload on the wire.
		if (empty && !this.reported) {
			this.stop()
			return
		}
		const payload: QueueTransferEventPayload = {items}
		this.window.webContents.send(IPC_CHANNELS.queueEventTransfer, payload)
		this.reported = !empty
		// That payload cleared the window; stop until a rate arrives again.
		if (empty) this.stop()
	}
}
