import {type ReactNode} from 'react'
import {useShallow} from 'zustand/react/shallow'
import {useTranslation} from 'react-i18next'
import {useAppStore} from '../../store/useAppStore.js'
import {canWriteM3u} from '@shared/outputTemplates.js'
import {canEmbedThumbnail, mediaIntentSpec, playlistSelectionToMediaIntent} from '@shared/mediaIntent.js'
import {SettingSwitch} from '../shared/SettingSwitch.js'
import {EMBED_OPTION_KEYS} from '@renderer/lib/outputLabels.js'

// The embed and sidecar switches inside the Output & Metadata card.
export function OutputFields(): ReactNode {
	const {t} = useTranslation()
	const {wizardMode, wizardEmbedChapters, wizardEmbedMetadata, wizardEmbedThumbnail, wizardWriteDescription, wizardWriteThumbnail, wizardWriteM3u, playlistSelection, setEmbedChapters, setEmbedMetadata, setEmbedThumbnail, setWriteDescription, setWriteThumbnail, setWriteM3u, settings} = useAppStore(
		useShallow(state => ({
			wizardMode: state.wizardMode,
			wizardEmbedChapters: state.wizardEmbedChapters,
			wizardEmbedMetadata: state.wizardEmbedMetadata,
			wizardEmbedThumbnail: state.wizardEmbedThumbnail,
			wizardWriteDescription: state.wizardWriteDescription,
			wizardWriteThumbnail: state.wizardWriteThumbnail,
			wizardWriteM3u: state.wizardWriteM3u,
			playlistSelection: state.playlistSelection,
			setEmbedChapters: state.setEmbedChapters,
			setEmbedMetadata: state.setEmbedMetadata,
			setEmbedThumbnail: state.setEmbedThumbnail,
			setWriteDescription: state.setWriteDescription,
			setWriteThumbnail: state.setWriteThumbnail,
			setWriteM3u: state.setWriteM3u,
			settings: state.settings
		}))
	)
	const canMatchById = canWriteM3u(undefined, settings?.common?.filenameTemplate)
	const isPlaylist = wizardMode === 'playlist'
	const batchIntent = wizardMode !== 'single' && playlistSelection ? playlistSelectionToMediaIntent(playlistSelection) : null
	const showEmbedThumbnail = batchIntent === null || canEmbedThumbnail(mediaIntentSpec(batchIntent))

	return (
		<div className="flex flex-col divide-y divide-border">
			<div className="py-2.5 first:pt-0 last:pb-0">
				<SettingSwitch id="output-embed-chapters" label={t(EMBED_OPTION_KEYS.chapters.labelKey)} description={t(EMBED_OPTION_KEYS.chapters.descriptionKey)} checked={wizardEmbedChapters} onCheckedChange={setEmbedChapters} testId="embed-chapters-toggle" />
			</div>
			<div className="py-2.5 first:pt-0 last:pb-0">
				<SettingSwitch id="output-embed-metadata" label={t(EMBED_OPTION_KEYS.metadata.labelKey)} description={t(EMBED_OPTION_KEYS.metadata.descriptionKey)} checked={wizardEmbedMetadata} onCheckedChange={setEmbedMetadata} testId="embed-metadata-toggle" />
			</div>
			{showEmbedThumbnail ? (
				<div className="py-2.5 first:pt-0 last:pb-0">
					<SettingSwitch id="output-embed-thumbnail" label={t(EMBED_OPTION_KEYS.thumbnail.labelKey)} description={t(EMBED_OPTION_KEYS.thumbnail.descriptionKey)} checked={wizardEmbedThumbnail} onCheckedChange={setEmbedThumbnail} testId="embed-thumbnail-toggle" />
				</div>
			) : null}
			<div className="py-2.5 first:pt-0 last:pb-0">
				<SettingSwitch id="output-write-description" label={t(EMBED_OPTION_KEYS.description.labelKey)} description={t(EMBED_OPTION_KEYS.description.descriptionKey)} checked={wizardWriteDescription} onCheckedChange={setWriteDescription} testId="write-description-toggle" />
			</div>
			<div className="py-2.5 first:pt-0 last:pb-0">
				<SettingSwitch id="output-write-thumbnail" label={t(EMBED_OPTION_KEYS.thumbnailSidecar.labelKey)} description={t(EMBED_OPTION_KEYS.thumbnailSidecar.descriptionKey)} checked={wizardWriteThumbnail} onCheckedChange={setWriteThumbnail} testId="write-thumbnail-toggle" />
			</div>
			{isPlaylist ? (
				<div className="py-2.5 first:pt-0 last:pb-0">
					<SettingSwitch
						id="output-write-m3u"
						label={t('wizard.output.writeM3u.label')}
						description={canMatchById ? t('wizard.output.writeM3u.description') : t('filenameTemplate.m3uDisabledIdEnding')}
						checked={wizardWriteM3u && canMatchById}
						disabled={!canMatchById}
						onCheckedChange={setWriteM3u}
						testId="write-m3u-toggle"
					/>
				</div>
			) : null}
		</div>
	)
}
