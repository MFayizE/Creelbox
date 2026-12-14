import type {ReactNode} from 'react'
import {useShallow} from 'zustand/react/shallow'
import {useTranslation} from 'react-i18next'
import {playlistSelectionProducesVideo} from '@shared/mediaIntent.js'
import {isYouTubeExtractor} from '@shared/ytdlp/extractorPredicates.js'
import {SPONSOR_BLOCK_MODE_LABEL_KEYS} from '@renderer/lib/outputLabels.js'
import {useAppStore} from '../../store/useAppStore.js'
import {Badge} from '../ui/badge.js'
import {Card} from '../ui/card.js'
import {SponsorBlockFields} from './StepSponsorBlock.js'
import {OutputFields} from './StepOutput.js'
import {SubtitleFields} from './SubtitleFields.js'
import {WizardStepFooterActions} from './WizardStepFooterActions.js'

export function StepSponsorBlockOutput(): ReactNode {
	const {t} = useTranslation()
	const {wizardMode, wizardExtractor, wizardMediaKind, playlistSelection, wizardSponsorBlockMode, wizardEmbedChapters, wizardEmbedMetadata, wizardEmbedThumbnail, wizardWriteDescription, wizardWriteThumbnail, wizardWriteM3u, wizardSubtitles, wizardAutomaticCaptions, wizardSubtitleLanguages, advance, back} = useAppStore(
		useShallow(state => ({
			wizardMode: state.wizardMode,
			wizardExtractor: state.wizardExtractor,
			wizardMediaKind: state.wizardMediaKind,
			playlistSelection: state.playlistSelection,
			wizardSponsorBlockMode: state.wizardSponsorBlockMode,
			wizardEmbedChapters: state.wizardEmbedChapters,
			wizardEmbedMetadata: state.wizardEmbedMetadata,
			wizardEmbedThumbnail: state.wizardEmbedThumbnail,
			wizardWriteDescription: state.wizardWriteDescription,
			wizardWriteThumbnail: state.wizardWriteThumbnail,
			wizardWriteM3u: state.wizardWriteM3u,
			wizardSubtitles: state.wizardSubtitles,
			wizardAutomaticCaptions: state.wizardAutomaticCaptions,
			wizardSubtitleLanguages: state.wizardSubtitleLanguages,
			advance: state.advance,
			back: state.back
		}))
	)

	const isBatch = wizardMode === 'playlist' || wizardMode === 'bulk'
	const showSponsorBlock = isYouTubeExtractor(wizardExtractor) && (isBatch ? (playlistSelection ? playlistSelectionProducesVideo(playlistSelection) : true) : wizardMediaKind === 'video')
	const showOutput = isBatch ? playlistSelection?.kind !== 'subtitles' : wizardMediaKind !== 'subtitles'
	const subtitlesAvailable = Object.keys(wizardSubtitles).length + Object.keys(wizardAutomaticCaptions).filter(code => !wizardSubtitles[code]).length
	const showSingleSubtitles = !isBatch && wizardMediaKind !== 'subtitles' && (subtitlesAvailable > 0 || wizardSubtitleLanguages.length > 0)

	const enabledOutputCount = [wizardEmbedChapters, wizardEmbedMetadata, wizardEmbedThumbnail, wizardWriteDescription, wizardWriteThumbnail, wizardMode === 'playlist' && wizardWriteM3u].filter(Boolean).length

	return (
		<div className="wizard-step wizard-step-column flex flex-col gap-4" data-testid="step-options">
			<div className="flex flex-col gap-4">
				{showSponsorBlock ? (
					<Card className="rounded-2xl border border-border bg-card p-4 shadow-none ring-0 sm:p-5" data-testid="step-sponsorblock">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<h2 className="m-0 text-title font-extrabold tracking-tight">{t('wizard.options.sponsorBlockTitle')}</h2>
							<Badge variant="outline" className="rounded-full border-accent-border bg-accent px-2.5 py-0.5 text-caption font-bold text-selected-foreground">
								{t(SPONSOR_BLOCK_MODE_LABEL_KEYS[wizardSponsorBlockMode])}
							</Badge>
						</div>
						<SponsorBlockFields />
					</Card>
				) : null}

				{showSingleSubtitles ? (
					<Card className="rounded-2xl border border-border bg-card p-4 shadow-none ring-0 sm:p-5" data-testid="options-subtitles-card">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<h2 className="m-0 text-title font-extrabold tracking-tight">{t('wizard.review.rows.subtitles')}</h2>
							<Badge variant="outline" className="rounded-full border-accent-border bg-accent px-2.5 py-0.5 text-caption font-bold text-selected-foreground tabular-nums">
								{wizardSubtitleLanguages.length > 0 ? t('wizard.playlistPresets.selectedCount', {count: wizardSubtitleLanguages.length}) : t('wizard.blueprint.off')}
							</Badge>
						</div>
						<SubtitleFields />
					</Card>
				) : null}

				{showOutput ? (
					<Card className="rounded-2xl border border-border bg-card p-4 shadow-none ring-0 sm:p-5" data-testid="step-output">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<h2 className="m-0 text-title font-extrabold tracking-tight">{t('wizard.options.outputTitle')}</h2>
							<Badge variant="outline" className="rounded-full border-accent-border bg-accent px-2.5 py-0.5 text-caption font-bold text-selected-foreground tabular-nums">
								{t('wizard.profileEditor.panel.output.enabledCount', {count: enabledOutputCount})}
							</Badge>
						</div>
						<OutputFields />
					</Card>
				) : null}
			</div>

			<WizardStepFooterActions onBack={back} onContinue={advance} showSkipToSave />
		</div>
	)
}
