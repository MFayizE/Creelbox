import {lazy, Suspense, useEffect, useState, type ComponentType, type ReactNode} from 'react'
import {useShallow} from 'zustand/react/shallow'
import {type UiTheme} from '@shared/schemas.js'
import {useAppStore} from './store/useAppStore.js'
import {subscribeMenuActions} from './lib/menuAction.js'
import {TitleBar} from './components/layout/TitleBar.js'
import {AppShell} from './components/layout/AppShell.js'
import {isFeedbackConfigured} from './components/system/feedbackForms.js'
import {resolveFeedbackNudgeDelay} from './components/layout/feedbackNudgeDelay.js'
import {WizardPanel} from './components/layout/WizardPanel.js'
import {WarmupSplash} from './components/system/WarmupSplash.js'
import {UpdateBanner} from './components/system/UpdateBanner.js'
import {Toaster} from './components/ui/sonner.js'
import {useToastSink} from './lib/toastSink.js'
import {AboutDialog} from './components/system/AboutDialog.js'
import {FeedbackDialog} from './components/system/FeedbackDialog.js'
import {useUpdateChannel} from './components/system/useUpdateChannel.js'
import {WhatsNewDialog} from './components/system/WhatsNewDialog.js'
import {useWhatsNewDialog} from './components/system/useWhatsNewDialog.js'
import {shouldShowSplashGreeting} from './components/system/splashGreeting.js'
import {TooltipProvider} from './components/ui/tooltip.js'
import changelogText from '../../../CHANGELOG.md?raw'

const SHOW_SCENARIO_GALLERY = import.meta.env.MODE === 'browser-mock'
const ShareDialog = lazy(() => import('./components/system/ShareDialog.js').then(module => ({default: module.ShareDialog})))
// Dev-only screens: gating the dynamic import itself lets Vite drop their chunks
// from production builds instead of shipping them unreachable.
const ScenarioGallery = SHOW_SCENARIO_GALLERY ? lazy(() => import('./dev/ScenarioGallery.js').then(module => ({default: module.ScenarioGallery}))) : null
const UiKit = import.meta.env.MODE === 'browser-mock' ? lazy(() => import('./dev/UiKit.js').then(module => ({default: module.UiKit}))) : null

// Design-system sheet (browser-mock only): every primitive in every variant. Reach it via `?kit`.
function isUiKitStage(): boolean {
	return import.meta.env.MODE === 'browser-mock' && new URLSearchParams(window.location.search).has('kit')
}

function exitUiKitStage(): void {
	const url = new URL(window.location.href)
	url.searchParams.delete('kit')
	window.location.assign(`${url.pathname}${url.search}${url.hash}`)
}

type ColorScheme = 'light' | 'dark'

function resolveColorScheme(uiTheme: UiTheme, systemPrefersDark: boolean): ColorScheme {
	return uiTheme === 'dark' || (uiTheme === 'system' && systemPrefersDark) ? 'dark' : 'light'
}

function shouldRenderStartupSplash(): boolean {
	if (import.meta.env.MODE !== 'browser-mock') return true
	return window.__creelboxBrowserMockShowStartupSplash === true
}

// Applies the resolved light/dark class to <html> and follows the OS while the theme is 'system'.
function useDocumentColorScheme(uiTheme: UiTheme): ColorScheme {
	const [colorScheme, setColorScheme] = useState<ColorScheme>(() => (document.documentElement.classList.contains('dark') ? 'dark' : 'light'))

	useEffect(() => {
		const html = document.documentElement
		const mq = window.matchMedia('(prefers-color-scheme: dark)')

		function apply(): void {
			const resolved = resolveColorScheme(uiTheme, mq.matches)
			html.classList.toggle('dark', resolved === 'dark')
			html.classList.toggle('light', resolved === 'light')
			setColorScheme(resolved)
		}

		apply()
		if (uiTheme === 'system') {
			mq.addEventListener('change', apply)
			return () => mq.removeEventListener('change', apply)
		}
	}, [uiTheme])

	return colorScheme
}

// The native application menu (macOS) asks for the same things the footer does.
// The feedback nudge appears once after a delay and hides itself again. The
// timer belongs here rather than in the shell: it starts when the app does,
// not when the shell mounts behind the splash.
function useFeedbackNudge(): boolean {
	const [showNudge, setShowNudge] = useState(false)
	useEffect(() => {
		const delay = resolveFeedbackNudgeDelay(window.__NUDGE_DELAY_MS)
		const timeout = setTimeout(() => setShowNudge(true), delay)
		return () => clearTimeout(timeout)
	}, [])
	useEffect(() => {
		if (!showNudge) return undefined
		const timeout = setTimeout(() => setShowNudge(false), 8_000)
		return () => clearTimeout(timeout)
	}, [showNudge])
	return showNudge
}

