import type {PlaylistEntry, ProbeResult, QueueItem} from '@shared/types.js'

// Showcase content for browser-mock (`?showcase=1`): replaces the workbench's
// "Mock …" fixture titles and remote thumbnails with neutral sample titles and
// generated artwork, so README and store screenshots look like real use without
// showing anyone's actual video art. Deterministic: the same item always gets
// the same title and artwork. Placeholder-only states stay testable because the
// workbench without the knob is unchanged.

const SAMPLE_TITLES = [
	'Tide Pools of the Outer Hebrides',
	'Slow Ferry to the Northern Isles',
	'A Year in One Hedgerow',
	'Harbour Lights, Recorded at Dusk',
	'Peat, Moss and Standing Water',
	'The Last Working Lighthouse',
	'Estuary Birds at Low Water',
	'Reed Beds in a Rising Wind',
	'Mending Nets: A Quiet Trade',
	'Kelp Forests Under Grey Sky',
	'Night Fishing off the Point',
	'Salt Marsh Through Four Seasons',
	'The River from Source to Sea',
	'Boatyard Winter Work',
	'Low Cloud Over the Firth',
	'Creel Boats at First Light',
	'Rain on the Workshop Roof'
] as const

// Creelbox's own: the app's ink and greens, lifted by the accent. Deliberately
// not a stock sunset gradient -- the artwork should read as this app's, even in
// a thumbnail two centimetres wide.
const PALETTES = [
	['#071B18', '#0E3D2E', '#A7FF00'],
	['#061714', '#13382F', '#7FD4A8'],
	['#0A1F1B', '#1B5E38', '#D4FF7A'],
	['#071B18', '#0B4F4A', '#38BDF8'],
	['#0B221E', '#2A5B3C', '#A7FF00'],
	['#061714', '#154E4A', '#5EEAD4'],
	['#0A1F1B', '#3B5E1F', '#D9F99D'],
	['#071B18', '#124C3A', '#86EFAC'],
	['#0B221E', '#0E3D2E', '#BEF264']
] as const

// A fixture title that came from the workbench rather than a real-world name.
const FIXTURE_TITLE = /^(Mock|Scenario)\b/
// The workbench probes `https://example.com/<scenario>`; real sources show a real host.
const FIXTURE_HOST = /^https?:\/\/(www\.)?example\.com\//
// The default mock video is a 24-hour livestream; a sample title needs a normal length.
const MAX_SAMPLE_DURATION_SECONDS = 4 * 60 * 60

function hash(text: string): number {
	let value = 7
	for (const char of text) value = (Math.imul(value, 31) + char.charCodeAt(0)) >>> 0
	return value
}

export function showcaseTitle(seed: string): string {
	return SAMPLE_TITLES[hash(seed) % SAMPLE_TITLES.length]
}

export function showcaseArtwork(seed: string): string {
	const value = hash(seed)
	const [ink, deep, accent] = PALETTES[value % PALETTES.length]
	// A level meter, not a landscape: bars rising from the floor, lit from one
	// side, which says "a thing that plays" at any size.
	const bars = Array.from({length: 11}, (_, index) => {
		const height = 28 + ((value >> (index % 12)) % 118)
		const x = 34 + index * 38
		const dim = index % 3 === 1 ? '.55' : index % 3 === 2 ? '.78' : '1'
		return `<rect x="${x}" y="${232 - height}" width="22" height="${height}" rx="7" fill="${accent}" opacity="${dim}"/>`
	}).join('')
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270" viewBox="0 0 480 270"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${deep}"/><stop offset="1" stop-color="${ink}"/></linearGradient><radialGradient id="h" cx="22%" cy="14%" r="72%"><stop offset="0" stop-color="${accent}" stop-opacity=".30"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient></defs><rect width="480" height="270" fill="url(#g)"/><rect width="480" height="270" fill="url(#h)"/>${bars}<rect x="0" y="236" width="480" height="34" fill="${ink}" opacity=".55"/></svg>`
	return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function showcaseUrl(url: string, seed: string): string {
	return FIXTURE_HOST.test(url) ? `https://www.youtube.com/watch?v=${hash(seed).toString(36)}` : url
}

function title(current: string, seed: string): string {
	return FIXTURE_TITLE.test(current) ? showcaseTitle(seed) : current
}

function duration(seconds: number | undefined): number | undefined {
	return seconds !== undefined && seconds > MAX_SAMPLE_DURATION_SECONDS ? 1122 + (seconds % 600) : seconds
}

// Workbench links use real, recognisable video IDs; showcase links use neutral ones.
export function showcaseWatchUrl(url: string): string {
	return url.replace(/([?&]v=)([\w-]+)/, (_match, prefix: string, id: string) => `${prefix}${hash(id).toString(36)}`)
}

export function showcasePlaylistEntry(entry: PlaylistEntry): PlaylistEntry {
	const seed = entry.id
	return {...entry, title: title(entry.title, seed), thumbnail: showcaseArtwork(seed), duration: duration(entry.duration)}
}

export function showcaseProbe(probe: ProbeResult): ProbeResult {
	const seed = probe.webpageUrl
	const webpageUrl = showcaseUrl(probe.webpageUrl, seed)
	if (probe.kind === 'playlist') return {...probe, webpageUrl, playlistTitle: title(probe.playlistTitle, seed), entries: probe.entries.map(showcasePlaylistEntry)}
	return {...probe, webpageUrl, title: title(probe.title, seed), thumbnail: showcaseArtwork(seed), duration: duration(probe.duration)}
}

// A placeholder row (no job yet) has no artwork in the app either, so it keeps none.
export function showcaseQueueItem(item: QueueItem): QueueItem {
	const seed = item.id
	return {...item, title: title(item.title, seed), thumbnail: item.job.kind === 'unresolved' ? item.thumbnail : showcaseArtwork(seed)}
}
