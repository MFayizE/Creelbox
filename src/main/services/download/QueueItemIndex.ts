import type {QueueItem} from '@shared/types.js'

/** Maintains O(1) lookup maps for queue item ids and active job ids synchronized with the backing items array. */
export class QueueItemIndex {
	private readonly indexById = new Map<string, number>()
	private readonly itemByJobId = new Map<string, QueueItem>()

	rebuild(items: readonly QueueItem[]): void {
		this.indexById.clear()
		this.itemByJobId.clear()
		for (let i = 0; i < items.length; i++) {
			const item = items[i]
			this.indexById.set(item.id, i)
			if (item.lastJobId) this.itemByJobId.set(item.lastJobId, item)
		}
	}

	indexOf(itemId: string): number {
		return this.indexById.get(itemId) ?? -1
	}

	findById(items: readonly QueueItem[], itemId: string): QueueItem | undefined {
		const idx = this.indexById.get(itemId)
		return idx === undefined ? undefined : items[idx]
	}

	findByJobId(jobId: string): QueueItem | undefined {
		return this.itemByJobId.get(jobId)
	}

	add(atIdx: number, added: readonly QueueItem[]): void {
		for (let offset = 0; offset < added.length; offset++) {
			const item = added[offset]
			this.indexById.set(item.id, atIdx + offset)
			if (item.lastJobId) this.itemByJobId.set(item.lastJobId, item)
		}
	}

	replaceAt(items: QueueItem[], idx: number, prev: QueueItem, next: QueueItem): void {
		items[idx] = next
		this.indexById.set(next.id, idx)
		if (prev.lastJobId && prev.lastJobId !== next.lastJobId && this.itemByJobId.get(prev.lastJobId)?.id === prev.id) {
			this.itemByJobId.delete(prev.lastJobId)
		}
		if (next.lastJobId) this.itemByJobId.set(next.lastJobId, next)
	}

	removeAt(items: QueueItem[], idx: number): QueueItem | undefined {
		const [removed] = items.splice(idx, 1)
		if (removed) {
			this.indexById.delete(removed.id)
			if (removed.lastJobId && this.itemByJobId.get(removed.lastJobId)?.id === removed.id) {
				this.itemByJobId.delete(removed.lastJobId)
			}
		}
		for (let i = idx; i < items.length; i++) {
			this.indexById.set(items[i].id, i)
		}
		return removed
	}
}
