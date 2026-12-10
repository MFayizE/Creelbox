import {describe, expect, it} from 'vite-plus/test'

import {exploreAdBlockPreloadPlugin, isExternalRuntimeImport, readRendererDevServerPort} from '../../electron.vite.config.js'

describe('electron.vite.config', () => {
	it('bundles npm dependencies while keeping electron and node builtins external', () => {
		expect(isExternalRuntimeImport('electron')).toBe(true)
		expect(isExternalRuntimeImport('electron/main')).toBe(true)
		expect(isExternalRuntimeImport('node:path')).toBe(true)
		expect(isExternalRuntimeImport('node:fs')).toBe(true)
		expect(isExternalRuntimeImport('path')).toBe(true)
		expect(isExternalRuntimeImport('@main/services/QueueService')).toBe(false)
		expect(isExternalRuntimeImport('@preload/api')).toBe(false)
		expect(isExternalRuntimeImport('@shared/types')).toBe(false)
		expect(isExternalRuntimeImport('./relative-module')).toBe(false)
		expect(isExternalRuntimeImport('make-fetch-happen')).toBe(false)
		expect(isExternalRuntimeImport('cacache')).toBe(false)
	})

	// Under electron-vite 5 the preload build externalized bare specifiers
	// through a predicate, so this one came back true. electron-vite 6 takes
	// `external` as an array, which can only assert externality and never
	// withdraw it, so preload is now inlined on the same terms as main. The
	// packaged output is what matters, and it holds a single `require("electron")`
	// either way — scripts/check-preload-bundle.ts is the guard.
	it('inlines an npm dependency for the preload build too', () => {
		expect(isExternalRuntimeImport('electron-log/main')).toBe(false)
	})

	// Regression: alias plugin rewrites `@shared/...` to an absolute path before
	// `external` is applied. On Windows that surfaces as `D:\\...` / `C:/...`.
	// Treating those as external left raw `require('D:\\a\\...')` calls in the
	// bundled preload, breaking every downstream machine (CI-built
	// v0.3.2-beta.6 portable failed with `module not found:
	// D:\\a\\Creelbox\\Creelbox\\src\\shared/ipc.js`). An entry added to
	// RUNTIME_EXTERNAL must never match one of these.
	it('treats absolute paths as internal', () => {
		expect(isExternalRuntimeImport('D:\\a\\Creelbox\\Creelbox\\src\\shared\\ipc.js')).toBe(false)
		expect(isExternalRuntimeImport('D:/a/Creelbox/Creelbox/src/shared/ipc.js')).toBe(false)
		expect(isExternalRuntimeImport('C:\\work\\creelbox\\src\\preload\\createPreloadApi.ts')).toBe(false)
		expect(isExternalRuntimeImport('/home/runner/work/Creelbox/src/main/index.ts')).toBe(false)
	})

	it('reads the renderer dev-server port from CREELBOX_RENDERER_PORT', () => {
		expect(readRendererDevServerPort({})).toBe(5173)
		expect(readRendererDevServerPort({CREELBOX_RENDERER_PORT: '23456'})).toBe(23_456)
		expect(() => readRendererDevServerPort({CREELBOX_RENDERER_PORT: 'abc'})).toThrow(/CREELBOX_RENDERER_PORT/)
		expect(() => readRendererDevServerPort({CREELBOX_RENDERER_PORT: '70000'})).toThrow(/CREELBOX_RENDERER_PORT/)
	})
})

// The Explore ad blocker's library resolves its preload from node_modules when
// it loads; the packaged app has none, so the build swaps that module and ships the preload itself.
describe('exploreAdBlockPreloadPlugin', () => {
	type Hook = (this: {emitFile: (file: {type: string; fileName: string; source: string}) => void}, ...args: unknown[]) => unknown
	const plugin = exploreAdBlockPreloadPlugin()
	const hook = (name: 'resolveId' | 'load' | 'generateBundle'): Hook => plugin[name] as unknown as Hook
	const noop = {emitFile: () => undefined}

	it("swaps the library's preload_path module, and only that one", () => {
		const importer = '/repo/node_modules/.bun/@ghostery+adblocker-electron@2.18.2/node_modules/@ghostery/adblocker-electron/dist/esm/index.js'
		const swapped = hook('resolveId').call(noop, './preload_path.js', importer)
		expect(swapped).toEqual(expect.any(String))
		expect(hook('resolveId').call(noop, './preload_path.js', 'C:\\repo\\node_modules\\@ghostery\\adblocker-electron\\dist\\esm\\index.js')).toBe(swapped)
		expect(hook('resolveId').call(noop, './preload_path.js', '/repo/src/main/index.ts')).toBeNull()
		expect(hook('resolveId').call(noop, './other.js', importer)).toBeNull()

		const code = String(hook('load').call(noop, swapped))
		expect(code).toContain('explore-adblock-preload.cjs')
		expect(code).not.toMatch(/createRequire|node_modules/)
	})

	it('emits the preload next to the main bundle, self-contained but for electron', () => {
		const emitted: {fileName: string; source: string}[] = []
		hook('generateBundle').call({emitFile: file => emitted.push(file)})
		expect(emitted.map(file => file.fileName)).toEqual(['explore-adblock-preload.cjs'])
		const requires = [...(emitted[0]?.source ?? '').matchAll(/require\(['"]([^'"]+)['"]\)/g)].map(match => match[1])
		expect(requires).toEqual(['electron'])
	})
})
