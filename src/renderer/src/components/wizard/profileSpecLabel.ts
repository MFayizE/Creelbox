import type {TFunction} from 'i18next'
import type {DownloadProfile} from '@shared/types.js'

// The short badge a profile wears on the strip: what it will actually encode
// to, in two words. The long "Up to 1080p · Smart TV" line says the rest.
export function profileSpecLabel(profile: DownloadProfile, t: TFunction): string {
	if (profile.media.kind === 'audio-only') return t('wizard.formats.kind.audio')
	if (profile.media.kind === 'subtitles-only') return t('wizard.formats.kind.subtitles')
	return profile.media.goal === 'smart-tv' ? t('wizard.profileEditor.goal.smartTv.tag') : t('wizard.profileEditor.goal.bestPicture.tag')
}
