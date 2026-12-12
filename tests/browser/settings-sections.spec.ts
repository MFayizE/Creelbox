import {expect, test} from '@playwright/test'
import type {Page} from '@playwright/test'

async function openSettings(page: Page): Promise<void> {
	await page.goto('/?theme=dark#settings')
	await page.waitForSelector('[data-testid="settings-sections"], [data-testid="profiles-settings-tab"]')
}

// The nav is a column beside the sections, not a row above them, and it stays
// put: the sections scroll under it rather than the whole screen moving.
test('Settings keeps its sections beside a nav that stays put', async ({page}) => {
	await page.setViewportSize({width: 1400, height: 900})
	await openSettings(page)

	const box = await page.evaluate(() => {
		const nav = document.querySelector('[data-testid="settings-sections"]')
		const scrollport = document.querySelector('[data-testid="settings-scrollport"]')
		if (!nav || !scrollport) return null
		const navRect = nav.getBoundingClientRect()
		const portRect = scrollport.getBoundingClientRect()
		return {navWidth: Math.round(navRect.width), sideBySide: portRect.left >= navRect.right - 1, scrolls: scrollport.scrollHeight > scrollport.clientHeight}
	})
	expect(box).not.toBeNull()
	expect(box?.navWidth).toBe(208)
	expect(box?.sideBySide).toBe(true)
	expect(box?.scrolls).toBe(true)
})

// Picking a section brings it to the top of the sections column; the nav then
// marks it, because the mark follows the scroll rather than the click.
test('picking a section brings it to the top and marks it', async ({page}) => {
	await page.setViewportSize({width: 1400, height: 900})
	await openSettings(page)

	await page.getByTestId('settings-sections-behavior').click()
	await expect(page.getByTestId('settings-sections-behavior')).toHaveAttribute('aria-current', 'page')

	// The scroll is smooth, so the section arrives over several frames.
	await expect
		.poll(async () =>
			page.evaluate(() => {
				const scrollport = document.querySelector('[data-testid="settings-scrollport"]')
				const section = document.querySelector('[data-testid="behavior-settings-section"]')
				if (!scrollport || !section) return null
				return Math.round(Math.abs(section.getBoundingClientRect().top - scrollport.getBoundingClientRect().top))
			})
		)
		.toBeLessThanOrEqual(2)
})

// Narrow enough and the nav folds away; every section is still there, each
// under its own heading, which is navigation enough at that width.
test('at a narrow window the nav folds and no section goes with it', async ({page}) => {
	await page.setViewportSize({width: 760, height: 900})
	await openSettings(page)

	await expect(page.getByTestId('settings-sections')).toBeHidden()
	for (const testId of ['app-preferences-section', 'input-settings-section', 'explore-settings', 'hotkey-section', 'behavior-settings-section']) {
		await expect(page.getByTestId(testId)).toBeAttached()
	}
})
