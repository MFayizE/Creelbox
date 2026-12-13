import type {ExploreTabCommand, ExploreTabItem, ExploreTabsState, ExploreViewState} from '@shared/types.js'
import {useAppStore} from '../../store/useAppStore.js'

// A page Explore has open. Main owns one WebContentsView per tab so switching
// or closing never leaves stale listeners or audio running.
export interface ExplorePageTab {
	id: string
	title: string
	url: string
	// Opened on the shelf rather than on a page, and still there.
	atHome: boolean
	muted?: boolean
}

let nextTabId = 0

export function newExploreTab(url = '', title = ''): ExplorePageTab {
	nextTabId += 1
	return {id: `tab-${nextTabId}`, title, url, atHome: url === ''}
}

// Closing the page you are on moves to its neighbour, as a browser does: the
// one on its right, or the last one when it was the right-most.
export function tabAfterClose(tabs: readonly ExplorePageTab[], closingId: string, activeId: string): {tabs: ExplorePageTab[]; activeId: string} {
	const index = tabs.findIndex(tab => tab.id === closingId)
	const left = tabs.filter(tab => tab.id !== closingId)
	if (left.length === 0 || index < 0) return {tabs: [...tabs], activeId}
	if (closingId !== activeId) return {tabs: left, activeId}
	const next = left[Math.min(index, left.length - 1)]
	return {tabs: left, activeId: next?.id ?? left[0]?.id ?? activeId}
}

export function tabArrival(tabs: readonly ExplorePageTab[], id: string): {tabs: ExplorePageTab[]; load: string | null} {
	const target = tabs.find(tab => tab.id === id)
	if (!target || target.atHome) return {tabs: [...tabs], load: null}
	if (target.url === '') return {tabs: tabs.map(tab => (tab.id === id ? {...tab, atHome: true} : tab)), load: null}
	return {tabs: [...tabs], load: target.url}
}

export function resolveExploreTabsState(exploreTabs: ExploreTabsState | null, view: ExploreViewState | null): ExploreTabsState {
	if (exploreTabs && exploreTabs.tabs.length > 0) return exploreTabs
	const fallback: ExploreTabItem = {id: 'tab-1', title: view?.title ?? '', url: view?.url ?? '', atHome: false, muted: false}
	return {tabs: [fallback], activeTabId: fallback.id}
}

export async function sendExploreTabCommand(command: ExploreTabCommand): Promise<void> {
	if (command.kind !== 'home') useAppStore.getState().clearExploreSniff()
	const result = await window.appApi.explore.tabCommand?.(command)
	if (result?.ok) useAppStore.setState({exploreTabs: result.data})
}
