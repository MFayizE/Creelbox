// One dynamic import per language, so the bundler can split each catalogue into
// its own chunk. Importing them statically (as resources.ts still does for the
// main process) put all 50 in the renderer's entry: 5.0 MB of JSON parsed at
// startup, of which a session uses one.
//
// The specifiers are literals on purpose. A computed `import(\`./locales/${lang}.json\`)`
// would make the bundler emit every match anyway, which is the thing being avoided.
//
// No `with {type: 'json'}` here, unlike the static imports in resources.ts. Vite
// serves JSON as a JavaScript module, so the browser checks the assertion against
// a `text/javascript` response and refuses the module outright -- the interface
// then renders raw key names. Bundled, these resolve to the same default export.
import type {LocaleResource, SupportedLang} from './types.js'

export const LOCALE_LOADERS: Record<SupportedLang, () => Promise<LocaleResource>> = {
	am: async () => (await import('./locales/am.json')).default,
	ar: async () => (await import('./locales/ar.json')).default,
	bg: async () => (await import('./locales/bg.json')).default,
	bn: async () => (await import('./locales/bn.json')).default,
	ca: async () => (await import('./locales/ca.json')).default,
	cs: async () => (await import('./locales/cs.json')).default,
	da: async () => (await import('./locales/da.json')).default,
	de: async () => (await import('./locales/de.json')).default,
	el: async () => (await import('./locales/el.json')).default,
	en: async () => (await import('./locales/en.json')).default,
	es: async () => (await import('./locales/es.json')).default,
	et: async () => (await import('./locales/et.json')).default,
	eu: async () => (await import('./locales/eu.json')).default,
	fa: async () => (await import('./locales/fa.json')).default,
	fi: async () => (await import('./locales/fi.json')).default,
	fr: async () => (await import('./locales/fr.json')).default,
	gl: async () => (await import('./locales/gl.json')).default,
	he: async () => (await import('./locales/he.json')).default,
	hi: async () => (await import('./locales/hi.json')).default,
	hr: async () => (await import('./locales/hr.json')).default,
	hu: async () => (await import('./locales/hu.json')).default,
	id: async () => (await import('./locales/id.json')).default,
	it: async () => (await import('./locales/it.json')).default,
	ja: async () => (await import('./locales/ja.json')).default,
	km: async () => (await import('./locales/km.json')).default,
	ko: async () => (await import('./locales/ko.json')).default,
	lt: async () => (await import('./locales/lt.json')).default,
	lv: async () => (await import('./locales/lv.json')).default,
	my: async () => (await import('./locales/my.json')).default,
	nb: async () => (await import('./locales/nb.json')).default,
	nl: async () => (await import('./locales/nl.json')).default,
	om: async () => (await import('./locales/om.json')).default,
	pl: async () => (await import('./locales/pl.json')).default,
	ps: async () => (await import('./locales/ps.json')).default,
	pt: async () => (await import('./locales/pt.json')).default,
	ro: async () => (await import('./locales/ro.json')).default,
	ru: async () => (await import('./locales/ru.json')).default,
	sk: async () => (await import('./locales/sk.json')).default,
	sl: async () => (await import('./locales/sl.json')).default,
	sr: async () => (await import('./locales/sr.json')).default,
	sv: async () => (await import('./locales/sv.json')).default,
	sw: async () => (await import('./locales/sw.json')).default,
	th: async () => (await import('./locales/th.json')).default,
	tr: async () => (await import('./locales/tr.json')).default,
	uk: async () => (await import('./locales/uk.json')).default,
	ur: async () => (await import('./locales/ur.json')).default,
	uz: async () => (await import('./locales/uz.json')).default,
	vi: async () => (await import('./locales/vi.json')).default,
	zh: async () => (await import('./locales/zh.json')).default,
	'zh-Hant': async () => (await import('./locales/zh-Hant.json')).default
}

export async function loadLocale(lang: SupportedLang): Promise<LocaleResource> {
	return LOCALE_LOADERS[lang]()
}
