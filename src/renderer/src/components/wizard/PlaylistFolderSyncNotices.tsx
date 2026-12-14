import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Folder, FolderCheck, FolderSearch, X} from 'lucide-react'
import {Button} from '../ui/button.js'
import type {PlaylistFolderSync} from './usePlaylistFolderSync.js'

export function PlaylistFolderScanStatus({sync}: {sync: PlaylistFolderSync}): ReactNode {
	const {t} = useTranslation()
	if (sync.scanState !== 'scanning') return null
	return (
		<p className="flex items-center gap-1.5 text-xs text-muted-foreground">
			<FolderSearch size={13} aria-hidden />
			{t('wizard.playlist.syncScanning')}
		</p>
	)
}

export function PlaylistFolderSyncNotices({sync, noneDescKey}: {sync: PlaylistFolderSync; noneDescKey: 'wizard.playlist.syncNoneDesc' | 'wizard.playlist.syncNoneDescGeneric'}): ReactNode {
	const {t} = useTranslation()
	if (sync.scanState !== 'done' || sync.dismissed) return null
	const hasFound = sync.foundCount > 0

	return (
		<div role="status" data-testid="playlist-folder-notice" className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-accent-border bg-accent/50 px-3.5 py-2.5 text-xs">
			<div className="min-w-0 flex-1">
				<div className="flex items-center gap-1.5 font-bold text-selected-foreground">
					{hasFound ? <FolderCheck className="size-3.5 shrink-0" aria-hidden /> : <Folder className="size-3.5 shrink-0" aria-hidden />}
					<span>{hasFound ? t('wizard.playlist.syncFoundTitle') : t('wizard.playlist.syncNoneTitle')}</span>
				</div>
				<p className="mt-0.5 truncate font-mono text-caption text-muted-foreground">{hasFound ? t('wizard.playlist.syncFoundDesc', {n: sync.foundCount, dir: sync.syncDir}) : t(noneDescKey, {dir: sync.syncDir})}</p>
			</div>

			<div className="flex shrink-0 flex-wrap items-center gap-1.5">
				{hasFound ? (
					<Button type="button" size="xs" variant="glow" onClick={sync.apply}>
						{t('wizard.playlist.syncApply')}
					</Button>
				) : null}
				<Button type="button" variant="outline" size="xs" onClick={sync.changeFolder}>
					<Folder className="size-3" aria-hidden />
					<span>{t('wizard.playlist.syncChange')}</span>
				</Button>
				<Button type="button" variant="ghost" size="icon-xs" aria-label={t('titleBar.close')} onClick={sync.dismiss}>
					<X className="size-3.5" aria-hidden />
				</Button>
			</div>
		</div>
	)
}
