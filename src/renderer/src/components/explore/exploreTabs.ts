// A page Explore has open. Only the active one is live -- the browser holds a
// single view -- so the others are remembered by their address and come back
// when their tab does.
export interface ExplorePageTab {
	id: string
	title: string
	url: string
	// Opened on the shelf rather than on a page, and still there.
	atHome: boolean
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
