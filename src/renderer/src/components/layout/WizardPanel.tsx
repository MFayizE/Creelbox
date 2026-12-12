import {Suspense, useEffect, useMemo, useRef, useState, type ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {useAppStore} from '../../store/useAppStore.js'
import {STEP_REGISTRY} from '../wizard/stepRegistry.js'
import {buildWizardStepGraph, visibleWizardSteps} from '../../store/wizard/wizardStepGraph.js'
import {StepError} from '../wizard/StepError.js'
import {MixedUrlPromptDialog} from '../wizard/MixedUrlPromptDialog.js'
import {cn} from '@renderer/lib/utils.js'
import {TopBar} from './TopBar.js'
import {collectionKindForWizardUrls} from '../../store/wizard/collectionKind.js'
import {Check} from 'lucide-react'
import {SectionNav} from '../console/SectionNav.js'
import {WizardSummary} from '../wizard/WizardSummary.js'
import {Card} from '../ui/card.js'

// The wizard lives on the same glass stage as the tabs. Overflow stays visible
// so each step's sticky footer can pin to the scrollport while the step scrolls.
function WizardStage({enabled, children}: {enabled: boolean; children: ReactNode}): ReactNode {
	if (!enabled) return children
	return (
		<Card variant="glass" data-wizard-stage="" className="flex-1 gap-0 overflow-visible px-6 pt-5 pb-0">
			{children}
		</Card>
	)
}

function WizardStepFallback(): ReactNode {
	return <div className="wizard-step min-h-32" data-testid="wizard-step-loading" aria-busy="true" />
}

export function WizardPanel(): ReactNode {
	const {t} = useTranslation()
	const wizardStep = useAppStore(s => s.wizardStep)
	const wizardMode = useAppStore(s => s.wizardMode)
	const wizardUrl = useAppStore(s => s.wizardUrl)
	const wizardWebpageUrl = useAppStore(s => s.wizardWebpageUrl)
	const playlistSelection = useAppStore(s => s.playlistSelection)
	const wizardExtractor = useAppStore(s => s.wizardExtractor)
	const multiProfileMode = useAppStore(s => s.multiProfileMode)
	const goToStep = useAppStore(s => s.goToStep)

	const graph = useMemo(() => buildWizardStepGraph({wizardStep, wizardMode, playlistSelection, wizardExtractor, multiProfileMode}), [wizardStep, wizardMode, playlistSelection, wizardExtractor, multiProfileMode])

	const visibleSteps = visibleWizardSteps(graph)
	const activeIndex = graph.activeIndex
	const activeDescriptor = STEP_REGISTRY.find(d => d.id === wizardStep)
	const isDownloadHome = graph.isDownloadHome
	const collectionKind = wizardMode === 'playlist' ? collectionKindForWizardUrls(wizardUrl, wizardWebpageUrl) : null
	const playlistItemsStepLabelKey = collectionKind === 'channel' || collectionKind === 'search' ? 'wizard.steps.playlistItemsGeneric' : 'wizard.steps.playlistItems'
	// A single video's last step is its Review; a batch keeps Confirm.
	const stepLabelKey = (stepKey: (typeof visibleSteps)[number]): `wizard.steps.${(typeof visibleSteps)[number] | 'review' | 'playlistItemsGeneric'}` => (stepKey === 'playlistItems' ? playlistItemsStepLabelKey : stepKey === 'confirm' && wizardMode === 'single' ? 'wizard.steps.review' : `wizard.steps.${stepKey}`)

	const prevIndexRef = useRef(activeIndex)
	const [isBackward, setIsBackward] = useState(false)

	useEffect(() => {
		setIsBackward(activeIndex >= 0 && prevIndexRef.current >= 0 && activeIndex < prevIndexRef.current)
		prevIndexRef.current = activeIndex
	}, [activeIndex])

	return (
		// The home brings its own top bar, because its title changes with the
		// destination; the wizard's is fixed, so it is drawn here. Either way the
		// bar is flush to the work column's edge and the padding sits inside it.
		<section className={cn('flex min-h-0 min-w-0 flex-1 flex-col', isBackward ? 'wizard-backward' : 'wizard-forward')} data-testid="wizard-panel">
			{isDownloadHome ? null : <TopBar heading={t('wizard.title')} />}
			{/* No bottom padding: the stage's footer is meant to rest on the bottom of
			    the scrollport, and padding inside the scrolling box holds it 16px off.
			    The scrollport, named only when it is the one that scrolls: on the home
			    the scroll belongs to the home's own region, which carries the name
			    there. One element answers to it at a time, either way. */}
			{isDownloadHome ? (
				<div className="flex min-h-0 min-w-0 flex-1 flex-col">
					<WizardStage enabled={false}>{wizardStep === 'error' ? <StepError /> : activeDescriptor ? <Suspense fallback={<WizardStepFallback />}>{activeDescriptor.render()}</Suspense> : null}</WizardStage>
					<MixedUrlPromptDialog />
				</div>
			) : (
				// Three columns, as the prototype has them: the steps you are walking,
				// the step itself, and what the run will do once you are done. The steps
				// used to be a horizontal indicator that could only be read, never used;
				// `goToStep` already refuses anything ahead of the current step, so the
				// nav is a way back to a decision without losing the ones after it.
				<div className="console-three grid min-h-0 min-w-0 flex-1">
					{wizardStep === 'error' ? null : (
						<SectionNav
							label={t('wizard.stepsNav')}
							heading={t('wizard.stepsHeading')}
							testId="wizard-steps"
							current={visibleSteps[activeIndex] ?? visibleSteps[0] ?? 'url'}
							onSelect={step => goToStep(step)}
							items={visibleSteps.map((stepKey, index) => ({value: stepKey, label: t(stepLabelKey(stepKey)), done: index < activeIndex, disabled: index >= activeIndex, badge: index < activeIndex ? <Check aria-hidden className="size-4" /> : undefined}))}
						/>
					)}

					{/* No bottom padding: the stage's footer is meant to rest on the bottom
					    of the scrollport, and padding inside the scrolling box holds it off. */}
					<div className="flex min-h-0 min-w-0 flex-col overflow-y-auto px-6 pt-3" data-testid="wizard-scrollport">
						<WizardStage enabled>{wizardStep === 'error' ? <StepError /> : activeDescriptor ? <Suspense fallback={<WizardStepFallback />}>{activeDescriptor.render()}</Suspense> : null}</WizardStage>
						<MixedUrlPromptDialog />
					</div>

					{wizardStep === 'error' ? null : <WizardSummary />}
				</div>
			)}
		</section>
	)
}
