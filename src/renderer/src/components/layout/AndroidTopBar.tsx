import type {ReactNode} from 'react'
import {ArrowLeft, Settings} from 'lucide-react'
import {useTranslation} from 'react-i18next'
import type {ProfilesTab} from '@shared/schemas.js'
import {cn} from '@renderer/lib/utils.js'
import {useAppStore} from '../../store/useAppStore.js'
import {BrandMark} from '../shared/BrandMark.js'
import {Button} from '../ui/button.js'
import {ThemeCycleButton} from '../system/ThemeToggle.js'

const HEADER_ICON_BUTTON = 'size-12 shrink-0 rounded-xl text-muted-foreground hover:text-foreground [&_svg]:size-5'

export interface AndroidTopBarProps {
	activeTab: ProfilesTab
}

export function AndroidTopBar({activeTab}: AndroidTopBarProps): ReactNode {
	const {t} = useTranslation()
	const openHomeTab = useAppStore(state => state.openHomeTab)

	const title = activeTab === 'download' ? 'Creelbox' : activeTab === 'explore' ? t('explore.tabLabel') : activeTab === 'queue' ? t('queue.tabLabel') : activeTab === 'profiles' ? t('wizard.url.tabs.profiles') : t('wizard.url.tabs.settings')

	const inSettings = activeTab === 'settings'

	return (
		<header className="android-top-bar flex min-h-14 shrink-0 items-center justify-between gap-2 border-b border-border bg-background px-3 py-1 sm:hidden" data-testid="android-top-bar">
			<div className="flex min-w-0 items-center gap-2.5">
				{inSettings ? (
					<Button type="button" variant="ghost" size="icon" className={HEADER_ICON_BUTTON} aria-label={t('wizard.steps.url')} data-testid="android-settings-back" onClick={() => openHomeTab('download')}>
						<ArrowLeft aria-hidden />
					</Button>
				) : (
					<BrandMark className="w-8 shrink-0" testId="android-topbar-mark" />
				)}
				<span className="truncate text-lg font-extrabold tracking-tight text-foreground">{title}</span>
			</div>

			<div className="flex shrink-0 items-center gap-2">
				<ThemeCycleButton className={HEADER_ICON_BUTTON} />
				<Button type="button" variant="ghost" size="icon" aria-label={t('wizard.url.tabs.settings')} aria-current={inSettings ? 'page' : undefined} data-testid="android-open-settings" onClick={() => openHomeTab('settings')} className={cn(HEADER_ICON_BUTTON, inSettings && 'bg-accent text-accent-foreground')}>
					<Settings aria-hidden />
				</Button>
			</div>
		</header>
	)
}
