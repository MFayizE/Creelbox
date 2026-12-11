import {describe, expect, it} from 'vite-plus/test'
import {defaultAppSettings} from '@shared/constants.js'
import {appSettingsSchema} from '@shared/schemas.js'

// A removed setting must not cost anyone the rest of their settings. Two have
// been retired with the backdrop and the style picker: `backdropRenderMode`
// and `uiStyle`, plus `styleHintDismissed`, the flag for a hint that pointed
// at the picker.
describe('settings saved by a build that had the backdrop and the style picker', () => {
	it('still parse, dropping the retired keys and keeping everything else', () => {
		const defaults = defaultAppSettings('/persisted/downloads')
		const saved = {...defaults, common: {...defaults.common, defaultOutputDir: '/persisted/downloads', backdropRenderMode: 'css-only', uiStyle: 'aurora', styleHintDismissed: true}}

		const parsed = appSettingsSchema.safeParse(saved)

		expect(parsed.success).toBe(true)
		if (!parsed.success) return
		expect(parsed.data.common.defaultOutputDir).toBe('/persisted/downloads')
		expect('backdropRenderMode' in parsed.data.common).toBe(false)
		expect('uiStyle' in parsed.data.common).toBe(false)
		expect('styleHintDismissed' in parsed.data.common).toBe(false)
	})
})
