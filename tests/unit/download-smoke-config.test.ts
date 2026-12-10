import {describe, expect, it} from 'vite-plus/test'
import {applyDownloadSmokeOverrides, readDownloadSmokeConfig, type DownloadSmokeConfig} from '@main/downloadSmokeConfig.js'
import {defaultAppSettings} from '@shared/constants.js'
import type {AppSettings} from '@shared/types.js'

const URL = 'https://www.youtube.com/watch?v=z1NNgSu8hTI'

describe('readDownloadSmokeConfig', () => {
	it('returns null unless CREELBOX_SMOKE_KIND=download', () => {
		expect(readDownloadSmokeConfig({CREELBOX_SMOKE_URL: URL})).toBeNull()
	})

	it('defaults every override to settings/production', () => {
		expect(readDownloadSmokeConfig({CREELBOX_SMOKE_KIND: 'download', CREELBOX_SMOKE_URL: URL})).toEqual({ok: true, config: {url: URL, cookies: {kind: 'settings'}, proxy: {kind: 'settings'}, profileId: null, youtubePlayerClients: null, poToken: true, verbose: false, timeoutMs: 180_000}})
	})

	it('parses every override', () => {
		const result = readDownloadSmokeConfig({
			CREELBOX_SMOKE_KIND: 'download',
			CREELBOX_SMOKE_URL: URL,
			CREELBOX_SMOKE_COOKIES: 'browser:firefox',
			CREELBOX_SMOKE_PROXY: 'http://127.0.0.1:10808',
			CREELBOX_SMOKE_PROFILE: 'balanced',
			CREELBOX_SMOKE_PLAYER_CLIENTS: 'default, web_embedded',
			CREELBOX_SMOKE_TIMEOUT_MS: '60000',
			CREELBOX_SMOKE_PO_TOKEN: 'off',
			CREELBOX_SMOKE_VERBOSE: '1'
		})
		expect(result).toEqual({ok: true, config: {url: URL, cookies: {kind: 'browser', browser: 'firefox'}, proxy: {kind: 'url', url: 'http://127.0.0.1:10808'}, profileId: 'balanced', youtubePlayerClients: ['default', 'web_embedded'], poToken: false, verbose: true, timeoutMs: 60_000}})
	})

	it('maps player clients "none" to an empty list and cookies file: to a path', () => {
		const result = readDownloadSmokeConfig({CREELBOX_SMOKE_KIND: 'download', CREELBOX_SMOKE_URL: URL, CREELBOX_SMOKE_PLAYER_CLIENTS: 'none', CREELBOX_SMOKE_COOKIES: 'file:C:\\cookies.txt', CREELBOX_SMOKE_PROXY: 'off'})
		expect(result).toMatchObject({ok: true, config: {youtubePlayerClients: [], cookies: {kind: 'file', path: 'C:\\cookies.txt'}, proxy: {kind: 'off'}}})
	})

	it.each([
		[{}, /CREELBOX_SMOKE_URL/],
		[{CREELBOX_SMOKE_URL: 'https://vimeo.com/1'}, /YouTube/],
		[{CREELBOX_SMOKE_URL: URL, CREELBOX_SMOKE_COOKIES: 'browser:netscape'}, /CREELBOX_SMOKE_COOKIES/],
		[{CREELBOX_SMOKE_URL: URL, CREELBOX_SMOKE_COOKIES: 'file:'}, /CREELBOX_SMOKE_COOKIES/],
		[{CREELBOX_SMOKE_URL: URL, CREELBOX_SMOKE_PLAYER_CLIENTS: ' , '}, /CREELBOX_SMOKE_PLAYER_CLIENTS/],
		[{CREELBOX_SMOKE_URL: URL, CREELBOX_SMOKE_PO_TOKEN: 'maybe'}, /CREELBOX_SMOKE_PO_TOKEN/],
		[{CREELBOX_SMOKE_URL: URL, CREELBOX_SMOKE_VERBOSE: 'yes'}, /CREELBOX_SMOKE_VERBOSE/],
		[{CREELBOX_SMOKE_URL: URL, CREELBOX_SMOKE_TIMEOUT_MS: '-5'}, /CREELBOX_SMOKE_TIMEOUT_MS/],
		[{CREELBOX_SMOKE_URL: URL, CREELBOX_SMOKE_TIMEOUT_MS: '2147483648'}, /CREELBOX_SMOKE_TIMEOUT_MS/]
	])('rejects invalid input %#', (env, message) => {
		const result = readDownloadSmokeConfig({CREELBOX_SMOKE_KIND: 'download', ...env})
		expect(result?.ok).toBe(false)
		if (result && !result.ok) expect(result.error).toMatch(message)
	})
})

describe('applyDownloadSmokeOverrides', () => {
	const defaults = defaultAppSettings('/downloads')
	const base: AppSettings = {...defaults, common: {...defaults.common, cookiesMode: 'file', cookiesPath: '/c.txt', cookiesBrowser: 'chrome', proxyUrl: 'http://p:1'}}
	const cfg = (patch: Partial<DownloadSmokeConfig>): DownloadSmokeConfig => ({url: URL, cookies: {kind: 'settings'}, proxy: {kind: 'settings'}, profileId: null, youtubePlayerClients: null, poToken: true, verbose: false, timeoutMs: 1, ...patch})

	it('leaves settings untouched when nothing is overridden', () => {
		expect(applyDownloadSmokeOverrides(base, cfg({}))).toEqual(base)
	})

	it('applies cookies and proxy overrides without mutating the input', () => {
		const out = applyDownloadSmokeOverrides(base, cfg({cookies: {kind: 'browser', browser: 'firefox'}, proxy: {kind: 'off'}}))
		expect(out.common).toMatchObject({cookiesMode: 'browser', cookiesBrowser: 'firefox', proxyUrl: ''})
		expect(base.common.cookiesMode).toBe('file')
	})

	it("a browser override reads that browser's default profile, not a saved folder", () => {
		const withProfile: AppSettings = {...base, common: {...base.common, cookiesMode: 'browser', cookiesBrowser: 'chromium', cookiesBrowserProfile: '/home/u/.config/net.imput.helium'}}
		expect(applyDownloadSmokeOverrides(withProfile, cfg({cookies: {kind: 'browser', browser: 'firefox'}})).common.cookiesBrowserProfile).toBeUndefined()
	})

	it('maps cookies off and a cookies file', () => {
		expect(applyDownloadSmokeOverrides(base, cfg({cookies: {kind: 'off'}})).common.cookiesMode).toBe('off')
		expect(applyDownloadSmokeOverrides(base, cfg({cookies: {kind: 'file', path: '/other.txt'}, proxy: {kind: 'url', url: 'http://q:2'}})).common).toMatchObject({cookiesMode: 'file', cookiesPath: '/other.txt', proxyUrl: 'http://q:2'})
	})
})
