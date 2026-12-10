import {existsSync} from 'node:fs'
import {readFileSync} from 'node:fs'
import {describe, expect, it} from 'vite-plus/test'
import {LOCALES} from '../../readme-src/strings.mjs'

// Upstream rendered a per-locale hero banner from its own screenshots and shipped
// the result in build/banners. Those were its marketing art, so the fork dropped
// them; `bun run screenshots:readme && bun run build:readme:banners` rebuilds the
// set under this brand, and the content-addressing check below comes back with it.
describe('published README banners', () => {
	it('ships no banner art inherited from upstream', () => {
		expect(existsSync('build/banners')).toBe(false)
	})

	for (const locale of LOCALES) {
		it(`${locale.code} references no banner while none is built, and keeps its hero strings`, () => {
			const readme = readFileSync(locale.filename, 'utf8')
			expect(readme).not.toMatch(/<img src="[^"]*build\/banners\//)
			expect(locale.strings.hero_image_alt).toBeTruthy()
			expect(locale.strings.hero_banner_line1).toBeTruthy()
			expect(locale.strings.hero_banner_line2).toBeTruthy()
		})
	}
})
