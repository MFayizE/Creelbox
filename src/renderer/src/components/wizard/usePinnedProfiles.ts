import {useAppStore} from '../../store/useAppStore.js'
import {buildDownloadProfileActionModel} from './downloadProfileActions.js'
import {pinnedProfileOptions, reorderPinnedProfiles, togglePinnedProfile} from './pinnedProfiles.js'

// Pinning writes the list the URL screen reads. With nothing pinned yet the
// screen shows the first few profiles, so the first pin starts from those
// rather than from an empty strip. Every place that pins goes through here,
// so a pin from a card, from the dock and from the editor mean the same.
export function usePinnedProfiles(): {isPinned: (id: string) => boolean; count: number; toggle: (id: string) => void; reorder: (id: string, targetId: string) => void} {
	const profilesPrefs = useAppStore(state => state.settings?.profiles)
	const setPinnedDownloadProfiles = useAppStore(state => state.setPinnedDownloadProfiles)
	const shown = pinnedProfileOptions(profilesPrefs, buildDownloadProfileActionModel(profilesPrefs).options)
	const shownIds = shown.map(option => option.profile.id)

	return {isPinned: id => shownIds.includes(id), count: shownIds.length, toggle: id => void setPinnedDownloadProfiles(togglePinnedProfile(profilesPrefs, id, shownIds)), reorder: (id, targetId) => void setPinnedDownloadProfiles(reorderPinnedProfiles(profilesPrefs, shownIds, id, targetId))}
}
