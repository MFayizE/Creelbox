import type {BrowserWindow} from 'electron'
import {IPC_CHANNELS} from '@shared/ipc.js'
import type {ProbeProgressEvent} from '@shared/types.js'
import type {ProbeService} from './ProbeService.js'

const PROBE_PROGRESS_INTERVAL_MS = 80

export class ProbeEventBridge {
	private onProgress?: (event: ProbeProgressEvent) => void
	private pending: ProbeProgressEvent | null = null
	private timer: ReturnType<typeof setTimeout> | null = null
	private lastSentAt = 0

	constructor(
		private readonly probeService: ProbeService,
		private readonly window: BrowserWindow
	) {}

	attach(): void {
		if (this.onProgress) this.probeService.off('progress', this.onProgress)

		this.onProgress = event => {
			if (this.window.isDestroyed()) return
			const now = Date.now()
			if (this.timer === null && now - this.lastSentAt >= PROBE_PROGRESS_INTERVAL_MS) {
				this.lastSentAt = now
				this.window.webContents.send(IPC_CHANNELS.downloadsProbeProgress, event)
				return
			}
			this.pending = event
			if (this.timer === null) {
				const wait = Math.max(0, PROBE_PROGRESS_INTERVAL_MS - (now - this.lastSentAt))
				this.timer = setTimeout(() => {
					this.timer = null
					const next = this.pending
					this.pending = null
					if (!next || this.window.isDestroyed()) return
					this.lastSentAt = Date.now()
					this.window.webContents.send(IPC_CHANNELS.downloadsProbeProgress, next)
				}, wait)
			}
		}

		this.probeService.on('progress', this.onProgress)
	}

	detach(): void {
		if (this.timer !== null) {
			clearTimeout(this.timer)
			this.timer = null
		}
		this.pending = null
		if (this.onProgress) this.probeService.off('progress', this.onProgress)
		this.onProgress = undefined
	}
}
