import type {AppApi} from '@shared/api.js'
import {fail} from '@shared/result.js'
import {exploreAddressScope, isExploreAddress} from '@shared/sites/exploreAddress.js'
import {youtubeSite} from '@shared/sites/youtube.js'
import type {ExploreLinkAction, ExploreTabsState, ExploreViewBounds, ExploreViewState} from '@shared/types.js'

const HOME_URL = 'https://www.youtube.com/'

// The mock page's link menu sends its picks here, as main sends the native menu's.
const linkActionListeners = new Set<(action: ExploreLinkAction) => void>()
export function emitMockLinkAction(action: ExploreLinkAction): void {
	for (const listener of linkActionListeners) listener(action)
}

// Every call the renderer made to the fake view, for browser tests to read.
// Exists only in browser-mock: this module is imported nowhere else.
export interface ExploreMockCalls {
	setBounds: ExploreViewBounds[]
	setVisible: boolean[]
	setActive: boolean[]
	setMuted: boolean[]
	capture: number
}

declare global {
	interface Window {
		__exploreMockCalls?: ExploreMockCalls
	}
}

interface MockTabEntry {
	id: string
	history: string[]
	index: number
	title: string
	atHome: boolean
	muted: boolean
}

function titleForMockUrl(url: string, fallback: string): string {
	if (!url) return ''
	try {
		const parsed = new URL(url)
		if (parsed.pathname === '/watch') return 'Sample watch page'
		if (parsed.pathname.startsWith('/@')) return 'Sample channel'
		return fallback || 'Sample page'
	} catch {
		return fallback || 'Sample page'
	}
}

