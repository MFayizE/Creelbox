import {describe, expect, it} from 'vite-plus/test'
import {feedbackFormId, isFeedbackConfigured} from '@renderer/components/system/feedbackForms.js'
import {SUPPORTED_LANGS} from '@shared/schemas.js'

describe('feedbackFormId', () => {
	// Upstream shipped one Tally form per language, owned by its maintainer. This
	// fork ships none, so nothing here may point a user's feedback at them.
	it('has no form for any app language', () => {
		expect(SUPPORTED_LANGS.every(lang => feedbackFormId(lang) === '')).toBe(true)
	})

	it('still covers every app language, so a new one fails the type check', () => {
		expect(SUPPORTED_LANGS.map(feedbackFormId)).toHaveLength(SUPPORTED_LANGS.length)
	})
})

describe('isFeedbackConfigured', () => {
	it('reports no feedback destination in this build', () => {
		expect(SUPPORTED_LANGS.some(isFeedbackConfigured)).toBe(false)
	})
})
