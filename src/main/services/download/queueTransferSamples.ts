// Transfer rates for the jobs that are moving bytes right now. Pure store, no
// timers and no I/O: QueueTransferBridge feeds it progress events and reads it
// on a tick.
//
// Deliberately apart from QueueItem. A rate is a reading, not queue state, so
// keeping it here means it cannot ride the queue snapshot into the queue file
// — there is no field to strip on the way to disk.
//
// Keyed by job, like the progress events that fill it, and resolved to rows
// only when read, so a progress burst costs no queue lookups.
//
// Two rules make a rate decay instead of freezing at its last value:
//   - a reading older than QUEUE_TRANSFER_STALE_MS is dropped, so a job that
//     stalls or whose process dies without a status event stops reporting;
//   - a row is reported only while it is actually transferring, which means
//     running and not yet in a post-download phase (merging, converting…),
//     where yt-dlp's straggling progress lines no longer describe a transfer.

import {POST_DOWNLOAD_PHASES} from './QueueJobProgress.js'
import {QUEUE_STATUS} from '@shared/schemas.js'
import type {QueueItem, QueueTransferSample} from '@shared/types.js'

// How long a reading stands in for the current rate. yt-dlp reports several
// times a second while transferring, so this is many missed reports, not one.
export const QUEUE_TRANSFER_STALE_MS = 3_000

interface TimedSample extends QueueTransferSample {
	at: number
}

// The row that owns a job, or null when none does any more.
export type QueueJobOwner = (jobId: string) => QueueItem | null

function isTransferring(item: QueueItem): boolean {
	if (item.status !== QUEUE_STATUS.running) return false
	const lastKey = item.lastStatus?.key
	return !(lastKey && POST_DOWNLOAD_PHASES.has(lastKey))
}

export class QueueTransferSamples {
	private readonly samples = new Map<string, TimedSample>()

	get size(): number {
		return this.samples.size
	}

	// A progress event with no rate in it leaves the previous reading alone to
	// age out on its own — yt-dlp interleaves plain lines with structured ones.
	record(jobId: string, event: {speedBps?: number; etaSeconds?: number}, now: number): void {
		if (event.speedBps === undefined) return
		this.samples.set(jobId, {speedBps: event.speedBps, ...(event.etaSeconds === undefined ? {} : {etaSeconds: event.etaSeconds}), at: now})
	}

	clear(): void {
		this.samples.clear()
	}

	// The payload's `items`: every row still reporting at `now`, keyed by row so
	// the renderer can pair it with the queue. Stale readings are deleted as
	// they are read, so the map stays the size of the transferring set.
	collect(now: number, owner: QueueJobOwner): Record<string, QueueTransferSample> {
		const items: Record<string, QueueTransferSample> = {}
		for (const [jobId, sample] of this.samples) {
			if (now - sample.at > QUEUE_TRANSFER_STALE_MS) {
				this.samples.delete(jobId)
				continue
			}
			const item = owner(jobId)
			if (!item || !isTransferring(item)) continue
			const {at: _at, ...reading} = sample
			items[item.id] = reading
		}
		return items
	}
}
