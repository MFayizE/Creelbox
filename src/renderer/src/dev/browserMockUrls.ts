// What the renderer-only mock makes of a URL: whether it is one, whether it
// should answer as a playlist, how many entries to invent, and which failure a
// `mockProbeError` query asks for.
//
// Pure, and apart from the mock itself, which is at the file-length cap.

import {YT_DLP_ERROR_KINDS, type YtDlpErrorKind} from 'ytdlp-errors'
import {isYouTubeHostname} from '@shared/sites/youtubeHost.js'

export function looksLikeUrl(input: string): boolean {
	try {
		const u = new URL(input)
		return u.protocol === 'http:' || u.protocol === 'https:'
	} catch {
		return false
	}
}

export function shouldMockPlaylistProbe(input: {url: string; playlistMode?: 'auto' | 'video' | 'playlist'}): boolean {
	if (input.playlistMode === 'playlist') return true
	if (input.playlistMode === 'video') return false
	try {
		const url = new URL(input.url)
		const host = url.hostname.toLowerCase().replace(/^www\./, '')
		if (url.searchParams.get('playlist') === '1') return true
		if (isYouTubeHostname(host)) {
			if (url.pathname.startsWith('/playlist')) return true
			if (!url.searchParams.has('v') && url.searchParams.has('list')) return true
		}
		return false
	} catch {
		return false
	}
}

export function mockPlaylistItemCount(url: string): number {
	try {
		const raw = new URL(url).searchParams.get('items')
		const parsed = Number(raw)
		return Number.isInteger(parsed) && parsed > 0 ? parsed : 12
	} catch {
		return 12
	}
}

export function mockProbeErrorKind(url: string): YtDlpErrorKind | null {
	try {
		const raw = new URL(url).searchParams.get('mockProbeError')
		return raw !== null && (YT_DLP_ERROR_KINDS as readonly string[]).includes(raw) ? (raw as YtDlpErrorKind) : null
	} catch {
		return null
	}
}
