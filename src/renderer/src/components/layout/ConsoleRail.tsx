import {useCallback, useEffect, useRef, type ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Compass, Inbox, Link2, Settings, Users, type LucideIcon} from 'lucide-react'
import {cn} from '@renderer/lib/utils.js'
import appIcon from '@renderer/assets/App-icon-HQ.png'
import {Badge} from '../ui/badge.js'
import {Button} from '../ui/button.js'
import {SpeechBubble} from '../shared/SpeechBubble.js'
import {Hint} from '../shared/Hint.js'
import {ThemeCycleButton} from '../system/ThemeToggle.js'
import type {ProfilesTab} from '@shared/schemas.js'
import {useAppStore} from '../../store/useAppStore.js'

const QUEUE_TAB_TIP_VISIBLE_MS = 5_000

// The rail belongs to the shell, not to a screen, so it is a `nav` of links
// rather than a TabsList. It used to be the latter, which bought arrow-key
// roving and aria-selected for free -- but only while every destination was a
// tab panel of one Tabs root. The wizard is not a panel: it replaces the work
// area outright. Tying navigation to Tabs is what made the rail vanish the
// moment you started a download, which is the thing this is fixing.
//
// What Tabs gave away has to be paid for here: `aria-current`, and the roving
// below.
//
// Focus draws an outline rather than a ring. A ring is a box-shadow, and
// forced colours throws shadows away: under a high-contrast theme the
// keyboard user would have had no focus marker at all on the one control
// that moves them around the app.
//
// `outline-solid` is not decoration: the Button primitive sets `outline-none`,
// which in Tailwind v4 leaves `--tw-outline-style: none`, so a width alone
// draws nothing. The whole app's buttons share that, and fixing it there is
// its own change.
//
// A rail destination is a square: the icon carries it and the label is read out
// rather than drawn. That is the whole reason the rail can be this narrow, and
// why every destination needs a Hint -- without one the button is unlabelled to
// anyone using a pointer.
//
// The gap (gap-4) is set by what the squares paint, not by the squares.
// Selection and focus each draw a ring about 3px beyond the box, arrow keys can
// put the two on neighbours, and the spacing test asks for 8px of clear air
// between painted edges.
const RAIL_BUTTON = 'relative size-11 shrink-0 flex-none grid place-items-center rounded-lg border-0 bg-transparent text-muted-foreground cursor-pointer focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg]:size-5'

export interface ConsoleRailProps {
	activeTab: ProfilesTab
	queueCue?: ReactNode
	settingsCue?: ReactNode
	settingsNudging?: boolean
	exploreEnabled: boolean
	exploreNoticeSeen: boolean
	queueCount: number
	attentionCount: number
	queueIsActive: boolean
}

