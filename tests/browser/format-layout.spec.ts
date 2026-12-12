import {expect, test} from '@playwright/test'
import type {Page} from '@playwright/test'

interface FormatBox {
	hasScrollArea: boolean
	pageScrolls: boolean
	pageScrollsSideways: boolean
	tablesPastEdge: number
}

async function openFormats(page: Page, scenario: string): Promise<void> {
	await page.goto(`/?scenario=${scenario}&mockStep=formats&theme=light&style=minimal`)
	await page.waitForSelector('[data-testid="step-formats"] [data-format-row]')
}

async function formatBox(page: Page): Promise<FormatBox | null> {
	return page.evaluate(() => {
		const step = document.querySelector('[data-testid="step-formats"]')
		const panel = document.querySelector('[data-testid="wizard-panel"]')?.parentElement
		if (!step || !panel) return null
		const edge = panel.getBoundingClientRect().right
		// A format table scrolls sideways inside itself when a window is too
		// narrow for its columns; what it must never do is reach past the panel
		// and make the whole screen scroll.
		const tables = [...step.querySelectorAll('[data-slot="table-container"]')]
		return {hasScrollArea: step.querySelector('[data-slot="scroll-area"]') !== null, pageScrolls: panel.scrollHeight > panel.clientHeight, pageScrollsSideways: panel.scrollWidth > panel.clientWidth, tablesPastEdge: tables.filter(table => table.getBoundingClientRect().right > edge + 0.5).length}
	})
}

// The lists are as tall as their streams: no box of their own scrolls ahead of
// time, and the default window holds a whole video table with room to spare.
test('in Audio mode the list grows with its streams instead of scrolling inside a box', async ({page}) => {
	await page.setViewportSize({width: 1024, height: 860})
	await openFormats(page, 'single-normal')
	await page.getByRole('button', {name: 'Audio only', exact: true}).click()

	const box = await formatBox(page)
	expect(box).not.toBeNull()
	expect(box?.hasScrollArea).toBe(false)
	expect(box?.pageScrolls).toBe(false)
})

// The narrowest window keeps the table inside the panel: a column it cannot fit
// scrolls within the table's own box, never by dragging the whole screen along.
test('at the minimum window, the format table stays inside the panel', async ({page}) => {
	await page.setViewportSize({width: 720, height: 760})
	await openFormats(page, 'single-codec-mix')

	const box = await formatBox(page)
	expect(box).not.toBeNull()
	expect(box?.pageScrollsSideways).toBe(false)
	expect(box?.tablesPastEdge).toBe(0)
})

test('the Review format strip centres its thumbnail instead of treating it as a card cover', async ({page}) => {
	await page.goto('/?scenario=single-normal&mockStep=confirm&theme=dark')
	await page.waitForSelector('[data-testid="review-format-strip"]')

	const gaps = await page.evaluate(() => {
		const strip = document.querySelector('[data-testid="review-format-strip"]')
		const thumb = strip?.querySelector('img')
		if (!strip || !thumb) return null
		const outer = strip.getBoundingClientRect()
		const inner = thumb.getBoundingClientRect()
		return {top: inner.top - outer.top, bottom: outer.bottom - inner.bottom}
	})
	expect(gaps).not.toBeNull()
	expect(gaps?.top).toBeGreaterThan(4)
	expect(Math.abs((gaps?.top ?? 0) - (gaps?.bottom ?? 0))).toBeLessThanOrEqual(1)
})

// The subtitle picker sits in a padded Review row as well as on the Format
// screen: its divider, group labels and rows share one content edge, and each
// group label sits closer to its own rows than to the group above it.
for (const scenario of ['single-review-subtitles', 'single-subtitles-kind']) {
	test(`the subtitle picker keeps one content edge and groups its labels (${scenario})`, async ({page}) => {
		await page.setViewportSize({width: 1024, height: 860})
		await page.goto(`/?scenario=${scenario}&theme=dark`)
		await page.waitForSelector('[data-testid="subtitle-fields"] [data-slot="field-label"]')

		const box = await page.evaluate(() => {
			const fields = document.querySelector('[data-testid="subtitle-fields"]')
			const search = fields?.querySelector('[data-slot="input-group"]')
			const separator = fields?.querySelector('[data-slot="separator"]')
			if (!fields || !search || !separator) return null
			const edge = search.getBoundingClientRect()
			const line = separator.getBoundingClientRect()
			const list = search.nextElementSibling
			if (!list) return null
			// Gaps run from text to text: padding inside the label's box counts as gap.
			const groups = [...list.children].flatMap(group => {
				const label = group.querySelector('[data-slot="section-label"]')
				const firstRow = group.querySelector('[data-slot="field-label"]')
				if (!label || !firstRow) return []
				const {paddingTop, paddingBottom} = getComputedStyle(label)
				const text = label.getBoundingClientRect()
				const above = group.previousElementSibling?.getBoundingClientRect().bottom ?? edge.bottom
				return [{labelLeft: text.left + parseFloat(getComputedStyle(label).paddingLeft), gapAbove: text.top + parseFloat(paddingTop) - above, gapBelow: firstRow.getBoundingClientRect().top - text.bottom + parseFloat(paddingBottom)}]
			})
			return {left: edge.left, right: edge.right, lineLeft: line.left, lineRight: line.right, groups}
		})
		expect(box).not.toBeNull()
		expect(Math.abs((box?.lineLeft ?? 0) - (box?.left ?? 0))).toBeLessThanOrEqual(1)
		expect(Math.abs((box?.lineRight ?? 0) - (box?.right ?? 0))).toBeLessThanOrEqual(1)
		expect(box?.groups.length).toBe(2)
		for (const group of box?.groups ?? []) {
			expect(Math.abs(group.labelLeft - (box?.left ?? 0))).toBeLessThanOrEqual(1)
			expect(group.gapBelow).toBeLessThan(group.gapAbove)
		}
	})
}
