import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Ban, CheckCircle2, CircleHelp, Clock, Loader2, Pause, PauseCircle, XCircle} from 'lucide-react'
import type {QueueItem, QueueItemStatus} from '@shared/types.js'
import type {StateTone} from '../console/StatePill.js'
import {Badge} from '../ui/badge.js'
import {QUEUE_STATUS_LABEL_KEYS} from './queueManagerActions.js'

// One reading of a row's state, shared by the table, cards, and inspector so
// they never drift apart.
const QUEUE_STATUS_META: Record<QueueItemStatus, {variant: 'secondary' | 'info' | 'accent' | 'warning' | 'success' | 'destructive'; icon: ReactNode}> = {
	probing: {variant: 'secondary', icon: <Loader2 size={12} className="animate-spin" aria-hidden />},
	'needs-choice': {variant: 'warning', icon: <CircleHelp size={12} aria-hidden />},
	pending: {variant: 'info', icon: <Clock size={12} aria-hidden />},
	running: {variant: 'accent', icon: <Loader2 size={12} className="animate-spin" aria-hidden />},
	'paused-held': {variant: 'warning', icon: <PauseCircle size={12} aria-hidden />},
	'paused-active': {variant: 'warning', icon: <Pause size={12} aria-hidden />},
	done: {variant: 'success', icon: <CheckCircle2 size={12} aria-hidden />},
	error: {variant: 'destructive', icon: <XCircle size={12} aria-hidden />},
	cancelled: {variant: 'secondary', icon: <Ban size={12} aria-hidden />}
}

export function QueueStatusBadge({item, testId, stateTone}: {item: QueueItem; testId?: string; stateTone?: StateTone}): ReactNode {
	const {t} = useTranslation()
	const meta = QUEUE_STATUS_META[item.status]
	return (
		<Badge variant={meta.variant} size="sm" className="h-auto min-h-4.5 max-w-full min-w-0 shrink-0 justify-start whitespace-nowrap py-0.5 text-start leading-tight tracking-wide uppercase" data-testid={testId} data-state-tone={stateTone}>
			{meta.icon}
			<span data-slot="badge-label" className="min-w-0">
				{t(QUEUE_STATUS_LABEL_KEYS[item.status])}
			</span>
		</Badge>
	)
}
