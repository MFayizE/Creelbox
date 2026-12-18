import {cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react'
import {afterEach, beforeEach, describe, expect, it, vi} from 'vite-plus/test'

vi.mock('@capacitor/core', () => ({
	Capacitor: {isNativePlatform: () => false, getPlatform: () => 'web'},
	registerPlugin: () => ({
		addListener: vi.fn().mockResolvedValue({remove: vi.fn()}),
		getNetworkInfo: vi.fn().mockResolvedValue({connected: true, metered: false, type: 'wifi'}),
		getDeviceAbi: vi.fn().mockResolvedValue({abi: 'arm64-v8a'}),
		getEngineVersion: vi.fn().mockResolvedValue({version: '2026.03.17', pythonVersion: '3.11'}),
		getTempCacheStats: vi.fn().mockResolvedValue({bytes: 1024 * 1024 * 12, mb: 12, files: 3}),
		clearTempCache: vi.fn().mockResolvedValue({clearedBytes: 1024 * 1024 * 12}),
		probe: vi.fn().mockResolvedValue({ok: true, title: 'Sample Video', thumbnail: '', duration: 120}),
		startDownload: vi.fn().mockResolvedValue({ok: true}),
		cancelDownload: vi.fn().mockResolvedValue({ok: true}),
		setBounds: vi.fn().mockResolvedValue({ok: true}),
		hide: vi.fn().mockResolvedValue({ok: true}),
		navigate: vi.fn().mockResolvedValue({ok: true}),
		setAdBlock: vi.fn().mockResolvedValue({ok: true})
	})
}))

vi.mock('@capacitor/network', () => ({Network: {getStatus: vi.fn().mockResolvedValue({connected: true, connectionType: 'wifi'}), addListener: vi.fn().mockResolvedValue({remove: vi.fn()})}}))

vi.mock('@capacitor/haptics', () => ({Haptics: {impact: vi.fn().mockResolvedValue(undefined), notification: vi.fn().mockResolvedValue(undefined)}, ImpactStyle: {Light: 'LIGHT', Medium: 'MEDIUM', Heavy: 'HEAVY'}, NotificationType: {Success: 'SUCCESS', Warning: 'WARNING', Error: 'ERROR'}}))

vi.mock('@capacitor/app', () => ({App: {addListener: vi.fn().mockResolvedValue({remove: vi.fn()})}}))

import {AndroidApp} from '../src/AndroidApp.js'
import {createNativeAndroidUpdater} from '../src/bridge/androidUpdater.js'
import {installAndroidBridge} from '../src/bridge/installAndroidBridge.js'

describe('Creelbox for Android smoke tests', () => {
	beforeEach(() => {
		localStorage.clear()
		localStorage.setItem('creelbox.android.onboarded.v1', '1')
		delete (window as {appApi?: unknown}).appApi
	})

	afterEach(() => {
		cleanup()
		vi.restoreAllMocks()
	})

	it('installs the complete window.appApi bridge and persists settings', async () => {
		installAndroidBridge()
		expect(window.appApi).toBeDefined()

		const settingsRes = await window.appApi.settings.get()
		expect(settingsRes.ok).toBe(true)

		const updateRes = await window.appApi.settings.update({common: {clipboardAutoDownload: true}})
		expect(updateRes.ok).toBe(true)
		if (updateRes.ok) {
			expect(updateRes.data.common.clipboardAutoDownload).toBe(true)
		}

		const queueRes = await window.appApi.queue.cmd.getSnapshot()
		expect(queueRes.ok).toBe(true)
		if (queueRes.ok) {
			expect(Array.isArray(queueRes.data.items)).toBe(true)
		}
	})

	it('matches ABI-specific APK assets and compares android-v* semver in androidUpdater', async () => {
		const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(
				JSON.stringify({
					tag_name: 'android-v0.2.0',
					html_url: 'https://github.com/MFayizE/creelbox/releases/tag/android-v0.2.0',
					assets: [
						{name: 'creelbox-android-0.2.0-x86_64.apk', browser_download_url: 'https://example.test/x86_64.apk'},
						{name: 'creelbox-android-0.2.0-arm64-v8a.apk', browser_download_url: 'https://example.test/arm64.apk'},
						{name: 'creelbox-android-0.2.0-universal.apk', browser_download_url: 'https://example.test/universal.apk'}
					]
				}),
				{status: 200, headers: {'Content-Type': 'application/json'}}
			)
		)

		const updater = createNativeAndroidUpdater('0.1.0')
		const state = await updater.check()
		expect(fetchSpy).toHaveBeenCalledTimes(1)
		expect(state.kind).toBe('available')
		if (state.kind === 'available') {
			expect(state.info.version).toBe('0.2.0')
		}

		fetchSpy.mockResolvedValueOnce(new Response(JSON.stringify({tag_name: 'android-v0.1.0', html_url: 'https://github.com/MFayizE/creelbox/releases/tag/android-v0.1.0', assets: []}), {status: 200, headers: {'Content-Type': 'application/json'}}))
		const upToDate = await updater.check()
		expect(upToDate.kind).toBe('upToDate')
	})

	it('renders AndroidApp shell, switches bottom tabs, opens Profiles + New, and opens Settings', async () => {
		installAndroidBridge()
		render(<AndroidApp />)

		await waitFor(() => {
			expect(screen.getByRole('button', {name: /^Pull$/i})).toBeTruthy()
		})

		fireEvent.click(screen.getByRole('button', {name: /^Downloads$/i}))
		await waitFor(() => {
			expect(screen.getByLabelText(/Search downloads/i)).toBeTruthy()
		})

		fireEvent.click(screen.getByRole('button', {name: /^Profiles$/i}))
		await waitFor(() => {
			expect(screen.getByRole('button', {name: /^New$/i})).toBeTruthy()
		})

		fireEvent.click(screen.getByLabelText(/Open Settings/i))
		await waitFor(() => {
			expect(screen.getByPlaceholderText(/Search settings/i)).toBeTruthy()
		})
	})
})
