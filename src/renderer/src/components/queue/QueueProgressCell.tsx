import {memo, type ReactNode} from 'react'
import {useShallow} from 'zustand/react/shallow'
import type {QueueItemStatus} from '@shared/types.js'
import {cn} from '@renderer/lib/utils.js'
import {Progress} from '../ui/progress.js'
import {selectItemTransfer} from '../../store/queueTransfers.js'
import {useAppStore} from '../../store/useAppStore.js'

// Binary, as every other rate and size in the app is spelled; the sheet writes
// MB, but a decimal header over binary rows would not add up.
function rateLabel(bytesPerSecond: number): string {
	if (bytesPerSecond >= 1024 ** 2) return `${(bytesPerSecond / 1024 ** 2).toFixed(1)} MiB/s`
	return `${Math.max(1, Math.round(bytesPerSecond / 1024))} KiB/s`
}

// The bar reads the row's state, as the prototype's does: a stalled download
// should not look like one that is still moving.
const TRACK_TONE: Partial<Record<QueueItemStatus, string>> = {error: '[&_[data-slot=progress-indicator]]:bg-destructive', cancelled: '[&_[data-slot=progress-indicator]]:bg-muted-foreground', 'paused-active': '[&_[data-slot=progress-indicator]]:bg-warning', 'paused-held': '[&_[data-slot=progress-indicator]]:bg-warning'}

export const QueueProgressCell = memo(function QueueProgressCell({value, status, itemId}: {value: number; status: QueueItemStatus; itemId: string}): ReactNode {
	// Only this row's reading, held by value: the feed replaces the whole map
	// several times a second, and a row that is not moving must not re-render.
	const speedBps = useAppStore(useShallow(state => selectItemTransfer(state, itemId)?.speedBps ?? 0))

	return (
		<div className="min-w-24 max-w-32">
			{/* Percent left, room for the rate on the right, as the prototype lays it
			    out; the rate itself arrives with the transfer telemetry. */}
			<div className="flex items-baseline justify-between gap-2 font-mono text-xs text-muted-foreground">
				<span>{Math.round(value)}%</span>
				{speedBps > 0 ? (
					<span className="truncate text-subtle-foreground" data-testid={`queue-row-rate-${itemId}`}>
						{rateLabel(speedBps)}
					</span>
				) : null}
			</div>
			<Progress value={value} className={cn('mt-1 gap-0 [&_[data-slot=progress-track]]:h-[5px]', TRACK_TONE[status])} />
		</div>
	)
})
