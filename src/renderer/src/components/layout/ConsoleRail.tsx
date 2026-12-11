import {useEffect, type ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Compass, Inbox, Link2, Settings, Users, type LucideIcon} from 'lucide-react'
import {cn} from '@renderer/lib/utils.js'
import {Badge} from '../ui/badge.js'
import {TabsList, TabsTrigger} from '../ui/tabs.js'
import {SpeechBubble} from '../shared/SpeechBubble.js'
import {Hint} from '../shared/Hint.js'
import type {ProfilesTab} from '../wizard/homeTabRoute.js'

const QUEUE_TAB_TIP_VISIBLE_MS = 5_000

// The rail's full height is set in styles.css, not here -- see the note there.
//
// A rail destination is a square: the icon carries it and the label is read out
// rather than drawn. That is the whole reason the rail can be this narrow, and
// why every destination needs a Hint -- without one the button is unlabelled to
// anyone using a pointer.
//
// The gap above (gap-4) is set by what the squares paint, not by the squares.
// Selection and focus each draw a ring about 3px beyond the box, arrow keys can
// put the two on neighbours, and the spacing test asks for 8px of clear air
// between painted edges. The old pills were inset far enough to hold their own
// rings; these fill the button, so the room comes from the gap instead.
const RAIL_BUTTON = 'size-11 shrink-0 flex-none justify-center rounded-lg p-0 [&_svg:not([class*=size-])]:size-5'

interface ConsoleRailProps {
	queueCue: ReactNode
	exploreEnabled: boolean
	exploreNoticeSeen: boolean
	queueCount: number
	attentionCount: number
	queueIsActive: boolean
}

// The app's one navigation: five destinations, always on screen. It is a
// TabsList, so base-ui keeps arrow-key roving and aria-selected correct and the
// vertical orientation moves the active indicator to the inline end by itself.
export function ConsoleRail({queueCue, exploreEnabled, exploreNoticeSeen, queueCount, attentionCount, queueIsActive}: ConsoleRailProps): ReactNode {
	const {t} = useTranslation()
	return (
		<TabsList variant="line" className="console-rail w-14 shrink-0 flex-col justify-start gap-4 border-e border-border py-3" aria-label={t('wizard.tabsNavAria')} data-testid="console-rail">
			<RailDestination value="download" icon={Link2} label={t('wizard.steps.url')} />
			{exploreEnabled ? <ExploreDestination exploreNoticeSeen={exploreNoticeSeen} /> : null}
			{/* The cue is anchored here, not on the rail: which row the queue is on
			    depends on whether Explore is switched on. */}
			<div className="relative flex">
				<QueueDestination queueCount={queueCount} attentionCount={attentionCount} queueIsActive={queueIsActive} />
				{queueCue}
			</div>
			<RailDestination value="profiles" icon={Users} label={t('wizard.url.tabs.profiles')} />

			{/* Settings sits apart from the four places you work, as the prototype has it.
			    The theme control stays in the footer: it is a three-way choice
			    (light/system/dark), and the prototype's single flip button in this spot
			    would have cost the system option. */}
			<div className="flex-1" aria-hidden />
			<RailDestination value="settings" icon={Settings} label={t('wizard.url.tabs.settings')} />
		</TabsList>
	)
}

function RailDestination({icon: Icon, label, value, className, children}: {icon: LucideIcon; label: string; value: ProfilesTab; className?: string; children?: ReactNode}): ReactNode {
	return (
		<Hint label={label}>
			<TabsTrigger value={value} className={cn('relative', RAIL_BUTTON, className)} data-testid={`home-tab-${value}`}>
				<Icon aria-hidden />
				<span className="sr-only">{label}</span>
				{children}
			</TabsTrigger>
		</Hint>
	)
}

function ExploreDestination({exploreNoticeSeen}: {exploreNoticeSeen: boolean}): ReactNode {
	const {t} = useTranslation()
	return (
		<RailDestination value="explore" icon={Compass} label={t('explore.tabLabel')} className="explore-tab-trigger">
			{exploreNoticeSeen ? null : <span className="explore-new-dot absolute end-1.5 top-1.5 size-2 rounded-full" aria-label={t('explore.newBadge')} />}
		</RailDestination>
	)
}

function QueueDestination({queueCount, attentionCount, queueIsActive}: {queueCount: number; attentionCount: number; queueIsActive: boolean}): ReactNode {
	const {t} = useTranslation()
	// One hint for the destination and its attention badge: nested hints would open together.
	const hint = [t('queue.tabLabel'), attentionCount > 0 ? t('queue.attentionBadge', {count: attentionCount}) : null].filter(Boolean).join(' · ')
	return (
		<Hint label={hint}>
			<TabsTrigger value="queue" data-testid="home-tab-queue" data-queue-active={queueIsActive ? 'true' : undefined} className={cn('downloads-tab-trigger relative', RAIL_BUTTON, queueIsActive && 'queue-tab-working')}>
				<Inbox aria-hidden />
				<span className="sr-only">{t('queue.tabLabel')}</span>
				<QueueCountBadge queueCount={queueCount} attentionCount={attentionCount} />
			</TabsTrigger>
		</Hint>
	)
}

// On the rail the count rides the icon's corner rather than following a label.
const BADGE_ON_ICON = 'download-count-badge pointer-events-none absolute -end-0.5 -top-0.5 min-w-4 px-1 font-mono'

function QueueCountBadge({queueCount, attentionCount}: {queueCount: number; attentionCount: number}): ReactNode {
	const {t} = useTranslation()
	if (attentionCount > 0) {
		return (
			<Badge variant="warning" size="sm" className={BADGE_ON_ICON} aria-label={t('queue.attentionBadge', {count: attentionCount})} data-testid="downloads-attention-badge">
				{attentionCount}
			</Badge>
		)
	}
	if (queueCount > 0) {
		return (
			<Badge variant="secondary" size="sm" className={BADGE_ON_ICON}>
				{queueCount}
			</Badge>
		)
	}
	return null
}

// Points out of the rail at the queue, so the tail runs along the inline axis
// now rather than down from a bar overhead. SpeechBubble mirrors it in RTL.
//
// `w-max` because the containing block is the rail: absolutely positioned, the
// bubble would otherwise shrink to wrap inside 56px and read as a column one
// word wide.
export function QueueTabFirstRunCue({onDismiss, persistent = false}: {onDismiss: () => void; persistent?: boolean}): ReactNode {
	const {t} = useTranslation()

	useEffect(() => {
		if (persistent) return undefined
		const timeout = window.setTimeout(onDismiss, QUEUE_TAB_TIP_VISIBLE_MS)
		return () => window.clearTimeout(timeout)
	}, [onDismiss, persistent])

	return (
		<div className="pointer-events-none absolute start-full top-1/2 z-30 ms-2 flex -translate-y-1/2" data-testid="queue-tab-first-run-cue">
			<div className="nudge-in pointer-events-auto w-max max-w-[min(20rem,calc(100vw-5rem))]">
				<SpeechBubble tail="start">{t('queue.tabTip')}</SpeechBubble>
			</div>
		</div>
	)
}
