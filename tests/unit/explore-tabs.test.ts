import {describe, expect, it} from 'vite-plus/test'
import {newExploreTab, tabAfterClose, type ExplorePageTab} from '@renderer/components/explore/exploreTabs.js'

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
