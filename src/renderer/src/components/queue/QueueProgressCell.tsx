import {memo, type ReactNode} from 'react'
import type {QueueItemStatus} from '@shared/types.js'
import {cn} from '@renderer/lib/utils.js'
import {Progress} from '../ui/progress.js'

// The bar reads the row's state, as the prototype's does: a stalled download
// should not look like one that is still moving.
const TRACK_TONE: Partial<Record<QueueItemStatus, string>> = {error: '[&_[data-slot=progress-indicator]]:bg-destructive', cancelled: '[&_[data-slot=progress-indicator]]:bg-muted-foreground', 'paused-active': '[&_[data-slot=progress-indicator]]:bg-warning', 'paused-held': '[&_[data-slot=progress-indicator]]:bg-warning'}

export const QueueProgressCell = memo(function QueueProgressCell({value, status}: {value: number; status: QueueItemStatus}): ReactNode {
	return (
		<div className="min-w-24 max-w-32">
			{/* Percent left, room for the rate on the right, as the prototype lays it
			    out; the rate itself arrives with the transfer telemetry. */}
			<div className="flex items-baseline justify-between gap-2 font-mono text-xs text-muted-foreground">
				<span>{Math.round(value)}%</span>
			</div>
			<Progress value={value} className={cn('mt-1 gap-0 [&_[data-slot=progress-track]]:h-[5px]', TRACK_TONE[status])} />
		</div>
	)
})
