import {fireEvent, render, screen} from '@testing-library/react'
import {afterEach, describe, expect, it, vi} from 'vite-plus/test'
import {TooltipProvider} from '@renderer/components/ui/tooltip.js'
import {AppShell} from '@renderer/components/layout/AppShell.js'
import {useAppStore} from '@renderer/store/useAppStore.js'

describe('Android mobile shell layout', () => {
	const originalPlatform = window.platform

	afterEach(() => {
		window.platform = originalPlatform
		vi.restoreAllMocks()
	})

	it('renders the Android top bar and 4-tab bottom navigation when hosted on Android', () => {
		window.platform = 'android'
		const openHomeTab = vi.fn()
		useAppStore.setState({openHomeTab})

		render(
			<TooltipProvider>
				<AppShell>
					<div>Body</div>
				</AppShell>
			</TooltipProvider>
		)

		expect(screen.getByTestId('android-top-bar')).toBeInTheDocument()
		expect(screen.getByTestId('android-bottom-nav')).toBeInTheDocument()
		expect(screen.getByTestId('android-tab-download')).toBeInTheDocument()
		expect(screen.getByTestId('android-tab-queue')).toBeInTheDocument()
		expect(screen.getByTestId('android-tab-profiles')).toBeInTheDocument()

		fireEvent.click(screen.getByTestId('android-tab-queue'))
		expect(openHomeTab).toHaveBeenCalledWith('queue')

		fireEvent.click(screen.getByTestId('android-open-settings'))
		expect(openHomeTab).toHaveBeenCalledWith('settings')
	})

	it('does not render Android mobile chrome on desktop platforms', () => {
		window.platform = 'linux'

		render(
			<TooltipProvider>
				<AppShell>
					<div>Body</div>
				</AppShell>
			</TooltipProvider>
		)

		expect(screen.queryByTestId('android-top-bar')).not.toBeInTheDocument()
		expect(screen.queryByTestId('android-bottom-nav')).not.toBeInTheDocument()
		expect(screen.getByTestId('console-rail')).toBeInTheDocument()
	})
})
