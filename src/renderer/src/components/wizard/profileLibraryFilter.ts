import {isBuiltinDownloadProfileId} from '@shared/downloadProfiles.js'
import type {DownloadProfile} from '@shared/types.js'

// The library's own slices. `all` is not a filter so much as the absence of
// one, and it is first so the bar reads as a scale from everything down.
export const PROFILE_FILTERS = ['all', 'pinned', 'video', 'audio', 'custom', 'hidden'] as const
export type ProfileFilter = (typeof PROFILE_FILTERS)[number]

export const PROFILE_DENSITIES = ['grid', 'list'] as const
export type ProfileDensity = (typeof PROFILE_DENSITIES)[number]

function isVideo(profile: DownloadProfile): boolean {
	return profile.media.kind === 'video-audio' || profile.media.kind === 'video-only'
}

function isAudio(profile: DownloadProfile): boolean {
	return profile.media.kind === 'audio-only' || profile.media.kind === 'subtitles-only'
}

export function matchesProfileFilter(profile: DownloadProfile, filter: ProfileFilter, pinned: ReadonlySet<string>): boolean {
	switch (filter) {
		case 'pinned':
			return pinned.has(profile.id)
		case 'video':
			return isVideo(profile)
		case 'audio':
			return isAudio(profile)
		case 'custom':
			return !isBuiltinDownloadProfileId(profile.id)
		case 'hidden':
			return !profile.enabled
		default:
			return true
	}
}

// What the search reads: the name the user sees, the spec line the card
// shows, and the destination, so "4K", "H.264" and a folder all find it.
export function profileSearchText(name: string, format: string, destination: string): string {
	return `${name} ${format} ${destination}`.toLowerCase()
}

export function matchesProfileSearch(text: string, query: string): boolean {
	const trimmed = query.trim().toLowerCase()
	if (!trimmed) return true
	// Every word must appear, in any order: "4k mkv" finds a 4K MKV profile.
	return trimmed.split(/\s+/).every(word => text.includes(word))
}

export function profileFilterCounts(profiles: readonly DownloadProfile[], pinned: ReadonlySet<string>): Record<ProfileFilter, number> {
	const counts = {} as Record<ProfileFilter, number>
	for (const filter of PROFILE_FILTERS) counts[filter] = profiles.filter(profile => matchesProfileFilter(profile, filter, pinned)).length
	return counts
}

// Written out rather than composed, so a key that loses its last caller is
// found by the unused-string check instead of hiding behind a template.
export const PROFILE_FILTER_LABEL_KEYS = {
	all: 'wizard.url.profile.filter.all',
	pinned: 'wizard.url.profile.filter.pinned',
	video: 'wizard.url.profile.filter.video',
	audio: 'wizard.url.profile.filter.audio',
	custom: 'wizard.url.profile.filter.custom',
	hidden: 'wizard.url.profile.filter.hidden'
} as const satisfies Record<ProfileFilter, string>

export const PROFILE_DENSITY_LABEL_KEYS = {grid: 'wizard.url.profile.density.grid', list: 'wizard.url.profile.density.list'} as const satisfies Record<ProfileDensity, string>
