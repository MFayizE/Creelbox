import {test, expect} from '@playwright/test'
import {FEEDBACK_CONFIGURED} from '../../src/shared/constants.js'

// This fork ships no Tally forms of its own -- every form id in feedbackForms
// is empty -- so the nudge, like the feedback button, never appears and none of
// this can run. It is skipped rather than deleted: the code behind it is intact
// and these tests come straight back when a form is configured.
test.skip(!FEEDBACK_CONFIGURED, 'no feedback form is configured in this fork')

// Uses the renderer dev server in explicit browser-mock mode.
// NUDGE_DELAY_MS is overridden via window before page load so the nudge
// appears after 200ms instead of 45s.

// 1_200ms, not 200: warm-up and the splash can take longer than that to clear,
// and the first test asserts the nudge is still down once they have. At 200 the
// nudge was always already up by then, so every test in this file failed.
test.beforeEach(async ({page}) => {
	// Inject override before any scripts run
	await page.addInitScript(() => {
		;(window as unknown as Record<string, unknown>).__NUDGE_DELAY_MS = 1_200
	})
	await page.goto('/')
	// Wait for splash / init to clear
	await page.waitForSelector('[data-testid="app-root"]')
})

test('feedback nudge appears after delay and shows its message', async ({page}) => {
	// Should not exist yet
	await expect(page.getByTestId('feedback-nudge')).not.toBeVisible()

	// Wait for the 200ms delay + animation
	await page.waitForSelector('[data-testid="feedback-nudge"]', {timeout: 6_000})

	await expect(page.getByTestId('feedback-nudge')).toBeVisible()
	await expect(page.getByTestId('feedback-nudge')).toContainText('Enjoying Creelbox')

	await page.screenshot({path: 'tests/browser/screenshots/nudge-visible.png', fullPage: false})
})

test('the rail Settings destination pulses while the nudge is shown', async ({page}) => {
	await page.waitForSelector('[data-testid="feedback-nudge"]', {timeout: 6_000})

	// Feedback moved into Settings with the rest of the old footer's controls,
	// so Settings is what the nudge points at and what pulses.
	await expect(page.getByTestId('home-tab-settings')).toHaveClass(/feedback-btn-nudging/)
})

test('visual screenshot — nudge beside the rail', async ({page}) => {
	await page.waitForSelector('[data-testid="feedback-nudge"]', {timeout: 6_000})

	// Zoom into the rail for a pixel-level check
	const rail = page.getByTestId('console-rail')
	const box = await rail.boundingBox()
	if (box) {
		await page.screenshot({path: 'tests/browser/screenshots/nudge-rail-zoom.png', clip: {x: box.x, y: box.y, width: Math.min(box.width + 360, 800), height: box.height}})
	}

	await expect(page.getByTestId('feedback-nudge')).toBeVisible()
})

test('hovering Settings while the nudge is up opens no hint over it', async ({page}) => {
	await page.waitForSelector('[data-testid="feedback-nudge"]', {timeout: 6_000})
	// The nudging button moves, so a hint could open and close again under the
	// pointer: record every hover hint that appears, not just the last state.
	await page.evaluate(() => {
		const seen: string[] = []
		;(window as unknown as {__hintsSeen: string[]}).__hintsSeen = seen
		new MutationObserver(() => {
			for (const tip of document.querySelectorAll('[data-slot="tooltip-content"]:not([data-testid="style-hint"])')) seen.push(tip.textContent ?? '')
		}).observe(document.body, {childList: true, subtree: true})
	})
	await page.getByTestId('home-tab-settings').hover()
	await page.waitForTimeout(800)
	expect(await page.evaluate(() => (window as unknown as {__hintsSeen: string[]}).__hintsSeen)).toEqual([])
	await expect(page.getByTestId('feedback-nudge')).toBeVisible()
})
