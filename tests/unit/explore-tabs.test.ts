import {describe, expect, it} from 'vite-plus/test'
import {newExploreTab, tabAfterClose, tabArrival, type ExplorePageTab} from '@renderer/components/explore/exploreTabs.js'

const tabs = (...ids: string[]): ExplorePageTab[] => ids.map(id => ({id, title: id, url: `https://example.com/${id}`, atHome: false}))

describe('newExploreTab', () => {
	it('opens on the shelf, with an address of its own once it has one', () => {
		expect(newExploreTab()).toMatchObject({atHome: true, url: '', title: ''})
		expect(newExploreTab('https://vimeo.com/', 'Vimeo')).toMatchObject({atHome: false, url: 'https://vimeo.com/', title: 'Vimeo'})
	})

	it('gives every page its own id', () => {
		expect(newExploreTab().id).not.toBe(newExploreTab().id)
	})
})

describe('tabAfterClose', () => {
	it('moves to the page on the right when the open one is closed', () => {
		expect(tabAfterClose(tabs('a', 'b', 'c'), 'b', 'b')).toEqual({tabs: tabs('a', 'c'), activeId: 'c'})
	})

	it('moves left when the right-most is closed', () => {
		expect(tabAfterClose(tabs('a', 'b', 'c'), 'c', 'c')).toEqual({tabs: tabs('a', 'b'), activeId: 'b'})
	})

	it('leaves the open page alone when another is closed', () => {
		expect(tabAfterClose(tabs('a', 'b', 'c'), 'a', 'b')).toEqual({tabs: tabs('b', 'c'), activeId: 'b'})
	})

	// The strip hides the close button on a lone tab, so this is the guard
	// behind that: closing the last page would leave the browser with none.
	it('refuses to close the last page', () => {
		expect(tabAfterClose(tabs('a'), 'a', 'a')).toEqual({tabs: tabs('a'), activeId: 'a'})
	})

	it('ignores a page that is not there', () => {
		expect(tabAfterClose(tabs('a', 'b'), 'zz', 'a')).toEqual({tabs: tabs('a', 'b'), activeId: 'a'})
	})
})

describe('arriving at a tab', () => {
	// The bug this fixes: the first tab starts on a page with nothing remembered,
	// so coming back to it left the other tab's page on screen under its name.
	it('sends a tab that remembers nothing to the shelf rather than to whoever was on screen', () => {
		const blank = {...newExploreTab(), atHome: false}
		const other = newExploreTab('https://example.com/watch', 'A video')
		const arrival = tabArrival([blank, other], blank.id)
		expect(arrival.load).toBeNull()
		expect(arrival.tabs.find(tab => tab.id === blank.id)?.atHome).toBe(true)
		expect(arrival.tabs.find(tab => tab.id === other.id)?.atHome).toBe(false)
	})

	it('loads the page a tab remembers', () => {
		const here = {...newExploreTab(), atHome: false}
		const there = {...newExploreTab(), atHome: false, url: 'https://example.com/watch', title: 'A video'}
		expect(tabArrival([here, there], there.id).load).toBe('https://example.com/watch')
	})

	it('leaves a tab on the shelf on the shelf', () => {
		const shelf = newExploreTab()
		expect(shelf.atHome).toBe(true)
		const arrival = tabArrival([shelf], shelf.id)
		expect(arrival.load).toBeNull()
		expect(arrival.tabs).toEqual([shelf])
	})

	it('asks for nothing when the tab is gone', () => {
		expect(tabArrival([newExploreTab()], 'tab-missing').load).toBeNull()
	})
})