// The app's one navigation: five destinations, on screen wherever you are.
export function ConsoleRail({activeTab, queueCue, settingsCue, settingsNudging, exploreEnabled, exploreNoticeSeen, queueCount, attentionCount, queueIsActive}: ConsoleRailProps): ReactNode {
	const {t} = useTranslation()
	const railRef = useRef<HTMLElement>(null)

	// Up/Down moves between destinations and wraps, which is what a vertical
	// menubar does and what base-ui used to do for us. Home/End jump the ends.
	//
	// It rides the destinations rather than the `nav` because a listener on a
	// non-interactive container is a genuine a11y smell, not only a lint rule:
	// the keys have to reach something focusable to be any use. The theme button
	// is deliberately outside the roving set -- it is an action, not a place, so
	// Tab reaches it and the arrows stay about navigation.
	const onKeyDown = useCallback((event: React.KeyboardEvent<HTMLElement>) => {
		const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End']
		if (!keys.includes(event.key)) return
		const rail = railRef.current
		if (!rail) return
		const items = [...rail.querySelectorAll<HTMLButtonElement>('[data-rail-destination]')]
		if (items.length === 0) return
		const current = items.indexOf(document.activeElement as HTMLButtonElement)
		event.preventDefault()
		const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : current < 0 ? 0 : (current + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length
		items[next]?.focus()
	}, [])

	return (
		<nav ref={railRef} className="console-rail flex w-14 shrink-0 flex-col items-center gap-4 border-e border-border py-3" aria-label={t('wizard.tabsNavAria')} data-testid="console-rail">
			{/* The mark is the prototype's, and it is not a destination: clicking it
			    would either do nothing or duplicate Download. It is decoration with a
			    name, so it is hidden from the reading order. */}
			<img src={appIcon} alt="" aria-hidden className="mb-2 size-7 shrink-0 rounded-md" data-testid="rail-mark" />

			<RailDestination value="download" activeTab={activeTab} icon={Link2} label={t('wizard.steps.url')} onKeyDown={onKeyDown} />
			{exploreEnabled ? <ExploreDestination activeTab={activeTab} exploreNoticeSeen={exploreNoticeSeen} onKeyDown={onKeyDown} /> : null}
			{/* The cue is anchored here, not on the rail: which row the queue is on
			    depends on whether Explore is switched on. */}
			<div className="relative flex">
				<QueueDestination activeTab={activeTab} queueCount={queueCount} attentionCount={attentionCount} queueIsActive={queueIsActive} onKeyDown={onKeyDown} />
				{queueCue}
			</div>
			<RailDestination value="profiles" activeTab={activeTab} icon={Users} label={t('wizard.url.tabs.profiles')} onKeyDown={onKeyDown} />

			{/* Settings sits apart from the four places you work, as the prototype has
			    it, with the theme button above it. */}
			<div className="flex-1" aria-hidden />
			<ThemeCycleButton className={RAIL_BUTTON} />
			<div className="relative flex">
				<RailDestination
					value="settings"
					activeTab={activeTab}
					icon={Settings}
					label={t('wizard.url.tabs.settings')}
					onKeyDown={onKeyDown}
					// Feedback lives behind this destination now, so it is what the
					// nudge pulses at -- the button it used to pulse is gone. The hint
					// stands down while it pulses: both open on the same side, and a
					// tooltip over the nudge would hide the thing asking to be read.
					hint={settingsNudging ? '' : undefined}
					className={cn(settingsNudging && 'feedback-btn-nudging')}
				/>
				{settingsCue}
			</div>
		</nav>
	)
}

function RailDestination({
	icon: Icon,
	label,
	value,
	activeTab,
	className,
	children,
	hint,
	queueActive,
	onKeyDown
}: {
	icon: LucideIcon
	label: string
	value: ProfilesTab
	activeTab: ProfilesTab
	className?: string
	children?: ReactNode
	hint?: string
	queueActive?: boolean
	onKeyDown?: (event: React.KeyboardEvent<HTMLElement>) => void
}): ReactNode {
	const isActive = activeTab === value
	// Not the hash alone: the home tabs and the wizard step are separate state,
	// so from inside the wizard a hash change would move the rail's highlight
	// under a screen that never changed. The rail is on screen on every step now,
	// so every destination has to work from every step. openHomeTab is what
	// Settings already used for exactly this reason.
	const openHomeTab = useAppStore(state => state.openHomeTab)
	return (
		<Hint label={hint ?? label}>
			<Button
				type="button"
				variant="ghost"
				size="icon"
				data-rail-destination=""
				onKeyDown={onKeyDown}
				aria-current={isActive ? 'page' : undefined}
				data-active={isActive ? '' : undefined}
				data-queue-active={queueActive ? 'true' : undefined}
				onClick={() => openHomeTab(value)}
				className={cn(RAIL_BUTTON, className)}
				data-testid={`home-tab-${value}`}
			>
				<Icon aria-hidden />
				<span className="sr-only">{label}</span>
				{children}
			</Button>
		</Hint>
	)
}

function ExploreDestination({activeTab, exploreNoticeSeen, onKeyDown}: {activeTab: ProfilesTab; exploreNoticeSeen: boolean; onKeyDown?: (event: React.KeyboardEvent<HTMLElement>) => void}): ReactNode {
	const {t} = useTranslation()
	return (
		<RailDestination value="explore" activeTab={activeTab} icon={Compass} label={t('explore.tabLabel')} className="explore-tab-trigger" onKeyDown={onKeyDown}>
			{exploreNoticeSeen ? null : <span className="explore-new-dot absolute end-1.5 top-1.5 size-2 rounded-full" aria-label={t('explore.newBadge')} />}
		</RailDestination>
	)
}

function QueueDestination({activeTab, queueCount, attentionCount, queueIsActive, onKeyDown}: {activeTab: ProfilesTab; queueCount: number; attentionCount: number; queueIsActive: boolean; onKeyDown?: (event: React.KeyboardEvent<HTMLElement>) => void}): ReactNode {
	const {t} = useTranslation()
	// One hint for the destination and its attention badge: nested hints would open together.
	const hint = [t('queue.tabLabel'), attentionCount > 0 ? t('queue.attentionBadge', {count: attentionCount}) : null].filter(Boolean).join(' · ')
	return (
		<RailDestination value="queue" activeTab={activeTab} icon={Inbox} label={t('queue.tabLabel')} hint={hint} queueActive={queueIsActive} onKeyDown={onKeyDown} className={cn('downloads-tab-trigger', queueIsActive && 'queue-tab-working')}>
			<QueueCountBadge queueCount={queueCount} attentionCount={attentionCount} />
		</RailDestination>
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
// rather than down from a bar overhead. SpeechBubble mirrors it in RTL.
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
