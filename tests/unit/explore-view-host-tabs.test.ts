// @vitest-environment node
import {beforeEach, describe, expect, it} from 'vite-plus/test'
import {EXPLORE_DARK_VIEW_BG, EXPLORE_LIGHT_VIEW_BG} from '@main/services/explore/exploreTabHost.js'
import {views} from '../shared/exploreViewFakes.js'
import {lastState, makeHarness} from '../shared/exploreViewHostHarness.js'

vi.mock('electron', async () => ({WebContentsView: (await import('../shared/exploreViewFakes.js')).FakeView}))

import {vi} from 'vite-plus/test'

function flush(): Promise<void> {
	return new Promise(resolve => setTimeout(resolve, 0))
}

beforeEach(() => {
	views.length = 0
})

describe('ExploreViewHost multi-tab lifecycle', () => {
	it('creates one WebContentsView per tab and attaches only the active non-home tab', async () => {
		const h = makeHarness()
		h.host.setActive(true)
		await h.host.setVisible(true)
		await flush()
		const view1 = views[0]
		expect(views).toHaveLength(1)
		expect(h.window.contentView.addChildView).toHaveBeenCalledTimes(1)
		expect(view1.webContents.setAudioMuted).toHaveBeenLastCalledWith(false)

		const stateAfterOpen = await h.host.tabCommand({kind: 'open', url: 'https://www.youtube.com/watch?v=second'})
		await flush()
		expect(stateAfterOpen.tabs).toHaveLength(2)
		expect(stateAfterOpen.activeTabId).toBe('tab-2')
		expect(views).toHaveLength(2)
		const view2 = views[1]
		expect(view1.webContents.setAudioMuted).toHaveBeenLastCalledWith(true)
		expect(view2.webContents.setAudioMuted).toHaveBeenLastCalledWith(false)
		expect(h.window.contentView.removeChildView).toHaveBeenCalledWith(view1)
		expect(h.window.contentView.addChildView).toHaveBeenLastCalledWith(view2)
	})

	it('destroys a closed tab WebContentsView immediately, stops audio, and never lets stale events bleed into neighbors', async () => {
		const h = makeHarness()
		h.host.setActive(true)
		await h.host.setVisible(true)
		await flush()
		const view1 = views[0]
		view1.webContents.url = 'https://www.youtube.com/watch?v=music'
		view1.webContents.title = 'Music Track'
		view1.webContents.emit('did-navigate', {}, view1.webContents.url, 200, 'OK')

		await h.host.tabCommand({kind: 'open', url: 'https://www.youtube.com/watch?v=other'})
		await flush()
		const view2 = views[1]
		view2.webContents.url = 'https://www.youtube.com/watch?v=other'
		view2.webContents.title = 'Other Video'
		view2.webContents.emit('did-navigate', {}, view2.webContents.url, 200, 'OK')

		await h.host.tabCommand({kind: 'select', tabId: 'tab-1'})
		expect(h.host.getTabs().activeTabId).toBe('tab-1')

		const afterClose = await h.host.tabCommand({kind: 'close', tabId: 'tab-1'})
		expect(afterClose.tabs.map(tab => tab.id)).toEqual(['tab-2'])
		expect(afterClose.activeTabId).toBe('tab-2')
		expect(view1.webContents.setAudioMuted).toHaveBeenLastCalledWith(true)
		expect(view1.webContents.stop).toHaveBeenCalled()
		expect(view1.webContents.close).toHaveBeenCalled()

		// Even if late IPC/event signals fire from view1 before teardown finishes, neighbor tab-2 must not change.
		view1.webContents.emit('page-title-updated', {}, 'GHOST TITLE')
		view1.webContents.emit('did-navigate', {}, 'https://www.youtube.com/watch?v=ghost', 200, 'OK')
		expect(h.host.getTabs().tabs[0]?.title).toBe('Other Video')
		expect(lastState(h.emit).title).toBe('Other Video')
	})

	it('mutes the active tab when returning to Speed Dial home and detaches its view without losing background tabs', async () => {
		const h = makeHarness()
		h.host.setActive(true)
		await h.host.setVisible(true)
		await flush()
		const view1 = views[0]

		await h.host.tabCommand({kind: 'home'})
		expect(h.host.getTabs().tabs[0]?.atHome).toBe(true)
		expect(view1.webContents.setAudioMuted).toHaveBeenLastCalledWith(true)
		expect(h.window.contentView.removeChildView).toHaveBeenCalledWith(view1)
	})

	it('boots and navigates a new tab from Speed Dial after ExploreViewport unmounts and the previous tab is closed', async () => {
		const h = makeHarness()
		h.host.setActive(true)
		await h.host.setVisible(true)
		await flush()
		expect(views).toHaveLength(1)

		await h.host.tabCommand({kind: 'open'})
		// Unmounting ExploreViewport for ExploreHome hides the native view surface.
		await h.host.setVisible(false)
		await h.host.tabCommand({kind: 'close', tabId: 'tab-1'})
		expect(h.host.getTabs().tabs).toHaveLength(1)
		expect(h.host.getTabs().tabs[0]?.atHome).toBe(true)

		await h.host.navigate({kind: 'address', url: 'https://vimeo.com/'})
		await flush()
		expect(h.host.getTabs().tabs[0]?.atHome).toBe(false)
		expect(views).toHaveLength(2)
		const view2 = views[1]
		expect(view2.webContents.loadURL).toHaveBeenCalledWith('https://vimeo.com/')

		// ExploreViewport remounts when atHome flips false and shows the booted view.
		await h.host.setVisible(true)
		expect(views).toHaveLength(2)
		expect(view2.setVisible).toHaveBeenLastCalledWith(true)
	})

	it('re-attaches and navigates an existing tab leaving Speed Dial even before ExploreViewport remounts', async () => {
		const h = makeHarness()
		h.host.setActive(true)
		await h.host.setVisible(true)
		await flush()
		const view1 = views[0]

		await h.host.tabCommand({kind: 'home'})
		await h.host.setVisible(false)
		await h.host.navigate({kind: 'address', url: 'https://www.twitch.tv/'})
		await flush()

		expect(h.host.getTabs().tabs[0]?.atHome).toBe(false)
		expect(views).toHaveLength(1)
		expect(view1.webContents.loadURL).toHaveBeenCalledWith('https://www.twitch.tv/')

		await h.host.setVisible(true)
		expect(view1.setVisible).toHaveBeenLastCalledWith(true)
	})
})

