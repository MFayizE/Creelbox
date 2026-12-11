import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import {beforeEach, describe, expect, it, vi} from 'vite-plus/test'

const logger = vi.hoisted(() => ({debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn()}))
vi.mock('electron-log/main.js', () => ({default: {...logger, scope: () => logger}}))

import {SettingsStore} from '@main/stores/SettingsStore.js'
import {defaultAppSettings} from '@shared/constants.js'
import {updateSettingsSchema} from '@shared/schemas.js'

// This app had a style picker once, so settings files written by older builds
// still carry `uiStyle`. `common` is parsed as one block, so a key the schema
// no longer knows would take the language, theme, output directory and hotkeys
// with it. Anyone upgrading has one of these files, so this is the test that
// says their settings survive the upgrade.
describe('settings naming a UI style, which this build no longer has', () => {
	const defaults = defaultAppSettings('/tmp')

	beforeEach(() => logger.warn.mockClear())

	async function storeHolding(common: Record<string, unknown>): Promise<SettingsStore> {
		const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'settings-retired-style-'))
		const saved = {common: {...defaults.common, ...common}, playlist: defaults.playlist, profiles: defaults.profiles}
		await fs.writeFile(path.join(dir, 'settings.json'), JSON.stringify(saved), 'utf-8')
		return new SettingsStore(dir, defaults)
	}

	it('keeps every other setting and drops the style', async () => {
		const settings = (await storeHolding({uiStyle: 'aurora', language: 'de', uiZoom: 1.25, defaultOutputDir: '/persisted/downloads'})).getSync()

		expect(settings.common.language).toBe('de')
		expect(settings.common.uiZoom).toBe(1.25)
		expect(settings.common.defaultOutputDir).toBe('/persisted/downloads')
		expect('uiStyle' in settings.common).toBe(false)
	})

	// 'minimal' was the last default, so this is the file most users will have.
	it('keeps every other setting when the style was the default one', async () => {
		const settings = (await storeHolding({uiStyle: 'minimal', language: 'fr', hotkeyEnabled: true})).getSync()

		expect(settings.common.language).toBe('fr')
		expect(settings.common.hotkeyEnabled).toBe(true)
		expect('uiStyle' in settings.common).toBe(false)
	})

	it('does not report the whole common section as invalid', async () => {
		await storeHolding({uiStyle: 'aurora', language: 'de'})

		expect(logger.warn.mock.calls.filter(call => call[0] === 'Invalid persisted settings section; using defaults')).toEqual([])
	})

	// Writes used to reject a style the enum did not know, because a typo in an
	// IPC payload was a caller bug worth surfacing. With the field gone there is
	// no enum to check against: `uiStyle` is now just an unknown key, and
	// `commonSettingsPatchSchema` is deliberately not strict, so it is dropped
	// and whatever travelled with it still saves.
	it('drops the retired key from a write and saves the rest', () => {
		const parsed = updateSettingsSchema.safeParse({common: {uiStyle: 'aurora', language: 'de'}})

		expect(parsed.success).toBe(true)
		if (!parsed.success) return
		expect(parsed.data.common?.language).toBe('de')
		expect(parsed.data.common && 'uiStyle' in parsed.data.common).toBe(false)
	})

	it('rejects a write whose only field was the retired key', () => {
		expect(updateSettingsSchema.safeParse({common: {uiStyle: 'aurora'}}).success).toBe(false)
	})
})
