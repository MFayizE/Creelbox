import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Zap} from 'lucide-react'
import {Switch} from '../ui/switch.js'

// A copied link can start on its own, with whichever profile is active. Off
// until asked for, and the row names the profile so the promise is not blind.
export function DeckAutoDownloadRow({enabled, profileName, onToggle}: {enabled: boolean; profileName: string; onToggle: (enabled: boolean) => void}): ReactNode {
	const {t} = useTranslation()

	return (
		<div className="flex items-center gap-3 rounded-deck-panel border border-border bg-card px-3.5 py-2.5" data-testid="deck-auto-download">
			<Zap aria-hidden className="size-4 shrink-0 text-subtle-foreground" />
			<span className="flex min-w-0 flex-1 flex-col">
				<span className="text-deck-action font-semibold">{t('wizard.url.deck.autoDownloadTitle')}</span>
				<span className="truncate text-deck-micro text-subtle-foreground">{t('wizard.url.deck.autoDownloadHint', {profileName})}</span>
			</span>
			<Switch checked={enabled} onCheckedChange={onToggle} aria-label={t('wizard.url.deck.autoDownloadTitle')} data-testid="deck-auto-download-switch" />
		</div>
	)
}
