import {readdirSync, readFileSync} from 'node:fs'
import path from 'node:path'
import {describe, expect, it} from 'vite-plus/test'
import {UI_STYLES} from '@shared/schemas.js'
import {BASE_STYLE, resolveEffectiveStyle, STYLES} from '../../src/renderer/src/styles/registry.js'

const RENDERER = path.resolve(__dirname, '../../src/renderer/src')
const STYLES_DIR = path.join(RENDERER, 'styles')

function walkFiles(dir: string, accept: (file: string) => boolean): string[] {
	return readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
		const full = path.join(dir, entry.name)
		if (entry.isDirectory()) return walkFiles(full, accept)
		return accept(full) ? [full] : []
	})
}

describe('style registry', () => {
	it('registers every style in the enum', () => {
		expect(Object.keys(STYLES).sort()).toEqual([...UI_STYLES].sort())
	})

	it('has a base style that never needs a backdrop', () => {
		expect(STYLES[BASE_STYLE].backdrop).toBeNull()
	})

	// Both of these moved here from style-contract.test.ts. They are claims about
	// the registry -- that each registered style has a sheet, and that no renderer
	// code names a style id -- so they belong with it and retire with it. The
	// contract test now reads the stylesheets alone and outlives the registry.
	it('has one stylesheet per registered style and nothing else', () => {
		const sheets = readdirSync(STYLES_DIR)
			.filter(name => name.endsWith('.css'))
			.map(name => name.replace(/\.css$/, ''))
		expect(sheets.sort()).toEqual([...UI_STYLES].sort())
	})

	it('never compares against a style id in renderer code outside the registry', () => {
		const idLiteral = new RegExp(`['"\`](${UI_STYLES.join('|')})['"\`]`)
		const offenders = walkFiles(RENDERER, file => /\.(ts|tsx)$/.test(file) && file !== path.join(STYLES_DIR, 'registry.ts')).filter(file => idLiteral.test(readFileSync(file, 'utf8')))
		expect(offenders.map(file => path.relative(RENDERER, file))).toEqual([])
	})

	it('gives every backdrop style a scene for both color schemes', () => {
		for (const style of UI_STYLES) {
			const backdrop = STYLES[style].backdrop
			if (!backdrop) continue
			expect(backdrop.light.id).toBeTruthy()
			expect(backdrop.dark.id).toBeTruthy()
		}
	})
})

describe('resolveEffectiveStyle', () => {
	const backdropStyle = UI_STYLES.find(style => STYLES[style].backdrop !== null)
	if (!backdropStyle) throw new Error('expected a style with a backdrop')

	it('keeps a style that needs no backdrop whatever the GPU says', () => {
		for (const availability of ['unknown', 'available', 'blocked'] as const) {
			expect(resolveEffectiveStyle(BASE_STYLE, availability)).toBe(BASE_STYLE)
		}
	})

	it('keeps a backdrop style while hardware WebGL is available', () => {
		expect(resolveEffectiveStyle(backdropStyle, 'available')).toBe(backdropStyle)
	})

	it('keeps a backdrop style while availability is not known yet, so startup does not flash the base style', () => {
		expect(resolveEffectiveStyle(backdropStyle, 'unknown')).toBe(backdropStyle)
	})

	it('falls back to the base style when hardware WebGL is blocked', () => {
		expect(resolveEffectiveStyle(backdropStyle, 'blocked')).toBe(BASE_STYLE)
	})
})