// browser-mock stand-in for the native Explore view: no page is ever loaded,
// but the address, history, multi-tab strip and signed-in flag drive the UI.
export function createExploreMock(initial: ExploreViewState): {api: AppApi['explore']; setAdBlock: (enabled: boolean) => void} {
	const listeners = new Set<(state: ExploreViewState) => void>()
	const tabsListeners = new Set<(tabs: ExploreTabsState) => void>()
	const calls: ExploreMockCalls = {setBounds: [], setVisible: [], setActive: [], setMuted: [], capture: 0}
	window.__exploreMockCalls = calls
	const initialHistory = initial.url ? (initial.canGoBack ? [HOME_URL, initial.url] : [initial.url]) : []
	let tabSeq = 1
	let tabs: MockTabEntry[] = [{id: 'tab-1', history: initialHistory, index: initialHistory.length - 1, title: initial.url ? initial.title || 'Sample page' : '', atHome: false, muted: false}]
	let activeTabId = 'tab-1'
	let visible = false
	let signedIn = initial.signedIn
	let adBlock = initial.adBlock

	const activeTab = (): MockTabEntry => tabs.find(tab => tab.id === activeTabId) ?? tabs[0]
	const state = (): ExploreViewState => {
		const tab = activeTab()
		if (tab.atHome) return {url: '', title: '', canGoBack: false, canGoForward: false, loading: false, signedIn, error: null, adBlock, adBlockCount: initial.adBlockCount}
		const url = tab.history[tab.index] ?? ''
		return {url, title: url ? tab.title || 'Sample page' : '', canGoBack: tab.index > 0, canGoForward: tab.index >= 0 && tab.index < tab.history.length - 1, loading: initial.loading, signedIn, error: initial.error, adBlock, adBlockCount: initial.adBlockCount}
	}
	const tabsSnapshot = (): ExploreTabsState => ({tabs: tabs.map(tab => ({id: tab.id, title: tab.title, url: tab.history[tab.index] ?? '', atHome: tab.atHome, muted: tab.muted})), activeTabId})
	const publish = (): void => {
		const viewState = state()
		const tabState = tabsSnapshot()
		for (const listener of tabsListeners) listener(tabState)
		for (const listener of listeners) listener(viewState)
	}
	const visit = (tab: MockTabEntry, url: string): void => {
		tab.history = [...tab.history.slice(0, tab.index + 1), url]
		tab.index = tab.history.length - 1
		tab.title = titleForMockUrl(url, initial.title)
		tab.atHome = false
	}
	const canLoad = (url: string): boolean => youtubeSite.explore !== undefined && isExploreAddress(url, exploreAddressScope(youtubeSite.explore))

	const done = Promise.resolve({ok: true as const, data: undefined})

	const setAdBlock = (enabled: boolean): void => {
		adBlock = enabled ? (initial.adBlock === 'unavailable' ? 'unavailable' : 'on') : 'off'
		publish()
	}

	const api: AppApi['explore'] = {
		navigate: command => {
			const tab = activeTab()
			if (!visible && !(tab.atHome && command.kind === 'address')) return done
			switch (command.kind) {
				case 'home':
					visit(tab, HOME_URL)
					break
				case 'back':
					tab.atHome = false
					tab.index = Math.max(0, tab.index - 1)
					break
				case 'forward':
					tab.atHome = false
					tab.index = Math.min(tab.history.length - 1, tab.index + 1)
					break
				case 'reload':
					tab.atHome = false
					break
				case 'address':
					if (!canLoad(command.url)) return Promise.resolve(fail({code: 'validation', message: 'Explore does not load that address'}))
					visit(tab, command.url)
					break
			}
			publish()
			return done
		},
		tabCommand: command => {
			switch (command.kind) {
				case 'open': {
					if (command.url !== undefined && !canLoad(command.url)) return Promise.resolve(fail({code: 'validation', message: 'Explore does not load that address'}))
					const next: MockTabEntry = {id: `tab-${++tabSeq}`, history: command.url ? [command.url] : [], index: command.url ? 0 : -1, title: command.url ? titleForMockUrl(command.url, initial.title) : '', atHome: command.url === undefined, muted: false}
					tabs = [...tabs, next]
					activeTabId = next.id
					break
				}
				case 'select': {
					if (tabs.some(tab => tab.id === command.tabId)) activeTabId = command.tabId
					break
				}
				case 'close': {
					const idx = tabs.findIndex(tab => tab.id === command.tabId)
					if (idx >= 0 && tabs.length > 1) {
						const remaining = tabs.filter(tab => tab.id !== command.tabId)
						tabs = remaining
						if (activeTabId === command.tabId) activeTabId = remaining[Math.min(idx, remaining.length - 1)].id
					}
					break
				}
				case 'home': {
					activeTab().atHome = true
					break
				}
			}
			publish()
			return Promise.resolve({ok: true as const, data: tabsSnapshot()})
		},
		setBounds: rect => {
			calls.setBounds.push(rect)
			return done
		},
		setVisible: next => {
			calls.setVisible.push(next)
			visible = next
			const tab = activeTab()
			if (next && !tab.atHome && tab.history.length === 0) {
				visit(tab, HOME_URL)
				publish()
			}
			return done
		},
		setMuted: muted => {
			calls.setMuted.push(muted)
			activeTab().muted = muted
			publish()
			return done
		},
		setActive: active => {
			calls.setActive.push(active)
			return done
		},
		signOut: () => {
			signedIn = false
			publish()
			return done
		},
		getState: () => Promise.resolve({ok: true, data: state()}),
		getTabs: () => Promise.resolve({ok: true, data: tabsSnapshot()}),
		capture: () => {
			calls.capture += 1
			return Promise.resolve({ok: true, data: null})
		},
		onStateChanged: listener => {
			listeners.add(listener)
			return () => {
				listeners.delete(listener)
			}
		},
		onTabsChanged: listener => {
			tabsListeners.add(listener)
			return () => {
				tabsListeners.delete(listener)
			}
		},
		onPointerInView: () => () => undefined,
		onLinkAction: listener => {
			linkActionListeners.add(listener)
			return () => {
				linkActionListeners.delete(listener)
			}
		}
	}
	return {api, setAdBlock}
}
