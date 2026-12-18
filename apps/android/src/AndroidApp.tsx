import {useCallback, useEffect, useMemo, useRef, useState, type ReactNode} from 'react'
import {Compass, Download, FolderOpen, Inbox, Link2, Moon, Play, RotateCcw, Search, Settings, Sun, Users} from 'lucide-react'
import {QUEUE_STATUS} from '@shared/schemas.js'
import type {ExploreTabsState, ExploreViewState, QueueItem} from '@shared/types.js'
import {BottomSheet} from './ui/BottomSheet.js'
import {DownloadsScreen} from './ui/DownloadsScreen.js'
import {ExploreScreen} from './ui/ExploreScreen.js'
import {ProfilesScreen} from './ui/ProfilesScreen.js'
import {ProfileIcon, PullScreen, type AndroidProfileSummary} from './ui/PullScreen.js'
import {SettingsScreen} from './ui/SettingsScreen.js'
import {triggerLightHaptic} from './bridge/capacitorRuntime.js'

type AndroidTab = 'pull' | 'explore' | 'downloads' | 'profiles'
type ThemeMode = 'system' | 'light' | 'dark'

const THEME_STORAGE_KEY = 'creelbox:android:theme:v1'
const WIFI_ONLY_STORAGE_KEY = 'creelbox:android:wifi-only:v1'
const ACTIVE_PROFILE_KEY = 'creelbox:android:active-profile:v1'
const PINNED_PROFILES_KEY = 'creelbox:android:pinned-profiles:v1'

const ANDROID_PROFILES: readonly AndroidProfileSummary[] = [
	{id: '1080p', name: 'Full HD 1080p', codec: 'MP4 · H.264', tier: '1080', icon: 'film'},
	{id: 'best', name: 'Best available', codec: 'AV1 · VP9', tier: 'best', icon: 'film'},
	{id: '4k', name: '4K UHD 2160p', codec: 'AV1 · VP9', tier: '2160', icon: 'film'},
	{id: '720p', name: 'Balanced 720p', codec: 'MP4 · H.264', tier: '720', icon: 'sliders'},
	{id: '480p', name: 'Data saver 480p', codec: 'MP4 · H.264', tier: '480', icon: 'scissors'},
	{id: 'audio', name: 'Audio only', codec: 'M4A · Opus', tier: 'audio', icon: 'audio'}
]

function readStoredTheme(): ThemeMode {
	try {
		const raw = window.localStorage.getItem(THEME_STORAGE_KEY)
		if (raw === 'light' || raw === 'dark' || raw === 'system') return raw
	} catch {
		// ignore
	}
	return 'dark'
}

function applyThemeToDocument(mode: ThemeMode): 'light' | 'dark' {
	const resolved: 'light' | 'dark' = mode === 'system' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : mode
	document.documentElement.dataset.theme = resolved
	document.documentElement.classList.toggle('dark', resolved === 'dark')
	return resolved
}

function CreelboxMark({dark}: {dark: boolean}): ReactNode {
	return (
		<svg viewBox="0 0 112 72" width={30} height={20} fill="none" aria-hidden="true">
			<path d="M51 50C44 58 29 58 21 50C12 41 13 26 22 18C31 10 46 11 53 20C55 22 55 26 51 28L27 40" stroke={dark ? '#FFFFFF' : '#071B18'} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
			<path d="M61 22C68 14 83 14 91 22C100 31 99 46 90 54C81 62 66 61 59 52C57 50 57 46 61 44L85 32" stroke={dark ? '#FFFFFF' : '#071B18'} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
			<path d="M27 40L85 32" stroke="#A6FF00" strokeWidth="9.5" strokeLinecap="round" />
		</svg>
	)
}

