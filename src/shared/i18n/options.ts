// The i18next settings both processes share, minus the catalogues themselves:
// main loads all of them eagerly (resources.ts) because mainT translates into
// any language synchronously; the renderer loads one at a time (lazyLocales.ts).
// Keeping the settings here means the two cannot drift on fallback or plurals.
import type {InitOptions} from 'i18next'
import {SUPPORTED_LANGS} from './types.js'

export const I18NEXT_BASE_OPTIONS = {fallbackLng: 'en', supportedLngs: SUPPORTED_LANGS, defaultNS: 'translation', ns: ['translation'], interpolation: {escapeValue: false}, returnNull: false} satisfies InitOptions
