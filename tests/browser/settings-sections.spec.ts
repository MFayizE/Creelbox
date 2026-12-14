import {expect, test} from '@playwright/test'
import type {Page} from '@playwright/test'

async function openSettings(page: Page): Promise<void> {
	await page.goto('/?theme=dark#settings')
	await page.waitForSelector('[data-testid="settings-sections"], [data-testid="profiles-settings-tab"]')
}

// The nav is a column beside the section, not a row above it, and it stays
// put: the section scrolls under it rather than the whole screen moving.
test('Settings keeps its section beside a nav that stays put', async ({page}) => {
	await page.setViewportSize({width: 1920, height: 1080})
	await openSettings(page)

	const box = await page.evaluate(() => {
		const nav = document.querySelector('[data-testid="settings-sections"]')
		const scrollport = document.querySelector('[data-testid="settings-scrollport"]')
		const outer = document.querySelector('[data-testid="wizard-scrollport"]')
		if (!nav || !scrollport || !outer) return null
		const navRect = nav.getBoundingClientRect()
		const portRect = scrollport.getBoundingClientRect()
		const outerRect = outer.getBoundingClientRect()
		return {navWidth: Math.round(navRect.width), sideBySide: portRect.left >= navRect.right - 1, flushLeftPx: Math.round(navRect.left - outerRect.left), flushTopPx: Math.round(navRect.top - outerRect.top), flushBottomPx: Math.round(outerRect.bottom - navRect.bottom)}
	})
	expect(box).not.toBeNull()
	expect(box?.navWidth).toBe(248)
	expect(box?.sideBySide).toBe(true)
	expect(box?.flushLeftPx).toBe(0)
	expect(box?.flushTopPx).toBe(0)
	expect(box?.flushBottomPx).toBe(0)
})

// One section at a time: picking one marks it in the nav and puts its groups
// on screen, and the section that was showing goes away.
test('picking a section shows it alone and marks it', async ({page}) => {
	await page.setViewportSize({width: 1400, height: 900})
	await openSettings(page)

	await expect(page.getByTestId('app-preferences-section')).toBeVisible()

	await page.getByTestId('settings-sections-behavior').click()
	await expect(page.getByTestId('settings-sections-behavior')).toHaveAttribute('aria-current', 'page')
	await expect(page.getByTestId('behavior-settings-section')).toBeVisible()
	await expect(page.getByTestId('app-preferences-section')).toBeHidden()
})

// Every name in the nav reaches a section. A list that can point at nothing is
// worse than no list, and with ten of them that is easy to let happen.
test('every section in the nav has something to show', async ({page}) => {
	await page.setViewportSize({width: 1400, height: 900})
	await openSettings(page)

	const sections = ['appearance', 'downloads', 'network', 'playlists', 'cookies', 'explore', 'profiles', 'files', 'behavior', 'about']
	for (const section of sections) {
		await page.getByTestId(`settings-sections-${section}`).click()
		await expect(page.locator(`[data-settings-section="${section}"] .settings-group`).first()).toBeVisible()
	}
})

// A column of sections does not fit beside the body at this width, so the nav
// lies down into a row that scrolls. It must not simply go away: one section
// shows at a time, so losing the nav would strand the user in it.
test('at a narrow window the nav lies down and still reaches every section', async ({page}) => {
	await page.setViewportSize({width: 760, height: 900})
	await openSettings(page)

	const nav = page.getByTestId('settings-sections')
	const list = page.getByTestId('settings-sections-list')
	await expect(nav).toBeVisible()
	await expect(list).toBeVisible()
	expect(await list.evaluate(element => getComputedStyle(element).flexDirection)).toBe('row')

	await nav.getByTestId('settings-sections-cookies').click()
	await expect(page.getByTestId('settings-sections-cookies')).toHaveAttribute('aria-current', 'page')
	await expect(page.locator('[data-settings-section="cookies"] .settings-group').first()).toBeVisible()
})
