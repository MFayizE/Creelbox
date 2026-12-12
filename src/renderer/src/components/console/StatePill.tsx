import type {LucideIcon} from 'lucide-react'
import type {ReactNode} from 'react'
import {cn} from '@renderer/lib/utils.js'

// The four readings a queue row or a probe can have. They are deliberately
// coarser than the queue's own nine statuses: a glanceable column wants four
// shapes, and the exact status is in the row's own words beside the pill.
export type StateTone = 'running' | 'waiting' | 'done' | 'stopped'

const TONE: Record<StateTone, string> = {running: 'console-state-run', waiting: 'console-state-wait', done: 'console-state-done', stopped: 'console-state-stop'}

export interface StatePillProps {
	tone: StateTone
	// The reading in words. Never omitted: the tone's colour is not the signal,
	// it only sorts the readings apart at a glance, and colour alone fails both
	// a colour-blind reader and a forced-colours theme.
	children: ReactNode
	icon?: LucideIcon
	testId?: string
	className?: string
}

export function StatePill({tone, children, icon: Icon, testId, className}: StatePillProps): ReactNode {
	return (
		<span className={cn('console-state', TONE[tone], className)} data-state-tone={tone} data-testid={testId}>
			{Icon ? <Icon aria-hidden className="size-3 shrink-0" /> : null}
			{children}
		</span>
	)
}
