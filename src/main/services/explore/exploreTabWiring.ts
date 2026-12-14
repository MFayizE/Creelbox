import type {InputEvent, WebContents, WebContentsView} from 'electron'
import log from 'electron-log/main.js'
import {exploreZoomOf} from '@shared/exploreZoom.js'
import type {ExploreViewError} from '@shared/schemas.js'
import type {CommonSettings} from '@shared/types.js'
import {decideNavigation} from './exploreNavigationPolicy.js'
import {displayUrl, hostOf} from './exploreViewState.js'
import {answerProxyLogins, dropBlankEntryBehind, pageLoadFailure} from './exploreWebContents.js'
import type {ExploreHostTab} from './exploreTabHost.js'

const logger = log.scope('explore-view')
const ACTIVATING_INPUT: ReadonlySet<InputEvent['type']> = new Set<InputEvent['type']>(['mouseDown', 'mouseUp', 'keyDown', 'rawKeyDown', 'gestureTap', 'touchEnd'])

export interface NavigationEvent {
	url: string
	isMainFrame: boolean
	preventDefault(): void
}

export interface TabWiringCallbacks {
	isCurrentTabView: (tab: ExploreHostTab, view: WebContentsView) => boolean
	isActiveTab: (tab: ExploreHostTab) => boolean
	isOnSite: (url: string) => boolean
	getSettings: () => CommonSettings
	onPointerEntered: () => void
	onPointerLeft: () => void
	onPointerActiveCheck: () => boolean
	onUserActivation: () => void
	onLinkMenu: (linkURL: string) => void
	onWindowOpen: (tab: ExploreHostTab, url: string) => void
	onPageError: (tab: ExploreHostTab, error: ExploreViewError) => void
	onRecordLastPage: (tab: ExploreHostTab, url: string) => void
	onResetBlockedCount: () => void
	onRefreshSignedIn: (verify?: boolean) => void
	onEmitTabs: () => void
	onEmitStateIfActive: (tab: ExploreHostTab) => void
	onTabClosingBeforeUnloadRejected: (tab: ExploreHostTab) => void
	onContentsDestroyed: (tab: ExploreHostTab, view: WebContentsView) => void
}

const SUBFRAME_SAFE_PROTOCOLS = new Set(['http:', 'https:', 'about:', 'javascript:', 'blob:', 'data:'])

function isAllowedSubframeUrl(raw: string): boolean {
	try {
		return SUBFRAME_SAFE_PROTOCOLS.has(new URL(raw).protocol)
	} catch {
		return false
	}
}

function guardNavigation(tab: ExploreHostTab, details: NavigationEvent, via: 'navigation' | 'redirect'): void {
	if (tab.proxyRefused) {
		details.preventDefault()
		return
	}
	if (!details.isMainFrame) {
		if (isAllowedSubframeUrl(details.url)) return
		details.preventDefault()
		logger.info('explore view blocked a subframe navigation', {via})
		return
	}
	const decision = decideNavigation(details.url)
	if (decision.kind === 'allow') return
	details.preventDefault()
	logger.info('explore view blocked a navigation', {host: decision.host || '(none)', via})
}

function syncTabUrlAndTitle(tab: ExploreHostTab, wc: WebContents): void {
	tab.url = displayUrl(wc.getURL())
	tab.title = wc.getTitle()
}

export function wireTabViewEvents(tab: ExploreHostTab, view: WebContentsView, cb: TabWiringCallbacks): void {
	const wc = view.webContents
	const isCurrent = (): boolean => cb.isCurrentTabView(tab, view)
	wc.setWindowOpenHandler(details => {
		if (isCurrent()) cb.onWindowOpen(tab, details.url)
		return {action: 'deny'}
	})
	wc.on('before-mouse-event', (_event, mouse) => {
		if (!isCurrent() || !cb.isActiveTab(tab)) return
		if (mouse.type === 'mouseLeave') {
			cb.onPointerLeft()
			return
		}
		if (cb.onPointerActiveCheck() && mouse.type !== 'mouseEnter') return
		cb.onPointerEntered()
	})
	wc.on('input-event', (_event, input) => {
		if (isCurrent() && ACTIVATING_INPUT.has(input.type)) cb.onUserActivation()
	})
	wc.on('context-menu', (_event, params) => {
		if (isCurrent() && !tab.proxyRefused) cb.onLinkMenu(params.linkURL)
	})
	wc.on('will-frame-navigate', details => guardNavigation(tab, details, 'navigation'))
	wc.on('will-navigate', details => guardNavigation(tab, details, 'navigation'))
	wc.on('will-redirect', details => guardNavigation(tab, details, 'redirect'))
	answerProxyLogins(wc, () => cb.getSettings().proxyUrl)
	wc.on('did-fail-load', (_event, code, description, _url, isMainFrame) => {
		if (!isCurrent()) return
		const failure = pageLoadFailure(code, description, isMainFrame)
		if (failure === null) return
		logger.warn('explore view page failed to load', {code, failure})
		cb.onPageError(tab, failure)
	})
	wc.on('render-process-gone', (_event, details) => {
		if (!isCurrent()) return
		logger.warn('explore view renderer gone', {reason: details.reason})
		cb.onPageError(tab, 'load')
	})
	wc.on('media-started-playing', () => {
		if (isCurrent()) tab.mediaPlaying = true
	})
	wc.on('media-paused', () => {
		if (isCurrent()) tab.mediaPlaying = false
	})
	wc.on('did-navigate', (_event, url) => {
		if (!isCurrent()) return
		tab.mediaPlaying = false
		cb.onResetBlockedCount()
		dropBlankEntryBehind(wc)
		wc.setZoomFactor(exploreZoomOf(cb.getSettings()))
		syncTabUrlAndTitle(tab, wc)
		cb.onRecordLastPage(tab, url)
		if (!tab.proxyRefused) tab.error = null
		cb.onRefreshSignedIn(cb.isOnSite(url))
		cb.onEmitTabs()
		cb.onEmitStateIfActive(tab)
	})
	wc.on('did-navigate-in-page', (_event, url, isMainFrame) => {
		if (!isMainFrame || !isCurrent()) return
		syncTabUrlAndTitle(tab, wc)
		cb.onRecordLastPage(tab, url)
		cb.onRefreshSignedIn()
		cb.onEmitTabs()
		cb.onEmitStateIfActive(tab)
	})
	wc.on('did-start-loading', () => {
		if (isCurrent()) cb.onEmitStateIfActive(tab)
	})
	wc.on('did-stop-loading', () => {
		if (!isCurrent()) return
		syncTabUrlAndTitle(tab, wc)
		cb.onEmitTabs()
		cb.onEmitStateIfActive(tab)
	})
	wc.on('page-title-updated', () => {
		if (!isCurrent()) return
		tab.title = wc.getTitle()
		cb.onEmitTabs()
		cb.onEmitStateIfActive(tab)
	})
	wc.on('will-prevent-unload', () => {
		if (!tab.closing || tab.view !== view) return
		tab.closing = false
		tab.snapshot = null
		cb.onTabClosingBeforeUnloadRejected(tab)
	})
	wc.on('destroyed', () => cb.onContentsDestroyed(tab, view))
}

export function logBlockedPopup(url: string): void {
	logger.info('explore view blocked a popup without user input', {host: hostOf(url)})
}
