import {type ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import type {DownloadInputType} from '../../store/downloadHomeView.js'
import {Badge} from '../ui/badge.js'

const URL_KIND_KEYS = {'Single URL': 'wizard.url.kind.single', 'Playlist URL': 'wizard.url.kind.playlist', 'Channel URL': 'wizard.url.kind.channel', 'Search URL': 'wizard.url.kind.search', 'Mixed URL': 'wizard.url.kind.mixed', 'Unsupported URL': 'wizard.url.kind.unsupported'} as const satisfies Partial<
	Record<DownloadInputType, string>
>

function hasKindLabel(inputType: DownloadInputType): inputType is keyof typeof URL_KIND_KEYS {
	return inputType in URL_KIND_KEYS
}

// What the field is holding, in a word, beside the heading. The buttons below
// say what will happen to it; this says what it is, which is the part a reader
// cannot get from a long link.
export function UrlKindBadge({hasInput, inputType}: {hasInput: boolean; inputType: DownloadInputType | null}): ReactNode {
	const {t} = useTranslation()
	if (!hasInput || inputType === null || !hasKindLabel(inputType)) return null
	return (
		<Badge variant={inputType === 'Unsupported URL' ? 'warning' : 'secondary'} data-testid="url-kind-badge">
			{t(URL_KIND_KEYS[inputType])}
		</Badge>
	)
}
