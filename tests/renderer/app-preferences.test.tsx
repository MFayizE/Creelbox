import {render, screen, fireEvent, waitFor, within} from '@testing-library/react'
import {afterEach, beforeEach, describe, expect, it, vi} from 'vite-plus/test'
import {App} from '@renderer/App.js'
import {useAppStore} from '@renderer/store/useAppStore.js'

function ok<T>(data: T) {
	return Promise.resolve({ok: true as const, data})
}

const mockOpenExternal = vi.fn().mockResolvedValue(ok({opened: true}))
const mockOpenLogsDir = vi.fn().mockResolvedValue(ok({opened: true}))
const mockSaveDiagnostics = vi.fn().mockResolvedValue(ok({path: '/Users/me/Downloads/creelbox-diagnostics-20260914-102030.txt'}))
const mockUploadFeedbackDiagnostic = vi.fn(async ({reportId}: {reportId: string}) => ok({reportId, diagnosticUrl: null, rawBytes: 42, compressedBytes: 31, truncated: false, sha256: 'a'.repeat(64)}))
const mockTallyOpenPopup = vi.fn()

const mockAppApi = {
	app: {
		warmUp: vi.fn().mockResolvedValue(ok({completed: true, dependencies: {}, blockingFailures: [], cancelled: false})),
		cancelWarmup: vi.fn().mockResolvedValue(undefined),
		getGraphicsPolicy: vi.fn().mockResolvedValue(ok({backdrop: {webglBlocked: false, softwareWebglAllowed: false}})),
		installYtDlpWithHomebrew: vi.fn().mockResolvedValue(ok({installedPath: '/opt/homebrew/bin/yt-dlp'})),
		installYtDlpWithWinget: vi.fn().mockResolvedValue(ok({installedPath: 'C:\\Users\\mock\\AppData\\Local\\Microsoft\\WinGet\\Links\\yt-dlp.exe'})),
		installFfmpegWithHomebrew: vi.fn().mockResolvedValue(ok({ffmpegPath: '/opt/homebrew/bin/ffmpeg', ffprobePath: '/opt/homebrew/bin/ffprobe'})),
		installFfmpegWithWinget: vi.fn().mockResolvedValue(ok({ffmpegPath: 'C:\\ffmpeg.exe', ffprobePath: 'C:\\ffprobe.exe'})),
		setLanguage: vi.fn().mockResolvedValue(undefined)
	},
	window: {minimize: vi.fn().mockResolvedValue(undefined), maximize: vi.fn().mockResolvedValue(undefined), close: vi.fn().mockResolvedValue(undefined), isMaximized: vi.fn().mockResolvedValue(false), onMaximizedChange: vi.fn().mockReturnValue(() => undefined)},
	downloads: {
		probe: vi.fn().mockResolvedValue(ok({kind: 'video' as const, extractor: 'youtube', extractorKey: 'Youtube', webpageUrl: '', formats: [], title: '', thumbnail: '', subtitles: {}, automaticCaptions: {}, isLive: false, hasDrm: false})),
		probeCancel: vi.fn().mockResolvedValue(undefined),
		probeCancelOwned: vi.fn().mockResolvedValue(undefined),
		start: vi.fn(),
		cancel: vi.fn().mockResolvedValue(ok({cancelled: true})),
		pause: vi.fn().mockResolvedValue(ok({paused: true})),
		resume: vi.fn().mockResolvedValue(ok({resumed: false}))
	},
	settings: {get: vi.fn().mockResolvedValue(ok({defaultOutputDir: '/tmp', rememberLastOutputDir: true})), update: vi.fn().mockResolvedValue(ok({saved: true}))},
	hotkey: {getState: vi.fn().mockResolvedValue({ok: true, data: {accelerator: 'CommandOrControl+Shift+D', registered: true}}), testPress: vi.fn().mockResolvedValue(ok(undefined)), rendererReady: vi.fn().mockResolvedValue(ok(undefined))},
	links: {rendererReady: vi.fn().mockResolvedValue(ok(undefined))},
	shell: {openFolder: vi.fn().mockResolvedValue(ok({opened: true})), openExternal: mockOpenExternal, openBinariesDir: vi.fn().mockResolvedValue(ok({opened: true}))},
	logs: {openDir: mockOpenLogsDir, uploadFeedbackDiagnostic: mockUploadFeedbackDiagnostic, saveDiagnostics: mockSaveDiagnostics},
	dialog: {chooseFolder: vi.fn().mockResolvedValue(ok({path: '/tmp'})), chooseFile: vi.fn().mockResolvedValue(ok({path: null})), chooseBrowserProfileFolder: vi.fn().mockResolvedValue(ok({path: null})), chooseExecutable: vi.fn().mockResolvedValue(ok({path: null}))},
	events: {
		onStatus: vi.fn().mockReturnValue(() => undefined),
		onProgress: vi.fn().mockReturnValue(() => undefined),
		onProbeProgress: vi.fn().mockReturnValue(() => undefined),
		onClipboardUrl: vi.fn().mockReturnValue(() => undefined),
		onOpenedLink: vi.fn().mockReturnValue(() => undefined),
		onMenuAction: vi.fn().mockReturnValue(() => undefined),
		onHotkeyOutcome: vi.fn().mockReturnValue(() => undefined),
		onWarmupProgress: vi.fn().mockReturnValue(() => undefined)
	},
	intake: {add: vi.fn(), retry: vi.fn(), choose: vi.fn(), keptProbe: vi.fn(), takeListOffer: vi.fn(), dismissListOffer: vi.fn(), setWindowContext: vi.fn().mockResolvedValue(ok(undefined)), onEvent: vi.fn().mockReturnValue(() => undefined)},
	queue: {
		cmd: {
			add: vi.fn().mockResolvedValue({ok: true, data: {ids: []}}),
			getSnapshot: vi.fn().mockResolvedValue({ok: true, data: {items: [], schedulerPaused: false}}),
			probeFailed: vi.fn().mockResolvedValue({ok: true, data: undefined}),
			needsChoice: vi.fn().mockResolvedValue({ok: true, data: undefined}),
			reprobe: vi.fn().mockResolvedValue({ok: true, data: undefined}),
			replaceProbing: vi.fn((input: {items: {id: string}[]}) => Promise.resolve({ok: true, data: {ids: input.items.map(item => item.id), skippedAlreadyQueued: 0}} as const)),
			start: vi.fn().mockResolvedValue({ok: true, data: undefined}),
			pause: vi.fn().mockResolvedValue({ok: true, data: undefined}),
			resume: vi.fn().mockResolvedValue({ok: true, data: undefined}),
			cancel: vi.fn().mockResolvedValue({ok: true, data: undefined}),
			retry: vi.fn().mockResolvedValue({ok: true, data: undefined}),
			clearCompleted: vi.fn().mockResolvedValue({ok: true, data: undefined}),
			remove: vi.fn().mockResolvedValue({ok: true, data: undefined}),
			setLane: vi.fn().mockResolvedValue({ok: true, data: undefined}),
			applySelectionAction: vi.fn().mockResolvedValue({ok: true, data: {action: 'pause', appliedIds: [], skipped: []}}),
			changeOutputTarget: vi.fn().mockResolvedValue({ok: true, data: {outputDir: '/tmp', items: [], skipped: []}}),
			pauseAll: vi.fn().mockResolvedValue({ok: true, data: {scheduler: 'paused', done: [], failed: []}}),
			resumeAll: vi.fn().mockResolvedValue({ok: true, data: {scheduler: 'running', done: [], failed: []}}),
			getLog: vi.fn().mockResolvedValue({ok: true, data: []})
		},
		events: {
			onSnapshot: vi.fn().mockReturnValue(() => undefined),
			onAdded: vi.fn().mockReturnValue(() => undefined),
			onUpdated: vi.fn().mockReturnValue(() => undefined),
			onRemoved: vi.fn().mockReturnValue(() => undefined),
			onScheduler: vi.fn().mockReturnValue(() => undefined),
			onTransfer: vi.fn().mockReturnValue(() => undefined)
		}
	},
	explore: {
		navigate: vi.fn(),
		setBounds: vi.fn(),
		setVisible: vi.fn(),
		setActive: vi.fn(),
		setMuted: vi.fn(),
		signOut: vi.fn(),
		getState: vi.fn().mockResolvedValue(ok({url: '', title: '', canGoBack: false, canGoForward: false, loading: false, signedIn: false, error: null, adBlock: 'off', adBlockCount: 0})),
		getTabs: vi.fn().mockResolvedValue(ok({tabs: [{id: 'tab-1', title: '', url: '', atHome: false, muted: false}], activeTabId: 'tab-1'})),
		tabCommand: vi.fn().mockResolvedValue(ok({tabs: [{id: 'tab-1', title: '', url: '', atHome: false, muted: false}], activeTabId: 'tab-1'})),
		capture: vi.fn().mockResolvedValue(ok(null)),
		onStateChanged: vi.fn().mockReturnValue(() => undefined),
		onTabsChanged: vi.fn().mockReturnValue(() => undefined),
		onPointerInView: vi.fn().mockReturnValue(() => undefined),
		onLinkAction: vi.fn().mockReturnValue(() => undefined)
	},
	siteRequests: {
		getCooldowns: vi.fn().mockResolvedValue({ok: true, data: []}),
		tryNow: vi.fn().mockResolvedValue({ok: true, data: undefined}),
		onCooldownsChanged: vi.fn().mockReturnValue(() => undefined),
		getHeldProbes: vi.fn().mockResolvedValue({ok: true, data: []}),
		onHeldProbesChanged: vi.fn().mockReturnValue(() => undefined)
	},
	signIns: {getNotWorking: vi.fn().mockResolvedValue({ok: true, data: []}), useAgain: vi.fn().mockResolvedValue({ok: true, data: undefined}), onNotWorkingChanged: vi.fn().mockReturnValue(() => undefined)},
	updater: {
		onUpdateAvailable: vi.fn().mockReturnValue(() => undefined),
		onProgress: vi.fn().mockReturnValue(() => undefined),
		onStatusChanged: vi.fn().mockReturnValue(() => undefined),
		getState: vi.fn().mockResolvedValue({kind: 'idle'}),
		check: vi.fn().mockResolvedValue({kind: 'upToDate', checkedAt: 0}),
		install: vi.fn().mockResolvedValue({ok: true})
	},
	diagnostics: {logWizardStep: vi.fn()},
	playlist: {scanFolder: vi.fn().mockResolvedValue({ok: true, data: {matchedIds: []}}), registerManifest: vi.fn().mockResolvedValue({ok: true, data: undefined})}
}

