import {useState, useEffect, useRef, type ReactNode, type RefObject} from 'react'
import {useShallow} from 'zustand/react/shallow'
import type {ExploreNavigateCommand, ExploreViewState} from '@shared/types.js'
import {isExploreAdBlockOn} from '@shared/exploreAdBlock.js'
import {exploreZoomOf} from '@shared/exploreZoom.js'
import {isExploreGrabbable} from '@shared/exploreGrab.js'
import {videoListKind} from '@shared/urlIntent.js'
import {exploreSearchEngineOf} from '@shared/sites/exploreSearch.js'
import {replaceHash} from '@renderer/lib/navigation.js'
import {selectCompactChrome} from '../../store/uiSlice.js'
import {useAppStore} from '../../store/useAppStore.js'
import {Card} from '../ui/card.js'
import {ExploreAddressHint, ExploreAddressHintLive} from './ExploreAddressHint.js'
import {openExploreInteractive, useExploreLinkActions} from './exploreLinkActions.js'
import {ExploreLinkCallout} from './ExploreLinkCallout.js'
import {ExploreModeNudge, type NudgeMode} from './ExploreModeNudge.js'
import {submitExploreAddress} from './exploreAddress.js'
import {ExploreNotice} from './ExploreNotice.js'
import {useProfileDisplayName} from '@renderer/lib/profileName.js'
import {buildDownloadProfileActionModel} from '../wizard/downloadProfileActions.js'
import {ExploreToolbar, type ExploreProfileMenuActions} from './ExploreToolbar.js'
import {ExploreViewport} from './ExploreViewport.js'
import {ExploreHome} from './ExploreHome.js'
import {ExploreSniffer} from './ExploreSniffer.js'
import {ExploreTabStrip} from './ExploreTabStrip.js'
import {newExploreTab, tabAfterClose, type ExplorePageTab} from './exploreTabs.js'

const NO_PAGE: ExploreViewState = {url: '', title: '', canGoBack: false, canGoForward: false, loading: false, signedIn: false, error: null, adBlock: 'off', adBlockCount: 0}

const NO_PAGE_AD_BLOCK_ON: ExploreViewState = {...NO_PAGE, adBlock: 'starting', adBlockCount: 0}

// Edit, New and Manage in the profile menu belong to the home (its editor and
// tabs). In compact layout the home's icon-only tab list rides in the toolbar.
type ExploreTabProps = Omit<ExploreProfileMenuActions, 'onPickProfile'>

export function ExploreTab(props: ExploreTabProps): ReactNode {
	const noticeSeen = useAppStore(state => state.settings?.common?.exploreNoticeSeen === true)
	const acknowledgeExploreNotice = useAppStore(state => state.acknowledgeExploreNotice)
	const profilesPrefs = useAppStore(state => state.settings?.profiles)
	if (!noticeSeen) {
		const {ActiveIcon} = buildDownloadProfileActionModel(profilesPrefs)
		return <ExploreNotice ProfileIcon={ActiveIcon} onContinue={() => void acknowledgeExploreNotice()} />
	}
	return <ExploreBrowser {...props} />
}

function navigate(command: ExploreNavigateCommand): void {
	void window.appApi.explore.navigate(command)
}

