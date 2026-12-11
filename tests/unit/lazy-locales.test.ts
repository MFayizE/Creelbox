import {readFileSync} from 'node:fs'
import path from 'node:path'
import {describe, expect, it} from 'vite-plus/test'
import {LOCALE_LOADERS, loadLocale} from '@shared/i18n/lazyLocales.js'
import {SUPPORTED_LANGS} from '@shared/i18n/types.js'

const SOURCE = path.resolve(__dirname, '../../src/shared/i18n/lazyLocales.ts')

describe('lazy locale loaders', () => {
	it('has one loader per supported language, and no more', () => {
		expect(Object.keys(LOCALE_LOADERS).sort()).toEqual([...SUPPORTED_LANGS].sort())
	})

	it('loads a catalogue that actually holds translations', async () => {
		const de = await loadLocale('de')

		expect(Object.keys(de).length).toBeGreaterThan(0)
		expect(de).not.toEqual(await loadLocale('ja'))
	})

	// The static imports in resources.ts carry `with {type: 'json'}`; these must
	// not. Vite serves JSON as a JavaScript module, so the browser checks the
	// assertion against a `text/javascript` response and refuses the module. The
	// catalogue never arrives and every label renders as its raw key -- and
	// nothing else here would notice, because under vitest the import resolves
	// either way. This test is the only thing standing between that and a build.
	it('asserts no module type, which the browser would refuse', () => {
		expect(readFileSync(SOURCE, 'utf8')).not.toMatch(/import\('\.\/locales\/[^']+'\s*,/)
	})
})
