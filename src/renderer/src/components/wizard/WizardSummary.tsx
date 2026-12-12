import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Video} from 'lucide-react'
import {humanSize} from '@shared/format.js'
import {createTranslationPort} from '@renderer/lib/translation.js'
import {useShallow} from 'zustand/react/shallow'
import {useAppStore} from '../../store/useAppStore.js'
import {selectWizardReviewState} from '../../store/wizard/wizardReviewState.js'
import {useFormatSelectionView} from '../../store/formatSelectionView.js'
import {buildSingleSettingsSummary, sponsorBlockApplies} from '../../store/wizard/singleSettingsSummary.js'
import {Inspector} from '../console/Inspector.js'
import {KeyValue, KeyValueList} from '../console/KeyValue.js'

function durationLabel(seconds: number | undefined): string | null {
	if (seconds === undefined || !Number.isFinite(seconds)) return null
	const whole = Math.round(seconds)
	const hours = Math.floor(whole / 3600)
	const minutes = Math.floor((whole % 3600) / 60)
	const rest = whole % 60
	const pad = (value: number): string => String(value).padStart(2, '0')
	return hours > 0 ? `${hours}:${pad(minutes)}:${pad(rest)}` : `${minutes}:${pad(rest)}`
}

// The wizard's running summary: what the run will do, as it is decided. It
// reads the same state the Review step reads, through the same builder, so the
// two can never disagree about what was chosen.
//
// A choice not yet made says so. That is the point of the column — it is how
// you see, from the Format step, that Subtitles is still untouched.
export function WizardSummary(): ReactNode {
	const {t, i18n} = useTranslation()
	const state = useAppStore(useShallow(selectWizardReviewState))
	// Not part of the review state: the header names the video, which the review
	// rows never do, so these three are read on their own.
	const {wizardUrl, wizardUploader} = useAppStore(useShallow(store => ({wizardUrl: store.wizardUrl, wizardUploader: store.wizardUploader})))
	const formatView = useFormatSelectionView()
	const summary = buildSingleSettingsSummary(state, {t: createTranslationPort(t), language: i18n.language})
	const notSet = t('wizard.summary.notSet')
	const host = (() => {
		try {
			return new URL(state.wizardWebpageUrl || wizardUrl).host.replace(/^www\./, '')
		} catch {
			return null
		}
	})()

	return (
		<Inspector label={t('wizard.summary.label')} heading={state.wizardTitle || t('wizard.summary.untitled')} subheading={[wizardUploader, durationLabel(state.wizardDuration), host].filter(Boolean).join(' · ') || undefined} testId="wizard-summary">
			{state.wizardThumbnail ? (
				<img src={state.wizardThumbnail} alt="" className="mb-3.5 aspect-video w-full rounded-lg border border-border object-cover" data-testid="wizard-summary-thumbnail" />
			) : (
				<div className="mb-3.5 grid aspect-video w-full place-items-center rounded-lg border border-border bg-muted text-subtle-foreground" aria-hidden>
					<Video className="size-6" />
				</div>
			)}

			<KeyValueList testId="wizard-summary-rows">
				<KeyValue label={t('wizard.summary.format')} value={formatView.currentResolutionLabel} placeholder={notSet} testId="wizard-summary-format" />
				<KeyValue label={t('wizard.summary.subtitles')} value={summary.subtitlesOn ? summary.subtitles : null} placeholder={notSet} testId="wizard-summary-subtitles" />
				{sponsorBlockApplies(state) ? <KeyValue label={t('wizard.summary.sponsorBlock')} value={summary.sponsorBlock} placeholder={notSet} testId="wizard-summary-sponsorblock" /> : null}
				<KeyValue label={t('wizard.summary.extras')} value={summary.extrasOn ? summary.extras : null} placeholder={notSet} testId="wizard-summary-extras" />
				<KeyValue label={t('wizard.summary.savingTo')} value={<span className="break-all">{summary.saveTo}</span>} placeholder={notSet} testId="wizard-summary-saveto" />
				<KeyValue label={t('wizard.summary.estimated')} value={formatView.selectedFilesize === undefined ? null : humanSize(formatView.selectedFilesize, i18n.language)} placeholder={t('wizard.summary.unknownSize')} testId="wizard-summary-size" />
			</KeyValueList>
		</Inspector>
	)
}
