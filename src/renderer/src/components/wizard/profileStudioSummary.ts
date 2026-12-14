import type {TFunction} from 'i18next'
import {DEFAULTS} from '@shared/constants.js'
import {mediaKindHasVideo} from '@shared/downloadProfiles.js'
import {previewFilenameTemplate} from '@shared/filenameTemplate.js'
import {effectiveOutputDir} from '@shared/subfolder.js'
import type {DownloadProfile} from '@shared/types.js'
import {canDraftEmbedThumbnail, draftDefaultSubfolderName, type DownloadProfileDraft, type DownloadProfileDraftValidation} from '../../store/wizard/downloadProfileDraft.js'

export type ProfileStudioTab = 'basics' | 'subtitles' | 'save' | 'extras'

export interface ProfileStudioTabBadges {
	basics: string
	subtitles: string
	save: string
	extras: string
}

export interface ProfileStudioTabIssues {
	basics: boolean
	subtitles: boolean
	save: boolean
	extras: boolean
}

export interface ProfileCapabilityTags {
	subtitles: boolean
	sponsorBlock: boolean
	override: boolean
}

/**
 * Derives compact capability tags matching the library card badges (+Subs, SB, Override).
 */
export function profileCapabilityTags(profile: DownloadProfile): ProfileCapabilityTags {
	return {subtitles: profile.subtitles.enabled && profile.media.kind !== 'subtitles-only', sponsorBlock: mediaKindHasVideo(profile.media.kind) && profile.sponsorBlock.mode !== 'off', override: profile.output.kind === 'fixed'}
}

/**
 * Formats the live counter badges displayed inside the 4 Profile Studio tab buttons.
 */
export function profileStudioTabBadges(draft: DownloadProfileDraft, options: {t: TFunction}): ProfileStudioTabBadges {
	const {t} = options
	const basics = draft.mediaMode === 'audio-only' ? t('wizard.profileEditor.tabBadge.audio') : draft.mediaMode === 'subtitles-only' ? t('wizard.profileEditor.tabBadge.subtitles') : draft.resolution === '2160' ? '4K' : draft.resolution === 'best' ? t('wizard.profileEditor.tabBadge.best') : `${draft.resolution}p`

	const subActive = draft.mediaMode === 'subtitles-only' || draft.subtitleEnabled
	const firstLang = draft.subtitleLanguages[0]?.toUpperCase()
	const subtitles = !subActive ? t('wizard.url.profile.badgeOff') : draft.subtitleLanguages.length > 1 && firstLang ? `${firstLang} +${draft.subtitleLanguages.length - 1}` : firstLang || t('wizard.url.profile.badgeOn')

	const save = draft.destination.trim().length > 0 ? t('wizard.url.profile.capabilityOverride') : t('wizard.url.profile.badgeGlobal')

	const showEmbedThumbnail = canDraftEmbedThumbnail(draft)
	const enabledOutputs = [draft.embedMetadata, draft.embedChapters, showEmbedThumbnail && draft.embedThumbnail, draft.saveDescription, draft.saveThumbnail].filter(Boolean).length
	const sbCount = mediaKindHasVideo(draft.mediaMode) && draft.sponsorBlockMode !== 'off' ? draft.sponsorBlockCategories.length : 0
	const extras = sbCount > 0 ? `${enabledOutputs}+${sbCount}` : String(enabledOutputs)

	return {basics, subtitles, save, extras}
}

/**
 * Maps validation failures onto the tab where the user can fix them.
 */
export function profileStudioTabIssues(validation: DownloadProfileDraftValidation): ProfileStudioTabIssues {
	return {basics: false, subtitles: validation.subtitleLanguagesMissing, save: validation.subfolderInvalid || validation.filenameTemplateError !== null, extras: false}
}

/**
 * Formats the resolved destination root + sample filename for the sticky Studio footer bar.
 */
export function profileStudioRecipePath(draft: DownloadProfileDraft, options: {globalDestination: string; globalFilenameTemplate?: string}): string {
	const base = draft.destination.trim() || options.globalDestination.trim()
	const subName = draft.saveInsideSubfolder ? draft.subfolderName.trim() || draftDefaultSubfolderName(draft) : ''
	const folder = base ? effectiveOutputDir(base, draft.saveInsideSubfolder, subName) : subName
	const trimmedTemplate = draft.filenameTemplate.trim()
	const tpl = trimmedTemplate !== '' ? trimmedTemplate : (options.globalFilenameTemplate ?? DEFAULTS.filenameTemplate)
	const file = previewFilenameTemplate(tpl, 'video') ?? previewFilenameTemplate(DEFAULTS.filenameTemplate, 'video') ?? ''
	if (!folder) return file
	const sep = folder.includes('\\') ? '\\' : '/'
	return folder.endsWith(sep) ? `${folder}${file}` : `${folder}${sep}${file}`
}