function resetStore() {
	useAppStore.setState({
		initialized: false,
		settings: null,
		wizardStep: 'url',
		formatsLoading: false,
		wizardUrl: '',
		wizardTitle: '',
		wizardThumbnail: '',
		wizardFormats: [],
		selectedVideoFormatId: '',
		audioSelection: {kind: 'none'},
		wizardMediaKind: 'video',
		wizardOutputDir: '',
		wizardError: null,
		wizardErrorOrigin: null,
		queue: [],
		language: 'en'
	})
}

describe('App preference controls', () => {
	beforeEach(() => {
		resetStore()
		window.appApi = mockAppApi
		window.appVersion = '1.2.3'
		window.platform = 'linux'
		window.runtimeInfo = {arch: 'arm64', osVersion: '7.0.0-38-generic', installChannel: 'flatpak', systemLanguage: 'en'}
		;(window as unknown as {Tally?: {openPopup: typeof mockTallyOpenPopup}}).Tally = {openPopup: mockTallyOpenPopup}
		vi.clearAllMocks()
	})

	afterEach(() => {
		vi.useRealTimers()
		delete (window as unknown as {Tally?: unknown}).Tally
	})

	// The control footer is gone: the Console's bottom edge reports rather than
	// controls, so these moved to Settings. The rail keeps only the theme button.
	it('puts the app controls in Settings and leaves no footer behind', async () => {
		render(<App />)
		await screen.findByTestId('console-rail')
		expect(screen.queryByTestId('app-footer')).not.toBeInTheDocument()

		fireEvent.click(screen.getByTestId('home-tab-settings'))
		expect(await screen.findByTestId('app-preferences-section')).toBeInTheDocument()
		for (const id of ['setting-theme', 'setting-zoom', 'setting-language', 'btn-about', 'btn-share']) {
			expect(screen.getByTestId(id)).toBeInTheDocument()
		}
	})

	// The browser layout specs set uiZoom directly on the wrapper, so this is the
	// one place the control itself is exercised.
	it('zooms the interface from Settings', async () => {
		render(<App />)
		fireEvent.click(await screen.findByTestId('home-tab-settings'))
		const zoom = await screen.findByTestId('setting-zoom')
		expect(useAppStore.getState().uiZoom).toBe(1)

		fireEvent.click(within(zoom).getByRole('button', {name: 'Zoom in'}))
		expect(useAppStore.getState().uiZoom).toBeCloseTo(1.05)
		expect(zoom).toHaveTextContent('105%')

		fireEvent.click(within(zoom).getByRole('button', {name: 'Zoom out'}))
		expect(useAppStore.getState().uiZoom).toBeCloseTo(1)
	})

	it('hides the debug-only buttons, and feedback while no form is configured', async () => {
		render(<App />)
		fireEvent.click(await screen.findByTestId('home-tab-settings'))
		await screen.findByTestId('app-preferences-section')

		expect(screen.queryByTestId('btn-debug')).not.toBeInTheDocument()
		expect(screen.queryByTestId('btn-about-version')).not.toBeInTheDocument()
		// No feedback form is configured in this fork, so its button stays hidden.
		expect(screen.queryByTestId('btn-feedback')).not.toBeInTheDocument()
	})

	it('Settings Logs button opens the log directory', async () => {
		render(<App />)
		fireEvent.click(await screen.findByTestId('home-tab-settings'))
		fireEvent.click(await screen.findByTestId('btn-logs'))
		await waitFor(() => {
			expect(mockOpenLogsDir).toHaveBeenCalledOnce()
		})
	})

	it('Settings Save diagnostics file button writes the diagnostics file', async () => {
		render(<App />)
		fireEvent.click(await screen.findByTestId('home-tab-settings'))
		const button = await screen.findByTestId('btn-save-diagnostics')
		expect(button).toHaveTextContent('Save diagnostics file')

		fireEvent.click(button)

		await waitFor(() => {
			expect(mockSaveDiagnostics).toHaveBeenCalledOnce()
		})
	})
})
