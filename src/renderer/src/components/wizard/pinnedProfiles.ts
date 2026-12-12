import type {DownloadProfilesPrefs} from '@shared/types.js'
import type {ProfilePickerOption} from './profilePickerOptions.js'

// How many the URL screen's strip holds. Five across is the widest row that
// still keeps a profile's name on one line at the deck's reading width.
export const PINNED_PROFILE_SLOTS = 5

// The profiles the URL screen keeps one click away. The user's pins decide it,
// in the order they pinned them; a profile that has since been deleted or
// hidden drops out silently rather than leaving a hole. With no pins at all --
// a fresh install, or every pin removed -- the strip falls back to the start of
// the profile list, so it is never empty and never needs setting up first.
export function pinnedProfileOptions(prefs: DownloadProfilesPrefs | undefined, options: readonly ProfilePickerOption[]): ProfilePickerOption[] {
	const visible = options.filter(option => !option.hidden)
	const pinned = prefs?.pinned ?? []
	if (pinned.length === 0) return visible.slice(0, PINNED_PROFILE_SLOTS)
	const byId = new Map(visible.map(option => [option.profile.id, option]))
	return pinned
		.map(id => byId.get(id))
		.filter((option): option is ProfilePickerOption => option !== undefined)
		.slice(0, PINNED_PROFILE_SLOTS)
}

// Whether this profile is one the URL screen shows, as the user set it: a
// fallback strip is not a pin, so unpinning from it would have nothing to
// remove.
export function isPinnedProfile(prefs: DownloadProfilesPrefs | undefined, profileId: string): boolean {
	return (prefs?.pinned ?? []).includes(profileId)
}

// The pins after this one is turned on or off. Pinning adds to the end, where
// the strip shows it; the slot limit is the strip's, not the list's, so a pin
// beyond it is kept and shows once an earlier one is removed.
export function togglePinnedProfile(prefs: DownloadProfilesPrefs | undefined, profileId: string, fallback: readonly string[]): string[] {
	const current = prefs?.pinned ?? [...fallback]
	return current.includes(profileId) ? current.filter(id => id !== profileId) : [...current, profileId]
}
