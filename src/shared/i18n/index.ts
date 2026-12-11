import i18next, {type BackendModule, type i18n as I18nInstance} from 'i18next'
import {initReactI18next} from 'react-i18next'
import {I18NEXT_BASE_OPTIONS} from './options.js'
import {loadLocale} from './lazyLocales.js'
import type {SupportedLang, EnTranslation} from './types.js'

export {SUPPORTED_LANGS, LANGUAGE_NATIVE_NAMES} from './types.js'
export type {SupportedLang} from './types.js'
export {isRtl} from './rtl.js'
export {pickLanguage} from './language.js'

// Fetching a catalogue is a dynamic import rather than a request, but i18next
// does not care which: giving it a backend is what makes the load happen at the
// right moment. changeLanguage() waits for the read before it resolves, so every
// caller -- the language picker, startup, a test doing `await changeLanguage('de')`
// -- keeps working untouched and simply awaits a little more.
const lazyBackend: BackendModule = {
	type: 'backend',
	init: () => undefined,
	read: (language, _namespace, callback) => {
		loadLocale(language as SupportedLang).then(
			resource => {
				callback(null, resource)
			},
			(error: unknown) => {
				callback(error instanceof Error ? error : new Error(String(error)), false)
			}
		)
	}
}

let started: Promise<I18nInstance> | null = null

// Await this before the first render. The catalogue has to be in place by then,
// or a non-English user watches the interface start in English and swap.
export async function initI18n(language: SupportedLang): Promise<I18nInstance> {
	if (started) {
		const instance = await started
		if (instance.language !== language) await instance.changeLanguage(language)
		return instance
	}
	started = i18next
		.use(lazyBackend)
		.use(initReactI18next)
		.init({...I18NEXT_BASE_OPTIONS, lng: language, partialBundledLanguages: true})
		.then(() => i18next)
	return started
}

export {i18next}

declare module 'i18next' {
	interface CustomTypeOptions {
		defaultNS: 'translation'
		resources: {translation: EnTranslation}
		// i18next 27 turned strictInterpolationChecks on by default, which demands
		// that every interpolation variable be supplied at the call site. Several
		// call sites build their key at runtime (status.*, format labels, select
		// options), so the variables cannot be known statically and the checks have
		// nothing to verify against. Keep the v26 behaviour, as i18next documents.
		strictInterpolationChecks: false
	}
}