function useNativeMenuActions(setFeedbackDialogOpen: (open: boolean) => void): void {
	const {setAboutDialogOpen, openShareDialog, setUiTheme, setLanguage, openLogs, saveDiagnostics, setLimitRate, openSettings} = useAppStore(
		useShallow(state => ({setAboutDialogOpen: state.setAboutDialogOpen, openShareDialog: state.openShareDialog, setUiTheme: state.setUiTheme, setLanguage: state.setLanguage, openLogs: state.openLogs, saveDiagnostics: state.saveDiagnostics, setLimitRate: state.setLimitRate, openSettings: state.openSettings}))
	)

	useEffect(
		() =>
			subscribeMenuActions(action => {
				switch (action.kind) {
					case 'about':
						setAboutDialogOpen(true)
						break
					case 'share':
						openShareDialog()
						break
					case 'feedback':
						setFeedbackDialogOpen(true)
						break
					case 'settings':
						openSettings()
						break
					case 'logs':
						void openLogs()
						break
					case 'diagnostics':
						void saveDiagnostics()
						break
					case 'speedLimit':
						void setLimitRate(action.limitRate)
						break
					case 'theme':
						setUiTheme(action.theme)
						break
					case 'language':
						setLanguage(action.language)
						break
				}
			}),
		[setAboutDialogOpen, openShareDialog, setUiTheme, setLanguage, openLogs, saveDiagnostics, setLimitRate, openSettings, setFeedbackDialogOpen]
	)
}

function UiKitStage({kit: Kit}: {kit: ComponentType<{onExit: () => void}>}): ReactNode {
	return (
		<TooltipProvider>
			<div className="relative h-screen w-screen overflow-hidden">
				<Suspense fallback={null}>
					<Kit onExit={exitUiKitStage} />
				</Suspense>
			</div>
		</TooltipProvider>
	)
}

export function App(): ReactNode {
	const {initialized, initialize, setSplashDismissed, splashDismissed, cancelWarmup, warmupBlocking, warmupDiagnostics, warmupProgress, warmupDownloads, settings} = useAppStore(
		useShallow(state => ({
			initialized: state.initialized,
			initialize: state.initialize,
			setSplashDismissed: state.setSplashDismissed,
			splashDismissed: state.splashDismissed,
			cancelWarmup: state.cancelWarmup,
			warmupBlocking: state.warmupBlocking,
			warmupDiagnostics: state.warmupDiagnostics,
			warmupProgress: state.warmupProgress,
			warmupDownloads: state.warmupDownloads,
			settings: state.settings
		}))
	)
	const {uiZoom, uiTheme, shareDialogOpen} = useAppStore(useShallow(state => ({uiZoom: state.uiZoom, uiTheme: state.uiTheme, shareDialogOpen: state.shareDialogOpen})))
	const update = useUpdateChannel()
	// Routes notify.ts to the toast surface for as long as the app is mounted.
	useToastSink()
	const showStartupSplash = shouldRenderStartupSplash()
	const startupReady = !showStartupSplash || splashDismissed
	const whatsNew = useWhatsNewDialog(changelogText, {startupReady})
	useEffect(() => {
		void initialize()
	}, [initialize])

	const colorScheme = useDocumentColorScheme(uiTheme)
	const {feedbackDialogOpen, setFeedbackDialogOpen} = useAppStore(useShallow(state => ({feedbackDialogOpen: state.feedbackDialogOpen, setFeedbackDialogOpen: state.setFeedbackDialogOpen})))
	useNativeMenuActions(setFeedbackDialogOpen)
	// Gated exactly as the footer's feedback button was: with no form to send to,
	// there is nothing for the nudge to ask.
	const language = useAppStore(state => state.language)
	const nudgeReady = useFeedbackNudge()
	const showNudge = nudgeReady && isFeedbackConfigured(language)

	if (UiKit && isUiKitStage()) return <UiKitStage kit={UiKit} />

	return (
		<TooltipProvider>
			<div className="relative flex flex-col h-screen w-screen overflow-hidden" data-testid="app-root">
				<TitleBar />

				{update.info && <UpdateBanner info={update.info} installing={update.installing} installError={update.error} onInstall={update.install} onDownload={update.download} onDismiss={update.dismiss} />}

				<div className="flex min-h-0 flex-1 flex-col overflow-hidden" data-testid="app-content">
					<div className="flex min-h-0 flex-1 flex-col overflow-hidden" style={{zoom: uiZoom}} data-testid="ui-zoom">
						<AppShell showNudge={showNudge}>
							<WizardPanel />
						</AppShell>
					</div>
				</div>

				{showStartupSplash && (
					<WarmupSplash initialized={initialized} warmupBlocking={warmupBlocking} warmupDiagnostics={warmupDiagnostics} warmupProgress={warmupProgress} warmupDownloads={warmupDownloads} showGreeting={shouldShowSplashGreeting(settings)} onDismissed={() => setSplashDismissed(true)} onCancel={cancelWarmup} />
				)}
				<AboutDialog />
				{shareDialogOpen ? (
					<Suspense fallback={null}>
						<ShareDialog />
					</Suspense>
				) : null}
				<FeedbackDialog open={feedbackDialogOpen} onOpenChange={setFeedbackDialogOpen} />
				<WhatsNewDialog open={whatsNew.open} digest={whatsNew.digest} onClose={whatsNew.close} onOpenFullNotes={whatsNew.openFullNotes} />
				{ScenarioGallery ? (
					<Suspense fallback={null}>
						<ScenarioGallery />
					</Suspense>
				) : null}
				<Toaster theme={colorScheme} />
			</div>
		</TooltipProvider>
	)
}
