import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {ArrowRight} from 'lucide-react'
import {useShallow} from 'zustand/react/shallow'
import type {FormatSelectionView} from '../../../store/formatSelectionView.js'
import {useAppStore} from '../../../store/useAppStore.js'
import {blockerHintKey, formatStepBlocker} from '../../../store/wizard/singleDownloadReadiness.js'
import {buildWizardStepGraph, visibleWizardSteps} from '../../../store/wizard/wizardStepGraph.js'
import {Button} from '../../ui/button.js'
import {Hint} from '../../shared/Hint.js'
import {WizardFooter} from '../WizardFooter.js'
import {SingleDownloadActions} from '../SingleDownloadActions.js'
import {SelectionInfo} from './SelectionInfo.js'
import {FormatFooterWarnings} from './FormatFooterWarnings.js'
import {ProfileEditLine} from '../ProfileEditLine.js'

interface FormatFooterProps {
	view: Pick<FormatSelectionView, 'mode' | 'selectedFilesize' | 'sizesScaledToPart'>
	onBack: () => void
	onContinue: () => void
}

export function FormatFooter({view, onBack, onContinue}: FormatFooterProps): ReactNode {
	const {t} = useTranslation()
	const {continueBlocker, wizardStep, wizardMode, playlistSelection, wizardExtractor, multiProfileMode, wizardMediaKind, skipToConfirm} = useAppStore(
		useShallow(state => ({
			continueBlocker: formatStepBlocker(state),
			wizardStep: state.wizardStep,
			wizardMode: state.wizardMode,
			playlistSelection: state.playlistSelection,
			wizardExtractor: state.wizardExtractor,
			multiProfileMode: state.multiProfileMode,
			wizardMediaKind: state.wizardMediaKind,
			skipToConfirm: state.skipToConfirm
		}))
	)
	const continueHintKey = blockerHintKey(continueBlocker)
	const graph = buildWizardStepGraph({wizardStep, wizardMode, playlistSelection, wizardExtractor, multiProfileMode, wizardMediaKind})
	const postUrlSteps = visibleWizardSteps(graph).filter(step => step !== 'url')
	const postIndex = postUrlSteps.findIndex(step => step === wizardStep)
	const stepHint = postIndex >= 0 ? t('wizard.footer.stepProgress', {current: postIndex + 1, total: postUrlSteps.length}) : undefined

	return (
		<WizardFooter
			stepHint={stepHint}
			extraAbove={
				<>
					<ProfileEditLine />
					<FormatFooterWarnings />
				</>
			}
			info={<SelectionInfo view={view} />}
		>
			<Button variant="outline" type="button" onClick={onBack} data-testid="btn-back">
				{t('common.back')}
			</Button>
			<Button variant="outline" type="button" onClick={skipToConfirm} disabled={continueBlocker !== null} data-testid="btn-skip-to-confirm">
				{t('wizard.footer.skipToSave')}
			</Button>
			<SingleDownloadActions variant="outline" />
			<Hint label={continueHintKey ? t(continueHintKey) : undefined}>
				<Button variant="glow" type="button" onClick={onContinue} disabled={continueBlocker !== null} focusableWhenDisabled data-testid="btn-format-continue">
					<span>{t('common.continue')}</span>
					<ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden />
				</Button>
			</Hint>
		</WizardFooter>
	)
}
