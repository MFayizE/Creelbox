import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {ArrowRight} from 'lucide-react'
import {useShallow} from 'zustand/react/shallow'
import {useAppStore} from '../../store/useAppStore.js'
import {buildWizardStepGraph, visibleWizardSteps} from '../../store/wizard/wizardStepGraph.js'
import {Button} from '../ui/button.js'
import {WizardFooter} from './WizardFooter.js'

interface WizardStepFooterActionsProps {
	onBack: () => void
	onContinue: () => void
	continueDisabled?: boolean
	// Override the default 'Continue' label.
	continueLabel?: ReactNode
	// Secondary buttons (e.g. per-item profiles or skip-to-save), rendered before Continue: the primary action always sits last.
	children?: ReactNode
	info?: ReactNode
	extraAbove?: ReactNode
	// Offers a one-click jump to Save & Queue from intermediate batch steps.
	showSkipToSave?: boolean
	skipToSaveDisabled?: boolean
}

export function WizardStepFooterActions({onBack, onContinue, continueDisabled, continueLabel, children, info, extraAbove, showSkipToSave = false, skipToSaveDisabled = false}: WizardStepFooterActionsProps): ReactNode {
	const {t} = useTranslation()
	const {wizardStep, wizardMode, playlistSelection, wizardExtractor, multiProfileMode, wizardMediaKind, skipToConfirm} = useAppStore(
		useShallow(state => ({wizardStep: state.wizardStep, wizardMode: state.wizardMode, playlistSelection: state.playlistSelection, wizardExtractor: state.wizardExtractor, multiProfileMode: state.multiProfileMode, wizardMediaKind: state.wizardMediaKind, skipToConfirm: state.skipToConfirm}))
	)
	const graph = buildWizardStepGraph({wizardStep, wizardMode, playlistSelection, wizardExtractor, multiProfileMode, wizardMediaKind})
	const postUrlSteps = visibleWizardSteps(graph).filter(step => step !== 'url')
	const postIndex = postUrlSteps.findIndex(step => step === wizardStep)
	const stepHint = postIndex >= 0 ? t('wizard.footer.stepProgress', {current: postIndex + 1, total: postUrlSteps.length}) : undefined
	const isLast = postIndex >= 0 && postIndex === postUrlSteps.length - 1

	return (
		<WizardFooter info={info} extraAbove={extraAbove} stepHint={stepHint}>
			<Button variant="outline" type="button" onClick={onBack} data-testid="btn-back">
				{t('common.back')}
			</Button>
			{children}
			{showSkipToSave && !isLast ? (
				<Button variant="outline" type="button" onClick={skipToConfirm} disabled={skipToSaveDisabled || continueDisabled} focusableWhenDisabled data-testid="btn-skip-to-confirm">
					{t('wizard.footer.skipToSave')}
				</Button>
			) : null}
			<Button variant="glow" type="button" disabled={continueDisabled} onClick={onContinue} data-testid="btn-continue">
				{continueLabel ?? (
					<>
						<span>{t('common.continue')}</span>
						<ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden />
					</>
				)}
			</Button>
		</WizardFooter>
	)
}
