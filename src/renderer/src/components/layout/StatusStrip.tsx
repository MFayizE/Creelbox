import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {useShallow} from 'zustand/react/shallow'
import {cn} from '@renderer/lib/utils.js'
import {resolveActiveDownloadProfile} from '@shared/downloadProfiles.js'
import {profileDisplayName} from '@renderer/lib/profileName.js'
import {useState} from 'react'
import {Button} from '../ui/button.js'
import {Popover, PopoverTrigger} from '../ui/popover.js'
import {ProfilePickerMenu} from '../wizard/ProfilePicker.js'
import {buildDownloadProfileActionModel} from '../wizard/downloadProfileActions.js'
import {replaceHash} from '@renderer/lib/navigation.js'
import {useAppStore} from '../../store/useAppStore.js'

// The work column's foot: what the app is doing, without having to look at the
// queue.
//
// Its right-hand end names the profile in force and the build, as the design
// sheet does.
//
// The sheet also puts total throughput, the yt-dlp and FFmpeg versions and
// free disk space there. None of those four are things the renderer can work
// out today: it is sent queue snapshots, never the progress events that carry
// `speedBps`, and no channel reports binary versions or disk space at all.
// Each needs main-process plumbing that has nothing to do with layout, so they
// are a follow-up rather than a stub -- this strip shows only figures that are
// genuinely known.
export function StatusStrip({className}: {className?: string}): ReactNode {
	const {t} = useTranslation()
	const profileName = useAppStore(state => profileDisplayName(resolveActiveDownloadProfile(state.settings?.profiles).profile))
	const profilesPrefs = useAppStore(state => state.settings?.profiles)
	const setActiveDownloadProfile = useAppStore(state => state.setActiveDownloadProfile)
	const profiles = buildDownloadProfileActionModel(profilesPrefs)
	const [menuOpen, setMenuOpen] = useState(false)
	const {running, queued, done, paused} = useAppStore(
		useShallow(state => {
			let running = 0
			let queued = 0
			let done = 0
			let paused = 0
			for (const item of state.queue) {
				if (item.status === 'running') running += 1
				else if (item.status === 'pending' || item.status === 'probing' || item.status === 'needs-choice') queued += 1
				else if (item.status === 'done') done += 1
				else if (item.status === 'paused-held' || item.status === 'paused-active') paused += 1
			}
			return {running, queued, done, paused}
		})
	)

	const idle = running === 0 && queued === 0 && paused === 0

	return (
		<footer className={cn('console-status flex shrink-0 items-center gap-4 border-t border-border px-4 py-1.5 text-xs', className)} data-testid="console-status-strip">
			<span className={cn('console-status-dot size-[7px] shrink-0 rounded-full', idle && 'console-status-dot-idle')} aria-hidden />
			<span data-testid="console-status-summary">{idle ? t('queue.statusStrip.idle') : t('queue.statusStrip.working', {running, queued})}</span>
			<div className="flex-1" aria-hidden />
			{paused > 0 ? <span className="tabular-nums">{t('queue.statusStrip.paused', {count: paused})}</span> : null}
			{done > 0 ? <span className="tabular-nums">{t('queue.statusStrip.done', {count: done})}</span> : null}
			{/* The profile in force is also where you change it: the status bar is
			    on screen wherever you are, which is the one place a switch is always
			    a click away. */}
			<Popover open={menuOpen} onOpenChange={setMenuOpen}>
				<PopoverTrigger
					render={
						<Button type="button" variant="ghost" size="sm" className="h-auto px-1.5 py-0.5 text-xs font-normal" aria-label={t('queue.statusStrip.switchProfile', {name: profileName})} data-testid="console-status-profile">
							{t('queue.statusStrip.profile', {name: profileName})}
						</Button>
					}
				/>
				<ProfilePickerMenu
					layout="list"
					options={profiles.options}
					editProfile={profiles.activeProfile}
					onClose={() => setMenuOpen(false)}
					onPickProfile={ref => void setActiveDownloadProfile(ref)}
					onEditProfile={() => replaceHash('profiles')}
					onNewProfile={() => replaceHash('profiles')}
					onManageProfiles={() => replaceHash('profiles')}
					testIdPrefix="status"
				/>
			</Popover>
			<span className="tabular-nums" data-testid="console-status-version">
				{t('queue.statusStrip.build', {version: window.appVersion})}
			</span>
		</footer>
	)
}
