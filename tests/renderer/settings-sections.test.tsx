// @vitest-environment jsdom
import {render, screen} from '@testing-library/react'
import {describe, expect, it} from 'vite-plus/test'
import {DownloadProfilesSettingsTab} from '@renderer/components/wizard/DownloadProfilesSettingsTab.js'

// Where the nav marks the reader is a matter of layout, so it is checked in a
// real browser (tests/browser/settings-sections.spec.ts). What is checked here
// is that the nav and the sections are the same list: a nav item with no
// section under it would scroll nowhere, and a section with no item is lost.
describe('Settings sections', () => {
	it('walks the sections down the side', () => {
		render(<DownloadProfilesSettingsTab />)

		const nav = screen.getByTestId('settings-sections')
		const labels = [...nav.querySelectorAll('[data-section-nav-item]')].map(item => item.textContent?.trim())
		expect(labels).toEqual(['Appearance', 'Input', 'Explore', 'Global hotkey', 'Downloads'])
	})

	it('has a section on the screen for every name in the nav', () => {
		render(<DownloadProfilesSettingsTab />)

		for (const testId of ['app-preferences-section', 'input-settings-section', 'explore-settings', 'hotkey-section', 'behavior-settings-section']) {
			expect(screen.getByTestId(testId)).toBeInTheDocument()
		}
	})

	it('scrolls the sections, not the screen around them', () => {
		render(<DownloadProfilesSettingsTab />)

		// The nav has to stay put while a long settings screen moves under it.
		expect(screen.getByTestId('settings-scrollport')).toHaveClass('overflow-y-auto')
		expect(screen.getByTestId('settings-sections')).not.toHaveClass('overflow-y-hidden')
	})
})
