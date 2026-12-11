import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import {beforeEach, describe, expect, it, vi} from 'vite-plus/test'

const logger = vi.hoisted(() => ({debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn()}))
vi.mock('electron-log/main.js', () => ({default: {...logger, scope: () => logger}}))

import {SettingsStore} from '@main/stores/SettingsStore.js'
import {defaultAppSettings, DEFAULTS} from '@shared/constants.js'
import {updateSettingsSchema} from '@shared/schemas.js'

// A style that is retired must not cost anyone the rest of their settings.
// `common` is parsed as one block, so a style name the enum no longer knows
// would take the language, theme, output directory and hotkeys with it.
describe('settings naming a style this build does not have', () => {
	const defaults = defaultAppSettings('/tmp')

	beforeEach(() => logger.warn.mockClear())

	async function storeHolding(common: Record<string, unknown>): Promise<SettingsStore> {
		const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'settings-retired-style-'))
		const saved = {common: {...defaults.common, ...common}, playlist: defaults.playlist, profiles: defaults.profiles}
		await fs.writeFile(path.join(dir, 'settings.json'), JSON.stringify(saved), 'utf-8')
		return new SettingsStore(dir, defaults)
	}

	it('keeps every other setting, and falls back to the default style', async () => {
		const settings = (await storeHolding({uiStyle: 'retired-style', language: 'de', uiZoom: 1.25, defaultOutputDir: '/persisted/downloads'})).getSync()

		expect(settings.common.language).toBe('de')
		expect(settings.common.uiZoom).toBe(1.25)
		expect(settings.common.defaultOutputDir).toBe('/persisted/downloads')
		expect(settings.common.uiStyle ?? DEFAULTS.uiStyle).toBe(DEFAULTS.uiStyle)
	})

	it('does not report the whole common section as invalid', async () => {
		await storeHolding({uiStyle: 'retired-style', language: 'de'})

		expect(logger.warn.mock.calls.filter(call => call[0] === 'Invalid persisted settings section; using defaults')).toEqual([])
	})

	// Only reads are lenient. A caller writing a style the build does not have
	// is a bug in the caller, and silently dropping it would hide the typo —
	// including when a valid field travels in the same payload.
	it('still rejects a style a caller tries to write', () => {
		expect(updateSettingsSchema.safeParse({common: {uiStyle: 'retired-style'}}).success).toBe(false)
		expect(updateSettingsSchema.safeParse({common: {uiStyle: 'retired-style', language: 'de'}}).success).toBe(false)
	})
})
