import {describe, expect, it} from 'vite-plus/test'
import {cleanDeckPasteText, dropUrlFromBatchText} from '@renderer/components/wizard/urlDeckHelpers.js'

describe('urlDeckHelpers', () => {
	it('cleans tracking parameters across multi-line pasted links while preserving line breaks', () => {
		const raw = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&si=track123\nhttps://www.youtube.com/watch?v=9bZkp7q19f0&pp=ygU'
		const cleaned = cleanDeckPasteText(raw)
		expect(cleaned).toBe('https://www.youtube.com/watch?v=dQw4w9WgXcQ\nhttps://www.youtube.com/watch?v=9bZkp7q19f0')
	})

	it('drops matching batch URLs even when the raw line includes tracking params', () => {
		const raw = 'https://www.youtube.com/watch?v=one11111111&si=foo\nhttps://www.youtube.com/watch?v=two22222222'
		expect(dropUrlFromBatchText(raw, 'https://www.youtube.com/watch?v=one11111111')).toBe('https://www.youtube.com/watch?v=two22222222')
	})
})
