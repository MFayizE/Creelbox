import type {ReactNode} from 'react'
import {Compass, Inbox, Link2, Users, type LucideIcon} from 'lucide-react'
import {useTranslation} from 'react-i18next'
import type {ProfilesTab} from '@shared/schemas.js'
import {cn} from '@renderer/lib/utils.js'
import {useAppStore} from '../../store/useAppStore.js'
import {Badge} from '../ui/badge.js'
import {Button} from '../ui/button.js'

export interface AndroidBottomNavProps {
	activeTab: ProfilesTab
	exploreEnabled: boolean
	queueCount: number
	attentionCount: number
}

interface NavDestination {
	value: ProfilesTab
	label: string
	icon: LucideIcon
	badgeCount?: number
	attention?: boolean
}

export function AndroidBottomNav({activeTab, exploreEnabled, queueCount, attentionCount}: AndroidBottomNavProps): ReactNode {
	const {t} = useTranslation()
	const openHomeTab = useAppStore(state => state.openHomeTab)

	const destinations: NavDestination[] = [
		{value: 'download', label: t('wizard.steps.url'), icon: Link2},
		...(exploreEnabled ? [{value: 'explore' as const, label: t('explore.tabLabel'), icon: Compass}] : []),
		{value: 'queue', label: t('queue.tabLabel'), icon: Inbox, badgeCount: attentionCount > 0 ? attentionCount : queueCount, attention: attentionCount > 0},
		{value: 'profiles', label: t('wizard.url.tabs.profiles'), icon: Users}
	]

	return (
		<nav className="android-bottom-nav grid shrink-0 border-t border-border bg-background px-2 pt-1.5 pb-1.5 sm:hidden" style={{gridTemplateColumns: `repeat(${destinations.length}, minmax(0, 1fr))`}} aria-label={t('wizard.tabsNavAria')} data-testid="android-bottom-nav">
			{destinations.map(({value, label, icon: Icon, badgeCount = 0, attention = false}) => {
				const isActive = activeTab === value
				return (
					<Button
						key={value}
						type="button"
						variant="ghost"
						aria-current={isActive ? 'page' : undefined}
						data-active={isActive ? '' : undefined}
						data-testid={`android-tab-${value}`}
						onClick={() => openHomeTab(value)}
						className={cn('h-auto flex min-h-14 min-w-12 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 text-xs font-semibold hover:bg-transparent', isActive ? 'text-foreground' : 'text-muted-foreground')}
					>
						<span className={cn('relative grid h-8 w-14 place-items-center rounded-full transition-colors', isActive ? 'bg-primary text-primary-foreground' : 'bg-transparent')}>
							<Icon className="size-5" aria-hidden />
							{badgeCount > 0 ? (
								<Badge variant={attention ? 'destructive' : 'default'} className="absolute -end-1 -top-1 min-h-5 min-w-5 justify-center rounded-full px-1 text-xs font-bold tabular-nums">
									{badgeCount > 99 ? '99+' : badgeCount}
								</Badge>
							) : null}
						</span>
						<span className="max-w-full truncate leading-none">{label}</span>
					</Button>
				)
			})}
		</nav>
	)
}
