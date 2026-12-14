import {describe, expect, it} from 'vite-plus/test'
import {createDownloadProfileDraft} from '@renderer/store/wizard/downloadProfileDraft.js'
import {BUILTIN_DOWNLOAD_PROFILES} from '@shared/downloadProfiles.js'
import {profileCapabilityTags, profileStudioRecipePath, profileStudioTabBadges, profileStudioTabIssues} from '@renderer/components/wizard/profileStudioSummary.js'

const identityT = ((key: string) => {
	if (key === 'wizard.profileEditor.tabBadge.audio') return 'Audio'
	if (key === 'wizard.profileEditor.tabBadge.subtitles') return 'Subs'
	if (key === 'wizard.profileEditor.tabBadge.best') return 'Best'
	if (key === 'wizard.url.profile.badgeOff') return 'Off'
	if (key === 'wizard.url.profile.badgeOn') return 'On'
	if (key === 'wizard.url.profile.badgeGlobal') return 'Global'
	if (key === 'wizard.url.profile.capabilityOverride') return 'Override'
	return key
}) as unknown as Parameters<typeof profileStudioTabBadges>[1]['t']

describe('profileStudioSummary', () => {
	it('computes 4-tab live badges and tab issue flags from draft state', () => {
		const uhd = BUILTIN_DOWNLOAD_PROFILES.find(profile => profile.id === 'best-2160')!
		expect(uhd).toBeDefined()
		const draft = createDownloadProfileDraft(uhd, {fallbackName: 'New', subtitleLanguage: 'en'})
		draft.subtitleEnabled = false
		draft.embedMetadata = true
		draft.embedChapters = true
		draft.embedThumbnail = false
		draft.saveDescription = false
		draft.saveThumbnail = false
		draft.sponsorBlockMode = 'mark'
		draft.sponsorBlockCategories = ['sponsor', 'selfpromo']

		expect(profileStudioTabBadges(draft, {t: identityT})).toEqual({basics: '4K', subtitles: 'Off', save: 'Global', extras: '2+2'})

		draft.subtitleEnabled = true
		draft.subtitleLanguages = ['en', 'es']
		draft.destination = '/mnt/archive'
		expect(profileStudioTabBadges(draft, {t: identityT})).toEqual({basics: '4K', subtitles: 'EN +1', save: 'Override', extras: '2+2'})

		expect(profileStudioTabIssues({subfolderInvalid: true, filenameTemplateError: null, subtitleLanguagesMissing: true})).toEqual({basics: false, subtitles: true, save: true, extras: false})
	})

	it('derives card capability tags and recipe path', () => {
		const base = BUILTIN_DOWNLOAD_PROFILES.find(profile => profile.id === 'balanced')!
		expect(profileCapabilityTags(base)).toEqual({subtitles: false, sponsorBlock: false, override: false})

		const modified = {...base, subtitles: {...base.subtitles, enabled: true}, sponsorBlock: {...base.sponsorBlock, mode: 'remove' as const}, output: {kind: 'fixed' as const, dir: 'D:\\Media'}}
		expect(profileCapabilityTags(modified)).toEqual({subtitles: true, sponsorBlock: true, override: true})

		const draft = createDownloadProfileDraft(modified, {fallbackName: 'New', subtitleLanguage: 'en'})
		const recipe = profileStudioRecipePath(draft, {globalDestination: 'C:\\Users\\demo\\Downloads'})
		expect(recipe).toContain('D:\\Media\\Balanced 720p\\')
	})
})
