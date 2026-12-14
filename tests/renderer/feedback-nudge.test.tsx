import {render, screen, act} from '@testing-library/react'
import {beforeEach, afterEach, describe, expect, it, vi} from 'vite-plus/test'
import {App} from '@renderer/App.js'
import {useAppStore} from '@renderer/store/useAppStore.js'
import {ok} from '../shared/fixtures.js'

const mockOpenExternal = vi.fn().mockResolvedValue(ok({opened: true}))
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
	settings: {get: vi.fn().mockResolvedValue(ok({defaultOutputDir: '/tmp', rememberLastOutputDir: true})), update: vi.fn()},
	hotkey: {getState: vi.fn().mockResolvedValue({ok: true, data: {accelerator: 'CommandOrControl+Shift+D', registered: true}}), testPress: vi.fn().mockResolvedValue(ok(undefined)), rendererReady: vi.fn().mockResolvedValue(ok(undefined))},
	links: {rendererReady: vi.fn().mockResolvedValue(ok(undefined))},
	shell: {openFolder: vi.fn().mockResolvedValue(ok({opened: true})), openExternal: mockOpenExternal, openBinariesDir: vi.fn().mockResolvedValue(ok({opened: true}))},
	logs: {
		openDir: vi.fn().mockResolvedValue(ok({opened: true})),
		saveDiagnostics: vi.fn().mockResolvedValue(ok({path: '/tmp/creelbox-diagnostics.txt'})),
		uploadFeedbackDiagnostic: vi.fn(async ({reportId}: {reportId: string}) => ok({reportId, diagnosticUrl: null, rawBytes: 42, compressedBytes: 31, truncated: false, sha256: 'a'.repeat(64)}))
	},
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
		queue: []
	})
}

describe('Feedback nudge', () => {
	beforeEach(() => {
		resetStore()
		window.appApi = mockAppApi
		window.platform = 'linux'
		;(window as unknown as {Tally?: {openPopup: typeof mockTallyOpenPopup}}).Tally = {openPopup: mockTallyOpenPopup}
		// Override the 45s delay to 500ms so timers are fast in tests
		;(window as unknown as Record<string, unknown>).__NUDGE_DELAY_MS = 500
		Object.defineProperty(navigator, 'clipboard', {writable: true, configurable: true, value: {writeText: vi.fn().mockResolvedValue(undefined)}})
		vi.clearAllMocks()
		vi.useFakeTimers()
	})

	afterEach(() => {
		vi.useRealTimers()
		delete (window as unknown as Record<string, unknown>).__NUDGE_DELAY_MS
		delete (window as unknown as {Tally?: unknown}).Tally
	})

	// The nudge exists only to prompt feedback. This fork configures no feedback
	// form (FEEDBACK_CONFIGURED is false), so neither the nudge nor the button it
	// points at is rendered. The tests covering the nudge's timing and its Tally
	// handoff are in git history at ce01463a~1; restore them with the feature.
	it('nudge is NOT visible on initial render', async () => {
		render(<App />)
		await act(async () => {})
		expect(screen.queryByTestId('feedback-nudge')).not.toBeInTheDocument()
	})

	it('never shows the nudge while no feedback form is configured', async () => {
		render(<App />)
		await act(async () => {})

		act(() => {
			vi.advanceTimersByTime(10_000)
		})

		expect(screen.queryByTestId('feedback-nudge')).not.toBeInTheDocument()
		expect(screen.queryByTestId('btn-feedback')).not.toBeInTheDocument()
		expect(mockTallyOpenPopup).not.toHaveBeenCalled()
	})
})
