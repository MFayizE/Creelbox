// @vitest-environment jsdom
import {fireEvent, render, screen} from '@testing-library/react'
import {describe, expect, it} from 'vite-plus/test'
import {DownloadProfilesSettingsTab} from '@renderer/components/wizard/DownloadProfilesSettingsTab.js'

const NAV = ['Appearance', 'Downloads', 'Network', 'Playlists', 'Cookies', 'Explore', 'Profiles', 'Files and folders', 'Behaviour', 'About'] as const

// Where the nav marks the reader is a matter of layout, so it is checked in a
// real browser (tests/browser/settings-sections.spec.ts). What is checked here
// is that the nav and the sections are the same list, that only one section is
// on screen at a time, and that search reaches across all of them -- the three
// things that would make a setting unreachable if they broke.
describe('Settings sections', () => {
	it('walks the sections down the side', () => {
		render(<DownloadProfilesSettingsTab />)

		const nav = screen.getByTestId('settings-sections')
		const labels = [...nav.querySelectorAll('[data-section-nav-item]')].map(item => item.textContent?.trim())
		expect(labels).toEqual([...NAV])
	})

	it('shows one section at a time, and the one the nav marks', () => {
		render(<DownloadProfilesSettingsTab />)

		const shown = (): string[] => [...document.querySelectorAll<HTMLElement>('[data-settings-section]')].filter(section => !section.hidden).map(section => section.dataset.settingsSection ?? '')
		expect(shown()).toEqual(['appearance'])
		expect(screen.getByTestId('settings-heading-appearance')).toBeInTheDocument()

		fireEvent.click(screen.getByRole('button', {name: 'Cookies'}))

		expect(shown()).toEqual(['cookies'])
		expect(screen.getByTestId('cookies-source')).toBeInTheDocument()
	})

	it('reaches every section from the nav', () => {
		render(<DownloadProfilesSettingsTab />)

		for (const name of NAV) {
			fireEvent.click(screen.getByRole('button', {name}))
			const section = [...document.querySelectorAll<HTMLElement>('[data-settings-section]')].find(candidate => !candidate.hidden)
			expect(section?.querySelector('.settings-group'), name).not.toBeNull()
		}
	})

	it('searches across sections, not only the one on screen', () => {
		// The query is the screen's, so the tab is given it the way the top bar
		// gives it: the search box itself lives up there.
		render(<DownloadProfilesSettingsTab query="cookies" />)

		const shown = [...document.querySelectorAll<HTMLElement>('[data-settings-section]')].filter(section => !section.hidden).map(section => section.dataset.settingsSection ?? '')
		expect(shown).toEqual(['appearance', 'downloads', 'network', 'playlists', 'cookies', 'explore', 'profiles', 'files', 'behavior', 'about'])
		expect(screen.queryByTestId('settings-heading-appearance')).toBeNull()
	})

	it('scrolls the sections, not the screen around them', () => {
		render(<DownloadProfilesSettingsTab />)

		// The nav has to stay put while a long settings screen moves under it.
		expect(screen.getByTestId('settings-scrollport')).toHaveClass('overflow-y-auto')
		expect(screen.getByTestId('settings-sections')).not.toHaveClass('overflow-y-hidden')
	})
})
