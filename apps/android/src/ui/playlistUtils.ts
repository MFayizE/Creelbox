export function isPurePlaylistUrl(rawUrl: string): boolean {
	try {
		const u = new URL(rawUrl.trim())
		const host = u.hostname.toLowerCase()
		const path = u.pathname.toLowerCase()
		if (host.includes('youtube.com') || host === 'youtu.be') {
			if (path === '/playlist' && u.searchParams.has('list')) return true
			if (path.startsWith('/channel/') || path.startsWith('/@')) return path.endsWith('/playlists')
			return false
		}
		if (host.includes('soundcloud.com') && path.includes('/sets/')) return true
		if (host.includes('vimeo.com') && (path.startsWith('/album/') || path.startsWith('/showcase/'))) return true
		if (host.includes('bandcamp.com') && path.startsWith('/album/')) return true
		if (host.includes('twitch.tv') && path.startsWith('/collections/')) return true
		if (host.includes('bilibili.com') && path.includes('/lists/')) return true
		return false
	} catch {
		return false
	}
}

export function isMixedVideoAndPlaylistUrl(rawUrl: string): boolean {
	try {
		const u = new URL(rawUrl.trim())
		const host = u.hostname.toLowerCase()
		if (!u.searchParams.has('list')) return false
		const listId = u.searchParams.get('list')?.trim() ?? ''
		if (!listId) return false
		if (host === 'youtu.be') {
			return u.pathname.replace(/^\/+/, '').length >= 6
		}
		if (host.includes('youtube.com')) {
			return u.pathname.toLowerCase() === '/watch' && u.searchParams.has('v')
		}
		return false
	} catch {
		return false
	}
}

export function isLikelyPlaylistUrl(rawUrl: string): boolean {
	return isPurePlaylistUrl(rawUrl) || isMixedVideoAndPlaylistUrl(rawUrl)
}

export function stripPlaylistParam(rawUrl: string): string {
	try {
		const u = new URL(rawUrl.trim())
		u.searchParams.delete('list')
		u.searchParams.delete('index')
		u.searchParams.delete('start_radio')
		return u.toString()
	} catch {
		return rawUrl
	}
}

export function formatDuration(seconds?: number | null): string {
	if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds <= 0) return ''
	const total = Math.round(seconds)
	const h = Math.floor(total / 3600)
	const m = Math.floor((total % 3600) / 60)
	const s = total % 60
	if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
	return `${m}:${String(s).padStart(2, '0')}`
}
