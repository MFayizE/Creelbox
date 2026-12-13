// Reading the rows' transfer rates out of the store.
//
// The state is whatever the last queue:event:transfer carried, whole: a row
// that stopped reporting is absent, so a rate is never older than one tick and
// never has to be aged here. Both selectors therefore just read the map — a
// missing row means no rate, not a stale one.

import type {QueueTransferSample} from '@shared/types.js'

export interface QueueTransferState {
	queueTransfers: Record<string, QueueTransferSample>
}

// What the row is moving right now, with the time left at that rate; null when
// it is not transferring (pending, paused, finished, cancelled, merging) or
// has gone quiet.
export function selectItemTransfer(state: QueueTransferState, itemId: string): QueueTransferSample | null {
	return state.queueTransfers[itemId] ?? null
}

// Bytes per second across every row still reporting — 0 when none is. Summed
// from one payload, so the total always matches the per-row numbers on screen.
export function selectTotalTransferBps(state: QueueTransferState): number {
	let total = 0
	for (const sample of Object.values(state.queueTransfers)) total += sample.speedBps
	return total
}
