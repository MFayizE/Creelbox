import {FEEDBACK_CONFIGURED} from '@shared/constants.js'
import type {SupportedLang} from '@shared/types.js'

// Upstream shipped one Tally form per app language, owned by its maintainer.
// This fork has no forms of its own, so every id is empty and the feedback
// dialog stays closed. Fill these in to wire up your own Tally forms.
// Original note follows.
// One Tally form per app language, all with the same questions, logic and
// hidden fields; Ek6M8B is the English master the others are translated from.
// The map is total, so a new app language fails the type check until its form
// exists. Tally has no built-in language for am, km, my, om, sw and ur, so those
// forms show Tally's own messages (validation, thank-you page) in English; gl
// shows them in Spanish. ps borrows Persian for them so the form reads right to
// left, he is right to left too, and nb uses Tally's `no`.
const FEEDBACK_FORM_IDS: Readonly<Record<SupportedLang, string>> = {
	en: '',
	am: '',
	ar: '',
	bg: '',
	bn: '',
	ca: '',
	cs: '',
	da: '',
	de: '',
	el: '',
	es: '',
	et: '',
	eu: '',
	fa: '',
	fi: '',
	fr: '',
	gl: '',
	he: '',
	hi: '',
	hr: '',
	hu: '',
	id: '',
	it: '',
	ja: '',
	km: '',
	ko: '',
	lt: '',
	lv: '',
	my: '',
	nb: '',
	nl: '',
	om: '',
	pl: '',
	ps: '',
	pt: '',
	ro: '',
	ru: '',
	sk: '',
	sl: '',
	sr: '',
	sv: '',
	sw: '',
	th: '',
	tr: '',
	uk: '',
	ur: '',
	uz: '',
	vi: '',
	zh: '',
	'zh-Hant': ''
}

export function feedbackFormId(language: SupportedLang): string {
	return FEEDBACK_FORM_IDS[language]
}

// No form configured means the build has no feedback destination, so its entry
// points stay hidden rather than opening a popup that goes nowhere.
export function isFeedbackConfigured(language: SupportedLang): boolean {
	return FEEDBACK_CONFIGURED && FEEDBACK_FORM_IDS[language] !== ''
}
