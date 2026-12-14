import {createElement, lazy, type ReactNode} from 'react'
import {WIZARD_STEPS, type VisibleWizardStep} from '../../store/wizard/wizardStepGraph.js'
import {StepUrlInput} from './StepUrlInput.js'

const lazySteps = {
	formats: lazy(() => import('./StepFormatSelect.js').then(module => ({default: module.StepFormatSelect}))),
	options: lazy(() => import('./StepSponsorBlockOutput.js').then(module => ({default: module.StepSponsorBlockOutput}))),
	playlistItems: lazy(() => import('./StepPlaylistItems.js').then(module => ({default: module.StepPlaylistItems}))),
	playlistPresets: lazy(() => import('./StepPlaylistPresets.js').then(module => ({default: module.StepPlaylistPresets}))),
	playlistProfiles: lazy(() => import('./StepPlaylistProfiles.js').then(module => ({default: module.StepPlaylistProfiles}))),
	confirm: lazy(() => import('./StepConfirm.js').then(module => ({default: module.StepConfirm})))
}

export interface StepDescriptor {
	id: VisibleWizardStep
	render(): ReactNode
}

const RENDER_BY_STEP: Record<VisibleWizardStep, () => ReactNode> = {
	url: () => <StepUrlInput />,
	playlistItems: () => createElement(lazySteps.playlistItems),
	playlistPresets: () => createElement(lazySteps.playlistPresets),
	playlistProfiles: () => createElement(lazySteps.playlistProfiles),
	formats: () => createElement(lazySteps.formats),
	options: () => createElement(lazySteps.options),
	confirm: () => createElement(lazySteps.confirm)
}

export const STEP_REGISTRY: StepDescriptor[] = WIZARD_STEPS.map(id => ({id, render: RENDER_BY_STEP[id]}))
