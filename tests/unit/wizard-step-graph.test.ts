import {describe, expect, it} from 'vite-plus/test'
import type {PlaylistSelection} from '@shared/types.js'
import {buildWizardStepGraph, nextWizardStep, visibleWizardSteps, WIZARD_STEPS, type WizardStepGraphInput} from '@renderer/store/wizard/wizardStepGraph.js'

function state(overrides: Partial<WizardStepGraphInput> = {}): WizardStepGraphInput {
	return {wizardStep: 'url', wizardMode: 'single', playlistSelection: null, wizardExtractor: 'youtube', multiProfileMode: false, ...overrides}
}

const VIDEO_1080 = {kind: 'video', tier: '1080', codec: 'best'} as const

describe('WizardStepGraph', () => {
	it('lists every step once, in order', () => {
		expect(WIZARD_STEPS).toEqual(['url', 'playlistItems', 'playlistPresets', 'playlistProfiles', 'formats', 'options', 'confirm'])
	})

	it('is three horizontal steps for a single video: Format & Quality, Options, then Save & Queue', () => {
		for (const extractor of ['youtube', 'vimeo', '']) {
			const graph = buildWizardStepGraph(state({wizardExtractor: extractor}))
			expect(visibleWizardSteps(graph)).toEqual(['url', 'formats', 'options', 'confirm'])
		}
		expect(nextWizardStep(buildWizardStepGraph(state()), 'forward')).toBe('formats')
		expect(nextWizardStep(buildWizardStepGraph(state({wizardStep: 'formats'})), 'forward')).toBe('options')
		expect(nextWizardStep(buildWizardStepGraph(state({wizardStep: 'options'})), 'forward')).toBe('confirm')
		expect(nextWizardStep(buildWizardStepGraph(state({wizardStep: 'confirm'})), 'backward')).toBe('options')
		expect(nextWizardStep(buildWizardStepGraph(state({wizardStep: 'options'})), 'backward')).toBe('formats')
		expect(nextWizardStep(buildWizardStepGraph(state({wizardStep: 'formats'})), 'backward')).toBe('url')
	})

	it('keeps multi-profile mode out of the single-video path', () => {
		expect(visibleWizardSteps(buildWizardStepGraph(state({multiProfileMode: true})))).toEqual(['url', 'formats', 'options', 'confirm'])
	})

	it('routes playlist mode through item, preset, combined options, and save steps', () => {
		const graph = buildWizardStepGraph(state({wizardMode: 'playlist', playlistSelection: VIDEO_1080, wizardStep: 'playlistPresets'}))
		expect(visibleWizardSteps(graph)).toEqual(['url', 'playlistItems', 'playlistPresets', 'options', 'confirm'])
		expect(nextWizardStep(graph, 'forward')).toBe('options')
		expect(nextWizardStep(buildWizardStepGraph(state({wizardMode: 'playlist', playlistSelection: VIDEO_1080, wizardStep: 'options'})), 'forward')).toBe('confirm')
	})

	it('uses the batch path for bulk URLs', () => {
		const graph = buildWizardStepGraph(state({wizardMode: 'bulk', playlistSelection: VIDEO_1080}))
		expect(nextWizardStep(graph, 'forward')).toBe('playlistItems')
		expect(visibleWizardSteps(graph)).toContain('playlistPresets')
		expect(visibleWizardSteps(graph)).not.toContain('formats')
	})

	it('keeps combined options for an audio batch (Output switches) and skips options for a non-YouTube subtitles batch', () => {
		expect(visibleWizardSteps(buildWizardStepGraph(state({wizardMode: 'playlist', playlistSelection: {kind: 'audio', format: 'best'}})))).toEqual(['url', 'playlistItems', 'playlistPresets', 'options', 'confirm'])
		const subtitles: PlaylistSelection = {kind: 'subtitles', languages: ['en'], source: 'manual-first', mode: 'sidecar', format: 'srt'}
		expect(visibleWizardSteps(buildWizardStepGraph(state({wizardMode: 'playlist', playlistSelection: subtitles, wizardExtractor: 'vimeo'})))).toEqual(['url', 'playlistItems', 'playlistPresets', 'confirm'])
	})

	it('routes multi-profile batches straight from items through profiles to save', () => {
		for (const wizardMode of ['playlist', 'bulk'] as const) {
			const graph = buildWizardStepGraph(state({wizardMode, multiProfileMode: true, wizardStep: 'playlistProfiles'}))
			expect(visibleWizardSteps(graph)).toEqual(['url', 'playlistItems', 'playlistProfiles', 'confirm'])
			expect(nextWizardStep(graph, 'forward')).toBe('confirm')
			expect(nextWizardStep(graph, 'backward')).toBe('playlistItems')
		}
	})

	it('hides the profiles step unless multi-profile mode is on', () => {
		expect(visibleWizardSteps(buildWizardStepGraph(state({wizardMode: 'playlist', playlistSelection: VIDEO_1080})))).not.toContain('playlistProfiles')
	})
})