function ExploreBrowser({onEditProfile, onNewProfile, onManageProfiles}: ExploreTabProps): ReactNode {
	const view = useAppStore(s => s.exploreView)
	const adBlockOn = useAppStore(s => isExploreAdBlockOn(s.settings?.common ?? {}))
	const searchEngine = useAppStore(s => exploreSearchEngineOf(s.settings?.common ?? {}))
	// Until main reports the view, the shield follows the setting (on unless turned off).
	const state = view ?? (adBlockOn ? NO_PAGE_AD_BLOCK_ON : NO_PAGE)
	const pointerEntries = useAppStore(s => s.explorePointerEntries)
	const profilesPrefs = useAppStore(s => s.settings?.profiles)
	const setActiveDownloadProfile = useAppStore(s => s.setActiveDownloadProfile)
	const setExploreAdBlock = useAppStore(s => s.setExploreAdBlock)
	const autoDownload = useAppStore(s => s.settings?.common.clipboardAutoDownload ?? false)
	const setClipboardAutoDownload = useAppStore(s => s.setClipboardAutoDownload)
	const focusMode = useAppStore(s => s.exploreFocusMode)
	const setExploreFocusMode = useAppStore(s => s.setExploreFocusMode)
	// The page's own mute lives for the session, like a browser tab's.
	const [muted, setMuted] = useState(false)
	// The pages Explore has open. The browser holds one live view, so the page
	// you are on is the live one and the rest are remembered by address: coming
	// back to a tab loads it again.
	// Explore opens where it left off, so the first page is a page. A tab opened
	// afterwards starts on the shelf, as a browser's new tab does.
	const [tabs, setTabs] = useState<ExplorePageTab[]>(() => [{...newExploreTab(), atHome: false}])
	const [activeTabId, setActiveTabId] = useState(() => tabs[0]?.id ?? '')
	const activeTab = tabs.find(tab => tab.id === activeTabId) ?? tabs[0]
	const atHome = activeTab?.atHome ?? true
	const setAtHome = (next: boolean): void => {
		setTabs(current => current.map(tab => (tab.id === activeTabId ? {...tab, atHome: next} : tab)))
	}

	// The page you are on is the live one, so the strip reads its name from the
	// view rather than from a copy kept in step with it. A tab only remembers
	// where it was once you leave it.
	const strip = tabs.map(tab => (tab.id === activeTabId ? {...tab, title: atHome ? '' : state.title, url: atHome ? '' : state.url} : tab))
	const remembered = (current: ExplorePageTab[]): ExplorePageTab[] => current.map(tab => (tab.id === activeTabId ? {...tab, title: state.title, url: state.url} : tab))

	function openTab(): void {
		const tab = newExploreTab()
		setTabs(current => [...remembered(current), tab])
		setActiveTabId(tab.id)
		clearExploreSniff()
	}

	function selectTab(id: string): void {
		if (id === activeTabId) return
		const target = tabs.find(tab => tab.id === id)
		setTabs(remembered)
		setActiveTabId(id)
		clearExploreSniff()
		// A remembered page comes back by loading it again; a tab left on the
		// shelf stays on the shelf.
		if (target && !target.atHome && target.url !== '') void navigate({kind: 'address', url: target.url})
	}

	function closeTab(id: string): void {
		const next = tabAfterClose(tabs, id, activeTabId)
		if (next.activeId === activeTabId) {
			setTabs(next.tabs)
			return
		}
		const target = next.tabs.find(tab => tab.id === next.activeId)
		setTabs(next.tabs)
		setActiveTabId(next.activeId)
		clearExploreSniff()
		if (target && !target.atHome && target.url !== '') void navigate({kind: 'address', url: target.url})
	}
	const sniff = useAppStore(s => s.exploreSniff)
	const snifferOpen = useAppStore(s => s.exploreSniffOpen)
	const setExploreSniffOpen = useAppStore(s => s.setExploreSniffOpen)
	const sniffExplorePage = useAppStore(s => s.sniffExplorePage)
	const toggleExploreSniffItem = useAppStore(s => s.toggleExploreSniffItem)
	const clearExploreSniff = useAppStore(s => s.clearExploreSniff)
	const quickDownload = useAppStore(s => s.quickDownload)

	// The list belongs to the page it was read from: another address drops it.
	useEffect(() => {
		if (sniff.url !== '' && sniff.url !== state.url) clearExploreSniff()
	}, [clearExploreSniff, sniff.url, state.url])

	// Escape leaves cinema focus, the way it leaves anything else that took the
	// screen. Bound while focus is on, so it never swallows Escape otherwise.
	useEffect(() => {
		if (!focusMode) return
		const onKey = (event: KeyboardEvent): void => {
			if (event.key === 'Escape') setExploreFocusMode(false)
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [focusMode, setExploreFocusMode])
	const zoom = useAppStore(s => exploreZoomOf(s.settings?.common ?? {}))
	const setExploreZoom = useAppStore(s => s.setExploreZoom)
	const compact = useAppStore(selectCompactChrome)
	const setExploreCompactChrome = useAppStore(s => s.setExploreCompactChrome)
	const {addressHint, setAddressHint} = useAppStore(useShallow(s => ({addressHint: s.exploreAddressHint, setAddressHint: s.setExploreAddressHint})))
	const profiles = buildDownloadProfileActionModel(profilesPrefs)
	const profileName = useProfileDisplayName()
	const autoDownloadProfileName = profileName(profiles.activeProfile)
	const mountedRef = useExploreTabActive()
	const nudgeMode = useExploreModeNudge()
	useExploreLinkActions()
	const {setCookiesMode, dismissExploreModeNudge} = useAppStore(useShallow(s => ({setCookiesMode: s.setCookiesMode, dismissExploreModeNudge: s.dismissExploreModeNudge})))
	// The cookies warning comes first; the callout waits until it is gone.
	const linkCalloutPending = useAppStore(s => s.settings?.common !== undefined && s.settings.common.exploreLinkCalloutDismissed !== true)
	const dismissExploreLinkCallout = useAppStore(s => s.dismissExploreLinkCallout)

	// A Download prepares in the background as a row in Downloads; the page
	// title names the row until the probe knows the video's own.
	function grab(): void {
		void useAppStore.getState().quickDownload({url: state.url, entry: 'explore', title: state.title})
	}

	// This video: the page's video alone, with no question.
	function grabVideo(): void {
		void useAppStore.getState().quickDownload({url: state.url, entry: 'explore', title: state.title, playlistMode: 'video'})
	}

	// A result that lands after the tab was left is dropped: the hint must not come back.
	async function submitAddress(text: string): Promise<boolean> {
		const outcome = await submitExploreAddress(text, searchEngine)
		if (!mountedRef.current) return false
		if (outcome.kind !== 'failed') setAddressHint(outcome.kind === 'hint' ? outcome.hint : null)
		return outcome.kind === 'navigated'
	}

	return (
		<Card variant="glass" size="sm" className="@container min-h-0 flex-1 px-3" data-testid="explore-tab">
			{nudgeMode ? <ExploreModeNudge mode={nudgeMode} onUseExplore={() => void setCookiesMode('explore')} onDismiss={() => void dismissExploreModeNudge(nudgeMode)} /> : null}
			{!nudgeMode && linkCalloutPending ? <ExploreLinkCallout onDismiss={() => void dismissExploreLinkCallout()} /> : null}
			<ExploreTabStrip tabs={strip} activeId={activeTabId} onSelect={selectTab} onClose={closeTab} onOpen={openTab} />
			<ExploreToolbar
				state={state}
				pointerEntries={pointerEntries}
				grabbable={isExploreGrabbable(state.url)}
				listKind={videoListKind(state.url)}
				profiles={profiles}
				profileMenu={{onPickProfile: ref => void setActiveDownloadProfile(ref), onEditProfile, onNewProfile, onManageProfiles}}
				onNavigate={command => {
					// Home is a page of ours, not an address: it takes the viewport's
					// place. Anything else leaves it and goes to the web.
					if (command.kind === 'home') {
						setAtHome(true)
						return
					}
					setAtHome(false)
					void navigate(command)
				}}
				searchEngine={searchEngine}
				onSubmitAddress={submitAddress}
				onAddressEdit={() => setAddressHint(null)}
				onDownload={grab}
				onDownloadVideo={grabVideo}
				onInteractive={() => openExploreInteractive(state.url)}
				onToggleAdBlock={enabled => void setExploreAdBlock(enabled)}
				sniffCount={sniff.url === state.url && sniff.status === 'ready' ? sniff.items.length : null}
				onSniff={() => {
					if (sniff.url === state.url && sniff.status === 'ready') setExploreSniffOpen(!snifferOpen)
					else void sniffExplorePage(state.url)
				}}
				muted={muted}
				onToggleMuted={next => {
					setMuted(next)
					void window.appApi.explore.setMuted(next)
				}}
				focusMode={focusMode}
				onToggleFocusMode={setExploreFocusMode}
				autoDownload={autoDownload}
				autoDownloadProfileName={autoDownloadProfileName}
				onToggleAutoDownload={enabled => void setClipboardAutoDownload(enabled)}
				zoom={zoom}
				onZoomChange={setExploreZoom}
				compact={compact}
				onToggleCompact={next => void setExploreCompactChrome(next)}
			/>
			{addressHint ? <ExploreAddressHint hint={addressHint} onDismiss={() => setAddressHint(null)} /> : null}
			<ExploreAddressHintLive hint={addressHint} />
			{/* Home takes the viewport's place rather than covering it: unmounting
			    the viewport is what hides the native view, so the page underneath is
			    never left running behind a page of ours. */}
			<div className="flex min-h-0 flex-1" data-testid="explore-stage">
				{atHome ? (
					<ExploreHome
						onOpen={entry => {
							setAtHome(false)
							void navigate({kind: 'address', url: entry.url})
						}}
					/>
				) : (
					<ExploreViewport error={state.error} onRetry={() => navigate({kind: 'reload'})} onOpenSettings={() => replaceHash('settings')} />
				)}
				{snifferOpen ? (
					<ExploreSniffer
						sniff={sniff}
						profileName={autoDownloadProfileName}
						onClose={() => setExploreSniffOpen(false)}
						onToggle={toggleExploreSniffItem}
						onDownloadOne={item => void quickDownload({url: item.url, entry: 'explore'})}
						onDownloadSelected={() => {
							const chosen = sniff.items.filter(item => sniff.selected.includes(item.id))
							for (const item of chosen) void quickDownload({url: item.url, entry: 'explore'})
							setExploreSniffOpen(false)
						}}
					/>
				) : null}
			</div>
		</Card>
	)
}

// The page plays sound only while the Explore tab is the active tab (P2-R32).
// This component is mounted exactly then: leaving the tab, or the wizard
// replacing the home, unmounts it. A dialog over the page only hides the view.
// Leaving also drops the address bar's off-site hint (P2-R45); an edit in
// progress lives in the bar itself and goes with it. While mounted, the app
// chrome may go compact (`selectCompactChrome`).
// Answers whether the tab is still mounted, for results that land late.
function useExploreTabActive(): RefObject<boolean> {
	const mountedRef = useRef(false)
	useEffect(() => {
		mountedRef.current = true
		void window.appApi.explore.setActive(true)
		useAppStore.getState().setExploreBrowsing(true)
		return () => {
			mountedRef.current = false
			void window.appApi.explore.setActive(false)
			useAppStore.getState().setExploreBrowsing(false)
			useAppStore.getState().setExploreAddressHint(null)
		}
	}, [])
	return mountedRef
}

// D6: the first Explore open is marked once (`exploreModeAutoSwitched`), and
// only an `off` found then is switched to `explore`. `file`/`browser`, and any
// `off` chosen after that first open, get a dismissible nudge instead.
function useExploreModeNudge(): NudgeMode | null {
	const {common, markExploreFirstOpen} = useAppStore(useShallow(s => ({common: s.settings?.common, markExploreFirstOpen: s.markExploreFirstOpen})))
	const mode = common?.cookiesMode ?? 'off'
	const firstOpen = common !== undefined && common.exploreModeAutoSwitched !== true
	const pendingAutoSwitch = firstOpen && mode === 'off'
	// A failed write rolls the settings back; retrying on every render would loop.
	const attemptedRef = useRef(false)

	useEffect(() => {
		if (!firstOpen || attemptedRef.current) return
		attemptedRef.current = true
		void markExploreFirstOpen()
	}, [firstOpen, markExploreFirstOpen])

	if (!common || mode === 'explore' || pendingAutoSwitch) return null
	if (common.exploreModeNudgeDismissedFor === mode) return null
	return mode
}
