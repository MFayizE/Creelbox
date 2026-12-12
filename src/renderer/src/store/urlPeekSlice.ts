import type {ProbeResult} from '@shared/types.js'
import {getIncompleteCookiesConfigIssue} from '@shared/cookiesConfig.js'
import type {GetState, SetState, UrlPeekSlice} from './types.js'

// The deck asks about a link the moment it settles, before anything is
// queued, so the screen can show what the link is rather than only its text.
// It carries its own owner key, so main keeps it apart from the wizard's
// probe; there is no keyed cancel to call, so a stale answer is dropped on
// arrival by the token below rather than stopped in flight.
const PEEK_KEY = 'url-peek'
// Long enough that typing a link does not fire a probe per keystroke, short
// enough that a paste answers while the eye is still on the field.
const PEEK_DEBOUNCE_MS = 450

let peekTimer: ReturnType<typeof setTimeout> | null = null
let peekToken = 0

function peekFromProbe(url: string, probe: ProbeResult): UrlPeekSlice['urlPeek'] {
	if (probe.kind === 'playlist') {
		return {url, status: 'ready', kind: 'playlist', title: probe.playlistTitle, thumbnail: '', uploader: '', durationSeconds: null, extractor: probe.extractor, entryCount: probe.entries.length, video: null}
	}
	return {url, status: 'ready', kind: 'video', title: probe.title, thumbnail: probe.thumbnail, uploader: probe.uploader ?? '', durationSeconds: probe.duration ?? null, extractor: probe.extractor, entryCount: null, video: probe}
}

export const EMPTY_URL_PEEK: UrlPeekSlice['urlPeek'] = {url: '', status: 'idle', kind: null, title: '', thumbnail: '', uploader: '', durationSeconds: null, extractor: '', entryCount: null, video: null}

export function createUrlPeekSlice(set: SetState, get: GetState): UrlPeekSlice {
	return {
		urlPeek: EMPTY_URL_PEEK,

		clearUrlPeek: () => {
			peekToken += 1
			if (peekTimer) clearTimeout(peekTimer)
			peekTimer = null
			// A look already with yt-dlp is stopped too, not just one still
			// waiting on the debounce: left running it answers after the user has
			// moved on, and the wizard's own probe has to queue behind it.
			void window.appApi.downloads.probeCancelOwned?.(PEEK_KEY)
			set({urlPeek: EMPTY_URL_PEEK})
		},

		peekUrl: (url: string) => {
			const trimmed = url.trim()
			peekToken += 1
			const token = peekToken
			if (peekTimer) clearTimeout(peekTimer)
			if (!trimmed) {
				set({urlPeek: EMPTY_URL_PEEK})
				return
			}
			// Half-set cookies stop a download; they stop this look as well,
			// rather than spending a probe that would be refused the same way.
			if (getIncompleteCookiesConfigIssue(get().settings?.common)) {
				set({urlPeek: EMPTY_URL_PEEK})
				return
			}
			set({urlPeek: {...EMPTY_URL_PEEK, url: trimmed, status: 'loading'}})
			peekTimer = setTimeout(() => {
				window.appApi.downloads
					// A look at the link, not at what it belongs to: a video inside a
					// playlist is read as that video, so the peek never enumerates a
					// list the user has not asked for.
					.probe({url: trimmed, playlistMode: 'video', ownerKey: PEEK_KEY})
					.then(
						result => {
							// A newer link has already taken over: let it have the field.
							if (token !== peekToken) return
							set({urlPeek: result.ok ? peekFromProbe(trimmed, result.data) : {...EMPTY_URL_PEEK, url: trimmed, status: 'error'}})
						},
						(error: unknown) => {
							if (token !== peekToken) return
							console.warn('[url-peek] probe failed', error)
							set({urlPeek: {...EMPTY_URL_PEEK, url: trimmed, status: 'error'}})
						}
					)
			}, PEEK_DEBOUNCE_MS)
		}
	}
}
