import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {describe, expect, it} from 'vite-plus/test'

const root = process.cwd()

describe('renderer startup shell', () => {
	it('ships a branded boot splash before the React app mounts', () => {
		const html = readFileSync(join(root, 'src/renderer/index.html'), 'utf8')

		expect(html).toContain('id="boot-splash"')
		expect(html).toContain('Creelbox')
		expect(html).toContain('Starting Creelbox')
		expect(html).not.toContain('Creelbox is warming up')
		expect(html).toContain('id="root"')
		expect(html.indexOf('id="boot-splash"')).toBeGreaterThanOrEqual(html.indexOf('id="root"'))
	})

	it('ships theme-aware boot splash styles before settings load', () => {
		const html = readFileSync(join(root, 'src/renderer/index.html'), 'utf8')

		expect(html).toContain('@media (prefers-color-scheme: light)')
		expect(html).toContain('color-scheme: light')
		expect(html).toContain('--boot-splash-bg')
		expect(html).toContain('--boot-splash-bar-track')
	})

	it('suppresses the static boot splash in browser-mock screen scenarios', () => {
		const html = readFileSync(join(root, 'src/renderer/index.html'), 'utf8')

		expect(html).toContain('data-app-mode="%MODE%"')
		expect(html).toContain("html[data-app-mode='browser-mock'] #boot-splash")
	})

	it('keeps the post-boot body background on the active app sky', () => {
		const css = readFileSync(join(root, 'src/renderer/src/styles.css'), 'utf8')

		const unlayeredBackgroundOverride = ':root,\nbody {\n\tbackground: var(--background);\n}'

		expect(css).toContain(unlayeredBackgroundOverride)
		expect(css.indexOf(unlayeredBackgroundOverride)).toBeLessThan(css.indexOf('@layer base'))
	})

	// The boot splash paints before anything is bundled, so an image here is
	// both a packaging risk (it has to be copied into `public/` by hand) and a
	// request standing between launch and the first frame. Text and CSS only.
	it('paints without loading an image', () => {
		const html = readFileSync(join(root, 'src/renderer/index.html'), 'utf8')
		const bootSplash = html.slice(html.indexOf('id="boot-splash"'))

		expect(bootSplash.slice(0, bootSplash.indexOf('</div>'))).not.toContain('<img')
	})
})
