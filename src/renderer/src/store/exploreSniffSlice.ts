import type {ProbeResult} from '@shared/types.js'
import type {ExploreSniff, ExploreSniffItem, ExploreSniffSlice, GetState, SetState} from './types.js'

// What the page in Explore is playing, read once and listed: a playlist or a
// mix becomes a row each, a single video becomes one row. The drawer picks
// from it, so nobody has to right-click every card to take a page.

export const EMPTY_EXPLORE_SNIFF: ExploreSniff = {url: '', status: 'idle', items: [], selected: []}

function itemsFrom(url: string, probe: ProbeResult): ExploreSniffItem[] {
	if (probe.kind === 'playlist') {
		return probe.entries.map(entry => ({id: entry.id, title: entry.title, url: entry.url, thumbnail: entry.thumbnail, durationSeconds: entry.duration ?? null}))
	}
	return [{id: url, title: probe.title, url, thumbnail: probe.thumbnail, durationSeconds: probe.duration ?? null}]
}

// One look at a time: a page swapped while the last one is still reading must
// not land its list on top of the new one.
let sniffToken = 0

export function createExploreSniffSlice(set: SetState, get: GetState): ExploreSniffSlice {
	return {
		exploreSniff: EMPTY_EXPLORE_SNIFF,
		exploreSniffOpen: false,

		setExploreSniffOpen: open => set({exploreSniffOpen: open}),

		clearExploreSniff: () => {
			sniffToken += 1
			set({exploreSniff: EMPTY_EXPLORE_SNIFF, exploreSniffOpen: false})
		},

		toggleExploreSniffItem: id =>
			set(state => {
				const taken = state.exploreSniff.selected.includes(id)
				return {exploreSniff: {...state.exploreSniff, selected: taken ? state.exploreSniff.selected.filter(entry => entry !== id) : [...state.exploreSniff.selected, id]}}
			}),

		sniffExplorePage: async url => {
			const trimmed = url.trim()
			if (!trimmed) {
				get().clearExploreSniff()
				return
			}
			sniffToken += 1
			const token = sniffToken
			set({exploreSniff: {...EMPTY_EXPLORE_SNIFF, url: trimmed, status: 'loading'}, exploreSniffOpen: true})
			const result = await window.appApi.downloads.probe({url: trimmed, ownerKey: EXPLORE_SNIFF_KEY})
			// A newer page has taken over: this answer is about the last one.
			if (token !== sniffToken) return
			if (!result.ok) {
				set({exploreSniff: {...EMPTY_EXPLORE_SNIFF, url: trimmed, status: 'error'}})
				return
			}
			const items = itemsFrom(trimmed, result.data)
			set({exploreSniff: {url: trimmed, status: 'ready', items, selected: items.map(item => item.id)}})
		}
	}
}

// The drawer's own probe, cancellable without touching the wizard's.
export const EXPLORE_SNIFF_KEY = 'explore-sniff'
