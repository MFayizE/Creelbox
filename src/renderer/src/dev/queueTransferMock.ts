// The transfer feed, for the renderer-only mock app (`bun run dev:mock`).
//
// Stands in for QueueTransferBridge: it pushes a rate for every mock row that
// is running, and one empty payload once the last of them stops — the same
// shape the real feed has, so the Downloads screen can be built and watched
// without Electron. Unlike the real one it keeps its timer while anything is
// listening; a dev mock has no IPC to spare.

import type {QueueItem, QueueTransferEventPayload, QueueTransferSample} from '@shared/types.js'
import {QUEUE_STATUS} from '@shared/schemas.js'

const TICK_MS = 500
// Wanders around 12 MB/s so the numbers move the way a real transfer's do.
const BASE_BPS = 12 * 1024 * 1024

type Listener = (event: QueueTransferEventPayload) => void

function sample(item: QueueItem): QueueTransferSample {
	const speedBps = Math.round(BASE_BPS * (0.6 + Math.random() * 0.8))
	return {speedBps, etaSeconds: Math.round(Math.max(0, 100 - item.progressPercent) * 0.9) + 1}
}

export function createQueueTransferMock(items: () => QueueItem[]) {
	const listeners = new Set<Listener>()
	let timer: number | null = null
	let reported = false

	const tick = (): void => {
		const running: Record<string, QueueTransferSample> = {}
		for (const item of items()) if (item.status === QUEUE_STATUS.running) running[item.id] = sample(item)
		const empty = Object.keys(running).length === 0
		// Quiet while nothing moves, bar the one payload that clears the screen.
		if (empty && !reported) return
		reported = !empty
		for (const listener of listeners) listener({items: running})
	}

	return (listener: Listener): (() => void) => {
		listeners.add(listener)
		timer ??= window.setInterval(tick, TICK_MS)
		return () => {
			listeners.delete(listener)
			if (listeners.size > 0 || timer === null) return
			window.clearInterval(timer)
			timer = null
		}
	}
}