function createUuid(): string {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID()
	}
	if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
		const bytes = new Uint8Array(16)
		crypto.getRandomValues(bytes)
		bytes[6] = (bytes[6] & 0x0f) | 0x40
		bytes[8] = (bytes[8] & 0x3f) | 0x80
		const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
		return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
	}
	return `cb-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

function buildQueueItemForUrl(url: string, profile: AndroidProfileSummary, outputDir: string, override?: {tier?: string; audioOnly?: boolean; subtitleLangs?: string[]}): QueueItem {
	const id = createUuid()
	const isAudio = override?.audioOnly ?? profile.tier === 'audio'
	const tier = override?.tier ?? profile.tier
	const normalizedTier = tier === 'best' || tier === '2160' || tier === '1440' || tier === '1080' || tier === '720' || tier === '480' || tier === '360' ? tier : '1080'
	const subLangs = override?.subtitleLangs ?? []
	const subtitles = subLangs.length > 0 ? {request: {kind: 'languages' as const, languages: subLangs, source: 'manual-and-auto' as const}, mode: 'sidecar' as const, format: 'vtt' as const} : undefined

	return {
		id,
		url,
		title: url.replace(/^https?:\/\/(www\.|m\.)?/, '').slice(0, 60),
		thumbnail: '',
		outputDir,
		formatLabel: isAudio ? 'Audio only' : `${profile.name} · ${profile.codec}`,
		status: QUEUE_STATUS.pending,
		lane: 'normal',
		progressPercent: 0,
		progressDetail: 'Queued…',
		lastStatus: null,
		error: null,
		addedAt: new Date().toISOString(),
		finishedAt: null,
		writeM3u: false,
		retryCount: 0,
		artifacts: [],
		job: {
			kind: 'ranged-format',
			extractor: 'generic',
			extractorKey: 'Generic',
			intent: isAudio ? {kind: 'audio-only', audio: {format: 'best'}} : {kind: 'video-audio', goal: 'best-picture', tier: normalizedTier, fileType: 'auto', audio: {native: {kind: 'default'}}},
			filenameTemplate: '%(title)s [%(id)s].%(ext)s',
			subtitles,
			sponsorBlock: {mode: 'off'},
			embed: {chapters: false, metadata: false, thumbnail: false, description: false, thumbnailSidecar: false}
		}
	}
}

export function AndroidApp(): ReactNode {
	const [tab, setTab] = useState<AndroidTab>('pull')
	const [themeMode, setThemeMode] = useState<ThemeMode>(readStoredTheme)
	const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(() => applyThemeToDocument(readStoredTheme()))
	const [settingsOpen, setSettingsOpen] = useState(false)
	const [searchOpen, setSearchOpen] = useState(false)
	const [urlText, setUrlText] = useState('')
	const [queueItems, setQueueItems] = useState<QueueItem[]>([])
	const [saveFolderLabel, setSaveFolderLabel] = useState('Downloads/Creelbox')
	const [cookiesFilePath, setCookiesFilePath] = useState<string | null>(null)
	const [ytDlpVersion, setYtDlpVersion] = useState('loading…')
	const [isOffline, setIsOffline] = useState(() => document.documentElement.dataset.networkOffline === 'true')
	const [wifiOnly, setWifiOnly] = useState<boolean>(() => {
		try {
			return window.localStorage.getItem(WIFI_ONLY_STORAGE_KEY) === 'true'
		} catch {
			return false
		}
	})
	const [activeProfileId, setActiveProfileId] = useState<string>(() => {
		try {
			return window.localStorage.getItem(ACTIVE_PROFILE_KEY) ?? '1080p'
		} catch {
			return '1080p'
		}
	})
	const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
		try {
			const raw = window.localStorage.getItem(PINNED_PROFILES_KEY)
			if (raw) {
				const parsed: unknown = JSON.parse(raw)
				if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string')
			}
		} catch {
			// ignore
		}
		return ['1080p', 'best', '720p', 'audio']
	})

	// Explore native state
	const [exploreState, setExploreState] = useState<ExploreViewState>({url: '', title: '', canGoBack: false, canGoForward: false, loading: false, signedIn: false, error: null, adBlock: 'on', adBlockCount: 0})
	const [exploreTabs, setExploreTabs] = useState<ExploreTabsState>({tabs: [{id: 'tab-1', title: 'New page', url: '', atHome: true, muted: false}], activeTabId: 'tab-1'})

	// Bottom sheets
	const [profilePickerOpen, setProfilePickerOpen] = useState(false)
	const [exploreTabsOpen, setExploreTabsOpen] = useState(false)
	const [selectedQueueItemId, setSelectedQueueItemId] = useState<string | null>(null)
	const [queueDetailTab, setQueueDetailTab] = useState<'overview' | 'files'>('overview')
	const [interactiveUrl, setInteractiveUrl] = useState<string | null>(null)
	const [interactiveTier, setInteractiveTier] = useState<string>('1080')
	const [interactiveAudioOnly, setInteractiveAudioOnly] = useState(false)
	const [interactiveSubs, setInteractiveSubs] = useState(false)
	const [sharedUrlSheet, setSharedUrlSheet] = useState<string | null>(null)
	const [toastMsg, setToastMsg] = useState<string | null>(null)
	const toastTimerRef = useRef<number | null>(null)

	const showToast = useCallback((msg: string) => {
		setToastMsg(msg)
		if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current)
		toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600)
	}, [])

	const activeProfile = useMemo(() => ANDROID_PROFILES.find(p => p.id === activeProfileId) ?? ANDROID_PROFILES[0], [activeProfileId])
	const quickProfiles = useMemo(() => pinnedIds.map(id => ANDROID_PROFILES.find(p => p.id === id)).filter((p): p is AndroidProfileSummary => p !== undefined), [pinnedIds])
	const selectedQueueItem = useMemo(() => (selectedQueueItemId ? (queueItems.find(q => q.id === selectedQueueItemId) ?? null) : null), [queueItems, selectedQueueItemId])

	const handleThemeChange = useCallback((mode: ThemeMode) => {
		setThemeMode(mode)
		try {
			window.localStorage.setItem(THEME_STORAGE_KEY, mode)
		} catch {
			// ignore
		}
		setResolvedTheme(applyThemeToDocument(mode))
	}, [])

	const handleSelectProfile = useCallback((id: string) => {
		setActiveProfileId(id)
		try {
			window.localStorage.setItem(ACTIVE_PROFILE_KEY, id)
		} catch {
			// ignore
		}
		void triggerLightHaptic()
	}, [])

	const handleTogglePin = useCallback((id: string) => {
		setPinnedIds(prev => {
			const next = prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 5 ? [...prev, id] : prev
			try {
				window.localStorage.setItem(PINNED_PROFILES_KEY, JSON.stringify(next))
			} catch {
				// ignore
			}
			return next
		})
	}, [])

	const enqueueUrls = useCallback(
		async (urls: string[], override?: {tier?: string; audioOnly?: boolean; subtitleLangs?: string[]}) => {
			if (urls.length === 0) return
			const items = urls.map(u => buildQueueItemForUrl(u, activeProfile, saveFolderLabel, override))
			const res = await window.appApi.queue.cmd.add(items)
			if (res.ok) {
				showToast(urls.length > 1 ? `Queued ${urls.length} downloads` : `Queued with ${activeProfile.name}`)
				setUrlText('')
				void triggerLightHaptic()
				// Best-effort title/thumbnail enrichment via live probe in background
				for (const it of items) {
					void window.appApi.downloads.probe({url: it.url, playlistMode: 'video', ownerKey: `meta-${it.id}`}).then(pr => {
						if (pr.ok && pr.data.kind === 'video') {
							setQueueItems(prev => prev.map(row => (row.id === it.id ? {...row, title: pr.data.kind === 'video' ? pr.data.title : row.title, thumbnail: pr.data.kind === 'video' ? pr.data.thumbnail : row.thumbnail} : row)))
						}
					})
				}
			} else {
				showToast(res.error.message)
			}
		},
		[activeProfile, saveFolderLabel, showToast]
	)

	// Hydrate settings, queue, warmup, Explore, and incoming Share Sheet / deep links
	useEffect(() => {
		void window.appApi.settings.get().then(res => {
			if (res.ok) {
				if (res.data.common.defaultOutputDir) setSaveFolderLabel(res.data.common.defaultOutputDir)
				if (res.data.common.cookiesMode === 'file' && res.data.common.cookiesPath) setCookiesFilePath(res.data.common.cookiesPath)
			}
		})

		void window.appApi.queue.cmd.getSnapshot().then(res => {
			if (res.ok) setQueueItems(res.data.items)
		})

		void window.appApi.app.warmUp().then(res => {
			if (res.ok) {
				const ver = res.data.dependencies['yt-dlp'].versionOutput
				if (ver) setYtDlpVersion(ver)
			}
		})

		void window.appApi.explore.getState().then(res => {
			if (res.ok) setExploreState(res.data)
		})
		void window.appApi.explore.getTabs().then(res => {
			if (res.ok) setExploreTabs(res.data)
		})

		const unsubAdded = window.appApi.queue.events.onAdded(({items}) => {
			setQueueItems(prev => [...items, ...prev.filter(p => !items.some(i => i.id === p.id))])
		})
		const unsubUpdated = window.appApi.queue.events.onUpdated(({item}) => {
			setQueueItems(prev => prev.map(row => (row.id === item.id ? {...item, title: row.title && !row.title.includes('/') ? row.title : item.title, thumbnail: row.thumbnail || item.thumbnail} : row)))
		})
		const unsubRemoved = window.appApi.queue.events.onRemoved(({itemId}) => {
			setQueueItems(prev => prev.filter(row => row.id !== itemId))
		})
		const unsubExploreState = window.appApi.explore.onStateChanged(next => setExploreState(next))
		const unsubExploreTabs = window.appApi.explore.onTabsChanged(next => setExploreTabs(next))
		const unsubExploreLink = window.appApi.explore.onLinkAction(action => {
			if (action.kind === 'download' || action.kind === 'download-video') {
				void enqueueUrls([action.url])
			} else if (action.kind === 'interactive') {
				setInteractiveUrl(action.url)
			}
		})
		const unsubOpenedLink = window.appApi.events.onOpenedLink(url => {
			setSharedUrlSheet(url)
			setTab('pull')
		})
		void window.appApi.links.rendererReady()

		const netObserver = new MutationObserver(() => {
			setIsOffline(document.documentElement.dataset.networkOffline === 'true')
		})
		netObserver.observe(document.documentElement, {attributes: true, attributeFilter: ['data-network-offline']})

		return () => {
			unsubAdded()
			unsubUpdated()
			unsubRemoved()
			unsubExploreState()
			unsubExploreTabs()
			unsubExploreLink()
			unsubOpenedLink()
			netObserver.disconnect()
		}
	}, [enqueueUrls])

	// Hardware Back button coordination via synthetic Escape
	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent): void => {
			if (e.key !== 'Escape') return
			if (sharedUrlSheet) {
				setSharedUrlSheet(null)
			} else if (interactiveUrl) {
				setInteractiveUrl(null)
			} else if (selectedQueueItemId) {
				setSelectedQueueItemId(null)
			} else if (profilePickerOpen) {
				setProfilePickerOpen(false)
			} else if (exploreTabsOpen) {
				setExploreTabsOpen(false)
			} else if (settingsOpen) {
				setSettingsOpen(false)
			} else if (tab !== 'pull') {
				setTab('pull')
			}
		}
		document.addEventListener('keydown', onKeyDown)
		return () => document.removeEventListener('keydown', onKeyDown)
	}, [sharedUrlSheet, interactiveUrl, selectedQueueItemId, profilePickerOpen, exploreTabsOpen, settingsOpen, tab])

	const badgeCount = queueItems.filter(q => q.status === QUEUE_STATUS.running || q.status === QUEUE_STATUS.probing || q.status === QUEUE_STATUS.needsChoice || q.status === QUEUE_STATUS.error).length
	const activeJob = queueItems.find(q => q.status === QUEUE_STATUS.running) ?? null
	const anyOverlayOpen = settingsOpen || profilePickerOpen || exploreTabsOpen || selectedQueueItemId !== null || interactiveUrl !== null || sharedUrlSheet !== null

	return (
		<div className="cb-shell" data-testid="android-prototype-shell">
			<div className="cb-main">
				{/* Prototype TopBar — hidden on Explore so browser gets full vertical height */}
				{tab !== 'explore' ? (
					<header className="cb-topbar">
						<div className="cb-tb-left">
							{tab === 'pull' ? (
								<>
									<CreelboxMark dark={resolvedTheme === 'dark'} />
									<span className="cb-tb-title">Creelbox</span>
								</>
							) : (
								<span className="cb-tb-title">{tab === 'downloads' ? 'Downloads' : 'Profiles'}</span>
							)}
						</div>
						<div className="cb-tb-right">
							{tab === 'downloads' ? (
								<button type="button" className={`cb-ic-btn${searchOpen ? ' on' : ''}`} aria-label={searchOpen ? 'Close search' : 'Search downloads'} onClick={() => setSearchOpen(v => !v)}>
									<Search size={20} aria-hidden />
								</button>
							) : null}
							<button type="button" className="cb-ic-btn" aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`} onClick={() => handleThemeChange(resolvedTheme === 'dark' ? 'light' : 'dark')}>
								{resolvedTheme === 'dark' ? <Sun size={20} aria-hidden /> : <Moon size={20} aria-hidden />}
							</button>
							<button type="button" className="cb-ic-btn" aria-label="Open Settings" onClick={() => setSettingsOpen(true)}>
								<Settings size={20} aria-hidden />
							</button>
						</div>
					</header>
				) : null}

				{/* Screen Body */}
				<main className={`cb-body${tab === 'explore' ? ' locked' : ''}`}>
					{tab === 'pull' ? (
						<PullScreen
							urlText={urlText}
							onUrlTextChange={setUrlText}
							activeProfile={activeProfile}
							quickProfiles={quickProfiles}
							saveFolderLabel={saveFolderLabel}
							activeJob={activeJob}
							isOffline={isOffline}
							onSelectProfile={handleSelectProfile}
							onOpenProfilePicker={() => setProfilePickerOpen(true)}
							onManageProfiles={() => setTab('profiles')}
							onQuickPull={urls => void enqueueUrls(urls)}
							onInteractive={u => {
								setInteractiveUrl(u)
								setInteractiveAudioOnly(activeProfile.tier === 'audio')
								setInteractiveTier(activeProfile.tier === 'audio' ? '1080' : activeProfile.tier)
							}}
							onOpenQueueItem={item => {
								setSelectedQueueItemId(item.id)
								setQueueDetailTab('overview')
							}}
						/>
					) : null}

					{tab === 'explore' ? <ExploreScreen overlayOpen={anyOverlayOpen} viewState={exploreState} tabsState={exploreTabs} onQuickPullUrl={u => void enqueueUrls([u])} onOpenTabsSheet={() => setExploreTabsOpen(true)} onOpenSettings={() => setSettingsOpen(true)} /> : null}

					{tab === 'downloads' ? (
						<DownloadsScreen
							items={queueItems}
							searchOpen={searchOpen}
							isOffline={isOffline}
							onSelectItem={item => {
								setSelectedQueueItemId(item.id)
								setQueueDetailTab('overview')
							}}
							onPause={id => void window.appApi.queue.cmd.pause({itemId: id})}
							onResume={id => void window.appApi.queue.cmd.resume({itemId: id})}
							onRetry={id => void window.appApi.queue.cmd.retry({itemId: id})}
							onGoToPull={() => setTab('pull')}
						/>
					) : null}

					{tab === 'profiles' ? <ProfilesScreen profiles={ANDROID_PROFILES} activeProfileId={activeProfileId} pinnedIds={pinnedIds} onActivate={handleSelectProfile} onTogglePin={handleTogglePin} /> : null}
				</main>
			</div>

			{/* 4-Destination Bottom Navigation Bar (morphs to rail on tablet/landscape) */}
			<nav className="cb-nav" aria-label="Primary navigation">
				{(
					[
						['pull', 'Pull', Link2, 0],
						['explore', 'Explore', Compass, 0],
						['downloads', 'Downloads', Inbox, badgeCount],
						['profiles', 'Profiles', Users, 0]
					] as const
				).map(([id, label, Icon, badge]) => {
					const active = tab === id && !settingsOpen
					return (
						<button
							key={id}
							type="button"
							className={`cb-nav-item${active ? ' active' : ''}`}
							aria-current={active ? 'page' : undefined}
							onClick={() => {
								setSettingsOpen(false)
								setTab(id)
								void triggerLightHaptic()
							}}
						>
							<span className="cb-nav-pill">
								<Icon size={20} aria-hidden />
								{badge > 0 ? <span className="cb-nav-badge cb-num">{badge}</span> : null}
							</span>
							<span className="cb-nav-lbl">{label}</span>
						</button>
					)
				})}
			</nav>

			{/* Hierarchical Settings Overlay */}
			{settingsOpen ? (
				<SettingsScreen
					themeMode={themeMode}
					onThemeModeChange={handleThemeChange}
					saveFolderLabel={saveFolderLabel}
					onChooseSaveFolder={async () => {
						const res = await window.appApi.dialog.chooseFolder()
						if (res.ok && res.data.path) {
							setSaveFolderLabel(res.data.path)
							await window.appApi.settings.update({common: {defaultOutputDir: res.data.path}})
							showToast(`Save folder set to ${res.data.path}`)
						}
					}}
					wifiOnly={wifiOnly}
					onToggleWifiOnly={next => {
						setWifiOnly(next)
						try {
							window.localStorage.setItem(WIFI_ONLY_STORAGE_KEY, next ? 'true' : 'false')
						} catch {
							// ignore
						}
					}}
					cookiesFilePath={cookiesFilePath}
					onChooseCookieFile={async () => {
						const res = await window.appApi.dialog.chooseFile()
						if (res.ok && res.data.path) {
							setCookiesFilePath(res.data.path)
							await window.appApi.settings.update({common: {cookiesMode: 'file', cookiesPath: res.data.path}})
							showToast('Cookies file imported')
						}
					}}
					onClearCookieFile={() => {
						setCookiesFilePath(null)
						void window.appApi.settings.update({common: {cookiesMode: 'off', cookiesPath: ''}})
						showToast('Cookies cleared')
					}}
					onSignOutExplore={async () => {
						await window.appApi.explore.signOut()
						showToast('Signed out of Explore')
					}}
					ytDlpVersion={ytDlpVersion}
					onToast={showToast}
					onClose={() => setSettingsOpen(false)}
				/>
			) : null}

			{/* Profile Picker Bottom Sheet */}
			<BottomSheet open={profilePickerOpen} title="Choose Active Profile" onClose={() => setProfilePickerOpen(false)}>
				{ANDROID_PROFILES.map(p => (
					<button
						key={p.id}
						type="button"
						className={`cb-btn-tonal${p.id === activeProfile.id ? ' on' : ''}`}
						style={{justifyContent: 'space-between', width: '100%'}}
						onClick={() => {
							handleSelectProfile(p.id)
							setProfilePickerOpen(false)
						}}
					>
						<span style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
							<ProfileIcon icon={p.icon} size={18} />
							<span>{p.name}</span>
						</span>
						<span style={{fontSize: '12px', opacity: 0.82}}>{p.codec}</span>
					</button>
				))}
			</BottomSheet>

			{/* Explore Tabs Bottom Sheet */}
			<BottomSheet
				open={exploreTabsOpen}
				title="Explore Tabs"
				onClose={() => setExploreTabsOpen(false)}
				footer={
					<button
						type="button"
						className="cb-btn-cta"
						style={{width: '100%'}}
						onClick={() => {
							void window.appApi.explore.tabCommand({kind: 'open'})
							setExploreTabsOpen(false)
						}}
					>
						+ New Tab
					</button>
				}
			>
				{exploreTabs.tabs.map(t => (
					<button
						key={t.id}
						type="button"
						className={`cb-btn-tonal${t.id === exploreTabs.activeTabId ? ' on' : ''}`}
						style={{justifyContent: 'space-between', width: '100%'}}
						onClick={() => {
							void window.appApi.explore.tabCommand({kind: 'select', tabId: t.id})
							setExploreTabsOpen(false)
						}}
					>
						<span style={{whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{t.title || 'New page'}</span>
						<span className="cb-mono" style={{fontSize: '12px', opacity: 0.78}}>
							{t.atHome ? 'Home' : 'Web'}
						</span>
					</button>
				))}
			</BottomSheet>

			{/* Share Sheet / Deep Link Intake Bottom Sheet */}
			<BottomSheet
				open={sharedUrlSheet !== null}
				title="Shared to Creelbox"
				onClose={() => setSharedUrlSheet(null)}
				footer={
					<>
						<button
							type="button"
							className="cb-btn-tonal"
							style={{flex: 1}}
							onClick={() => {
								const u = sharedUrlSheet
								setSharedUrlSheet(null)
								if (u) setInteractiveUrl(u)
							}}
						>
							Customize
						</button>
						<button
							type="button"
							className="cb-btn-cta"
							style={{flex: 1.3}}
							onClick={() => {
								const u = sharedUrlSheet
								setSharedUrlSheet(null)
								if (u) void enqueueUrls([u])
							}}
						>
							Pull ({activeProfile.name})
						</button>
					</>
				}
			>
				<div className="cb-card" style={{background: 'var(--surf-2)'}}>
					<div className="cb-mono" style={{fontSize: '12.5px', color: 'var(--fg-2)', wordBreak: 'break-all'}}>
						{sharedUrlSheet}
					</div>
				</div>
				<div className="cb-sec-row">
					<span>Profile</span>
				</div>
				<div className="cb-chips">
					{quickProfiles.map(p => (
						<button key={p.id} type="button" className={`cb-chip${p.id === activeProfile.id ? ' active' : ''}`} onClick={() => handleSelectProfile(p.id)}>
							{p.name}
						</button>
					))}
				</div>
			</BottomSheet>

			{/* Interactive Download Bottom Sheet */}
			<BottomSheet
				open={interactiveUrl !== null}
				title="Interactive Download"
				onClose={() => setInteractiveUrl(null)}
				footer={
					<button
						type="button"
						className="cb-btn-cta"
						style={{width: '100%'}}
						onClick={() => {
							const u = interactiveUrl
							setInteractiveUrl(null)
							if (u) {
								void enqueueUrls([u], {tier: interactiveTier, audioOnly: interactiveAudioOnly, subtitleLangs: interactiveSubs ? ['en'] : []})
							}
						}}
					>
						<Download size={18} aria-hidden />
						<span>Queue Download</span>
					</button>
				}
			>
				<div className="cb-mono" style={{fontSize: '12px', color: 'var(--fg-2)', wordBreak: 'break-all'}}>
					{interactiveUrl}
				</div>
				<div className="cb-sec-row">
					<span>Format &amp; Resolution</span>
				</div>
				<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px'}}>
					{(
						[
							['best', 'Best quality', false],
							['2160', 'Up to 4K', false],
							['1080', 'Up to 1080p', false],
							['720', 'Up to 720p', false],
							['480', 'Up to 480p', false],
							['audio', 'Audio only', true]
						] as const
					).map(([tierVal, label, audio]) => {
						const active = audio ? interactiveAudioOnly : !interactiveAudioOnly && interactiveTier === tierVal
						return (
							<button
								key={tierVal}
								type="button"
								className={`cb-btn-tonal cb-btn-sm${active ? ' on' : ''}`}
								onClick={() => {
									setInteractiveAudioOnly(audio)
									if (!audio) setInteractiveTier(tierVal)
								}}
							>
								{label}
							</button>
						)
					})}
				</div>

				<div className="cb-card" style={{gap: 0, padding: '4px 16px'}}>
					<div className="cb-set-item">
						<span>Download English sidecar subtitles (.vtt)</span>
						<button type="button" role="switch" aria-checked={interactiveSubs} aria-label="Download English subtitles" className={`cb-sw${interactiveSubs ? ' on' : ''}`} onClick={() => setInteractiveSubs(v => !v)}>
							<span className="cb-sw-track">
								<span className="cb-sw-thumb" />
							</span>
						</button>
					</div>
				</div>
			</BottomSheet>

			{/* Queue Detail Bottom Sheet */}
			<BottomSheet
				open={selectedQueueItem !== null}
				title={selectedQueueItem?.title ?? 'Download Details'}
				onClose={() => setSelectedQueueItemId(null)}
				footer={
					selectedQueueItem ? (
						<>
							<button
								type="button"
								className="cb-btn-tonal danger"
								style={{flex: 0.85}}
								onClick={() => {
									void window.appApi.queue.cmd.remove({itemId: selectedQueueItem.id})
									setSelectedQueueItemId(null)
								}}
							>
								Remove
							</button>
							{selectedQueueItem.status === QUEUE_STATUS.done ? (
								<button
									type="button"
									className="cb-btn-cta"
									style={{flex: 1.35}}
									onClick={() => {
										const target = selectedQueueItem.artifacts[0]?.path
										void window.appApi.shell.openFolder(target)
									}}
								>
									<Play size={16} aria-hidden />
									<span>Open File</span>
								</button>
							) : selectedQueueItem.status === QUEUE_STATUS.error || selectedQueueItem.status === QUEUE_STATUS.cancelled ? (
								<button
									type="button"
									className="cb-btn-cta"
									style={{flex: 1.35}}
									onClick={() => {
										void window.appApi.queue.cmd.retry({itemId: selectedQueueItem.id})
										setSelectedQueueItemId(null)
									}}
								>
									<RotateCcw size={16} aria-hidden />
									<span>Retry</span>
								</button>
							) : (
								<button
									type="button"
									className="cb-btn-cta"
									style={{flex: 1.35}}
									onClick={() => {
										if (selectedQueueItem.status === QUEUE_STATUS.running) {
											void window.appApi.queue.cmd.pause({itemId: selectedQueueItem.id})
										} else {
											void window.appApi.queue.cmd.resume({itemId: selectedQueueItem.id})
										}
									}}
								>
									{selectedQueueItem.status === QUEUE_STATUS.running ? 'Pause' : 'Resume'}
								</button>
							)}
						</>
					) : undefined
				}
			>
				{selectedQueueItem ? (
					<>
						<div className="cb-chips">
							<button type="button" className={`cb-chip${queueDetailTab === 'overview' ? ' active' : ''}`} onClick={() => setQueueDetailTab('overview')}>
								Overview
							</button>
							<button type="button" className={`cb-chip${queueDetailTab === 'files' ? ' active' : ''}`} onClick={() => setQueueDetailTab('files')}>
								Files ({selectedQueueItem.artifacts.length})
							</button>
						</div>

						{queueDetailTab === 'overview' ? (
							<>
								{selectedQueueItem.error ? <div className="cb-banner err">{selectedQueueItem.error.raw ?? 'Download failed'}</div> : null}
								<div className="cb-card" style={{gap: 0, padding: '4px 16px'}}>
									<div className="cb-set-item">
										<span style={{color: 'var(--fg-2)'}}>Status</span>
										<span className={`cb-badge ${selectedQueueItem.status}`}>{selectedQueueItem.status}</span>
									</div>
									<div className="cb-set-item">
										<span style={{color: 'var(--fg-2)'}}>Format</span>
										<strong>{selectedQueueItem.formatLabel}</strong>
									</div>
									<div className="cb-set-item">
										<span style={{color: 'var(--fg-2)'}}>Save folder</span>
										<strong className="cb-mono" style={{fontSize: '12px', textAlign: 'right'}}>
											{selectedQueueItem.outputDir}
										</strong>
									</div>
								</div>
							</>
						) : selectedQueueItem.artifacts.length > 0 ? (
							selectedQueueItem.artifacts.map(art => (
								<div key={art.id} className="cb-card" style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: '10px'}}>
									<span className="cb-mono" style={{fontSize: '12px', wordBreak: 'break-all'}}>
										{art.fileName}
									</span>
									<button type="button" className="cb-btn-tonal cb-btn-sm" onClick={() => void window.appApi.shell.openFolder(art.path)}>
										<FolderOpen size={15} aria-hidden />
										<span>Open</span>
									</button>
								</div>
							))
						) : (
							<div className="cb-empty">
								<strong style={{fontSize: '15px'}}>No saved files yet</strong>
								<span style={{fontSize: '13px', color: 'var(--fg-2)'}}>Finished files appear here once saved to your folder.</span>
							</div>
						)}
					</>
				) : null}
			</BottomSheet>

			{toastMsg ? (
				<div className="cb-toast" role="status" aria-live="polite">
					<span>{toastMsg}</span>
				</div>
			) : null}
		</div>
	)
}
