import {expect, test} from '@playwright/test'
import type {Page} from '@playwright/test'
import {SUPPORTED_LANGS} from '../../src/shared/i18n/index.js'

// What the old footer-layout spec guarded, moved to the chassis that replaced
// it. The Console frames every screen the same way: a rail down the left edge,
// a top bar across the work column, and a status strip along the bottom. The
// rail is icon-only and so cannot clip its labels, but the frame still has to
// hold together at the minimum window in every locale -- the strip's text is
// the part that varies by language, and it is the part that can overflow.

const MIN_WINDOW = {width: 720, height: 760}
const DEFAULT_WINDOW = {width: 1024, height: 860}

async function openConsole(page: Page, locale: string, viewport: {width: number; height: number}): Promise<void> {
	await page.setViewportSize(viewport)
	await page.goto(`/?scenario=settings&locale=${locale}&theme=dark`)
	await page.waitForSelector('[data-testid="console-rail"]', {timeout: 15_000})
	await page.waitForFunction(expected => document.documentElement.lang === expected, locale, {timeout: 15_000})
	await page.evaluate(async () => document.fonts.ready)
}

// Chassis parts that spill past the window, in px past the edge they cross.
async function spillingParts(page: Page): Promise<{label: string; spillPx: number}[]> {
	return page.evaluate(() => {
		const ids = ['console-rail', 'console-top-bar', 'console-status-strip']
		return ids.flatMap(id => {
			const part = document.querySelector<HTMLElement>(`[data-testid="${id}"]`)
			if (!part) return [{label: `${id} missing`, spillPx: 0}]
			const rect = part.getBoundingClientRect()
			const spillPx = Math.round(Math.max(rect.right - window.innerWidth, rect.bottom - window.innerHeight, -rect.left, -rect.top))
			return spillPx > 1 ? [{label: id, spillPx}] : []
		})
	})
}

for (const locale of SUPPORTED_LANGS) {
	test(`[min-window][${locale}] the console frame stays inside the window`, async ({page}) => {
		await openConsole(page, locale, MIN_WINDOW)
		await expect.poll(() => spillingParts(page)).toEqual([])
	})
}

test('the rail runs the full height beside the work column, with the strip under it', async ({page}) => {
	await openConsole(page, 'en', DEFAULT_WINDOW)

	const geometry = await page.evaluate(() => {
		const box = (id: string): {x: number; y: number; w: number; h: number} => {
			const rect = document.querySelector<HTMLElement>(`[data-testid="${id}"]`)!.getBoundingClientRect()
			return {x: Math.round(rect.x), y: Math.round(rect.y), w: Math.round(rect.width), h: Math.round(rect.height)}
		}
		return {rail: box('console-rail'), top: box('console-top-bar'), strip: box('console-status-strip'), work: box('console-work')}
	})

	// The rail reaches the bottom: the regression that put a gap under it.
	expect(geometry.rail.y + geometry.rail.h).toBe(geometry.work.y + geometry.work.h)
	// The work column starts where the rail ends, and nothing overlaps it.
	expect(geometry.work.x).toBe(geometry.rail.x + geometry.rail.w)
	expect(geometry.top.x).toBeGreaterThanOrEqual(geometry.work.x)
	// The strip is the bottom edge of the work column, below the top bar.
	expect(geometry.strip.y).toBeGreaterThan(geometry.top.y + geometry.top.h)
	expect(geometry.strip.y + geometry.strip.h).toBe(geometry.work.y + geometry.work.h)
})

test('the frame stays on every destination, the wizard included', async ({page}) => {
	await openConsole(page, 'en', DEFAULT_WINDOW)

	for (const destination of ['download', 'explore', 'queue', 'profiles', 'settings']) {
		await page.getByTestId(`home-tab-${destination}`).click()
		await expect(page.getByTestId('console-rail')).toBeVisible()
		await expect(page.getByTestId('console-top-bar')).toBeVisible()
		await expect(page.getByTestId('console-status-strip')).toBeVisible()
	}
})
