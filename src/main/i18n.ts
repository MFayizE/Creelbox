import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createInstance, type TFunction} from 'i18next'
import en from '@shared/i18n/locales/en.json' with {type: 'json'}
import {loadLocale} from '@shared/i18n/lazyLocales.js'
import {I18NEXT_BASE_OPTIONS} from '@shared/i18n/options.js'
import {SUPPORTED_LANGS, type SupportedLang} from '@shared/i18n/types.js'

// Own instance, never the renderer's global one: main translates per call for
// whichever language the window currently shows. Only English is eager; other
// locales load lazily via ensureMainLocale(), with a synchronous source-tree
// fallback so direct calls in TS unit tests stay synchronous.
const i18n = createInstance()
void i18n.init({...I18NEXT_BASE_OPTIONS, lng: 'en', initAsync: false, resources: {en: {translation: en}}})
// Main's callers build keys at runtime (menu templates, outcome tables), which
// the typed resource keys can't express. Widening is safe: i18next answers an
// unknown key with the key itself, never a throw.
const translate = i18n.t as (key: string, options: Record<string, unknown>) => string
const pendingLoads = new Map<SupportedLang, Promise<void>>()

function tryLoadFromSourceTreeSync(lang: SupportedLang): void {
	if (lang === 'en' || i18n.hasResourceBundle(lang, 'translation') || !(SUPPORTED_LANGS as readonly string[]).includes(lang)) return
	try {
		const localePath = path.join(path.dirname(fileURLToPath(import.meta.url)), `../shared/i18n/locales/${lang}.json`)
		if (!fs.existsSync(localePath)) return
		const parsed: unknown = JSON.parse(fs.readFileSync(localePath, 'utf8'))
		if (parsed && typeof parsed === 'object') {
			i18n.addResourceBundle(lang, 'translation', parsed, true, true)
		}
	} catch {
		// In packaged builds, locales live in lazy chunks loaded via ensureMainLocale().
	}
}

export async function ensureMainLocale(lang: SupportedLang): Promise<void> {
	if (lang === 'en' || i18n.hasResourceBundle(lang, 'translation') || !(SUPPORTED_LANGS as readonly string[]).includes(lang)) return
	const existing = pendingLoads.get(lang)
	if (existing) return existing
	const task = loadLocale(lang)
		.then(bundle => {
			if (!i18n.hasResourceBundle(lang, 'translation')) {
				i18n.addResourceBundle(lang, 'translation', bundle, true, true)
			}
		})
		.catch(() => {
			tryLoadFromSourceTreeSync(lang)
		})
		.finally(() => {
			pendingLoads.delete(lang)
		})
	pendingLoads.set(lang, task)
	return task
}

// Same lookup the renderer does: missing keys fall back to English, then to the
// key itself, and a `count` param picks the locale's own plural form.
export function mainT(lang: SupportedLang, dottedKey: string, params?: Record<string, string | number>): string {
	tryLoadFromSourceTreeSync(lang)
	return translate(dottedKey, {...params, lng: lang})
}

// A translator fixed to one language, for shared code that takes an i18next
// `t` (profileFormatLabel). Ask for it per use: the window's language changes.
export function mainTranslator(lang: SupportedLang): TFunction {
	tryLoadFromSourceTreeSync(lang)
	return i18n.getFixedT(lang)
}
