// @vitest-environment jsdom
import {fireEvent, render, screen, within} from '@testing-library/react'
import {beforeEach, describe, expect, it, vi} from 'vite-plus/test'
import {App} from '@renderer/App.js'
import {StepUrlInput} from '@renderer/components/wizard/StepUrlInput.js'
import {TooltipProvider} from '@renderer/components/ui/tooltip.js'
import {useAppStore} from '@renderer/store/useAppStore.js'
import {defaultAppSettings} from '@shared/constants.js'
import {buildMockAppApi} from '../shared/mockAppApi.js'

describe('DownloadProfilesHome action rows', () => {
	beforeEach(() => {
		window.history.replaceState(null, '', '/')
		window.appApi = buildMockAppApi()
		window.platform = 'linux'
		useAppStore.setState({initialized: true, initializing: false, settings: defaultAppSettings('/tmp'), wizardStep: 'url', wizardUrl: '', formatsLoading: false, queue: []})
		vi.clearAllMocks()
	})

	it('keeps the URL tab and its secondary actions to the reading width', () => {
		render(
			<TooltipProvider>
				<StepUrlInput />
			</TooltipProvider>
		)

		const actionRows = screen.getByTestId('profiles-action-rows')

		// The tab keeps the wizard's reading width. The width is the column beside
		// the rail, not the whole home: the rail is flush to the window edge and
		// sits outside what gets centred.
		expect(screen.getByTestId('home-content')).toHaveClass('max-w-6xl')
		// The two secondary ways in are text under the link bar, centred with it
		// and wrapping when they must, rather than a pair of full-width tiles.
		expect(actionRows).toHaveClass('justify-center')
		expect(actionRows).toHaveClass('flex-wrap')
		expect(actionRows).not.toHaveClass('w-full')
		expect(screen.getByTestId('url-command-bar')).toHaveClass('max-w-2xl')
	})

	it('keeps static supported-site proof out of the main URL workflow', () => {
		render(
			<TooltipProvider>
				<StepUrlInput />
			</TooltipProvider>
		)

		expect(screen.queryByTestId('url-capabilities')).not.toBeInTheDocument()
		expect(screen.queryByText('2000+ sites')).not.toBeInTheDocument()
	})

	it('uses dynamic URL-panel guidance instead of a separate helper block', () => {
		render(
			<TooltipProvider>
				<StepUrlInput />
			</TooltipProvider>
		)

		const panel = screen.getByTestId('profiles-download-panel')

		expect(within(panel).getByTestId('profiles-heading')).toBeInTheDocument()
		expect(within(panel).getByTestId('profiles-guidance')).toHaveTextContent('Drop a link and let Creelbox pull it ✨')
		expect(within(panel).queryByText('Paste a video, playlist, channel, or search URL to get started.')).not.toBeInTheDocument()
		expect(screen.queryByTestId('profiles-guidance-help')).not.toBeInTheDocument()
	})
})

describe('About capabilities', () => {
	beforeEach(() => {
		window.history.replaceState(null, '', '/')
		window.appApi = buildMockAppApi()
		window.appVersion = '1.2.3'
		window.platform = 'linux'
		useAppStore.setState({initialized: true, initializing: false, settings: defaultAppSettings('/tmp'), wizardStep: 'url', wizardUrl: '', formatsLoading: false, queue: [], aboutDialogOpen: false})
		vi.clearAllMocks()
	})

	it('moves the static supported-site proof into the About dialog', async () => {
		render(<App />)

		// About moved to Settings with the rest of the old footer's controls.
		fireEvent.click(await screen.findByTestId('home-tab-settings'))
		fireEvent.click(await screen.findByTestId('btn-about'))

		const about = await screen.findByTestId('about-dialog')
		const capabilities = within(about).getByTestId('about-capabilities')

		expect(within(capabilities).getByText('YouTube')).toBeVisible()
		expect(within(capabilities).getByText('2000+ sites')).toBeVisible()
		expect(within(capabilities).getByTestId('source-capability-site-logo-vimeo')).toBeInTheDocument()
		expect(within(capabilities).getByTestId('source-capability-any-site-tip')).toHaveAccessibleName('2000+ sites: Videos, Video playlists, Music playlists, Audio only, Subtitles')
	})
})