describe('ExploreViewHost theme synchronization', () => {
	it('updates WebContentsView background color and reloads active view when uiTheme changes', async () => {
		const h = makeHarness({settings: {uiTheme: 'dark'}})
		h.host.setActive(true)
		await h.host.setVisible(true)
		await flush()
		const view1 = views[0]
		expect(view1.setBackgroundColor).toHaveBeenLastCalledWith(EXPLORE_DARK_VIEW_BG)

		await h.host.tabCommand({kind: 'open', url: 'https://www.youtube.com/watch?v=bg'})
		await flush()
		const view2 = views[1]
		view2.webContents.reload.mockClear()
		view1.webContents.reload.mockClear()

		h.setSettings({uiTheme: 'light'})
		h.host.applyThemeSetting()
		await flush()

		expect(view2.setBackgroundColor).toHaveBeenLastCalledWith(EXPLORE_LIGHT_VIEW_BG)
		expect(view1.setBackgroundColor).toHaveBeenLastCalledWith(EXPLORE_LIGHT_VIEW_BG)
		expect(view2.webContents.reload).toHaveBeenCalledTimes(1)
		expect(view1.webContents.reload).not.toHaveBeenCalled()

		// Switching back to inactive tab-1 reloads it lazily with the updated theme.
		await h.host.tabCommand({kind: 'select', tabId: 'tab-1'})
		await flush()
		expect(view1.webContents.reload).toHaveBeenCalledTimes(1)
	})

	it('reacts to OS theme updates when uiTheme is system and unsubscribes on window close', async () => {
		const h = makeHarness({settings: {uiTheme: 'system'}, systemDark: true})
		expect(h.themeListenerCount()).toBe(1)
		h.host.setActive(true)
		await h.host.setVisible(true)
		await flush()
		const view = views[0]
		view.webContents.reload.mockClear()

		h.setSystemDark(false)
		await flush()
		expect(view.setBackgroundColor).toHaveBeenLastCalledWith(EXPLORE_LIGHT_VIEW_BG)
		expect(view.webContents.reload).toHaveBeenCalledTimes(1)

		h.closeWindow()
		expect(h.themeListenerCount()).toBe(0)
	})
})
