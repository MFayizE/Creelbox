import {createHash} from 'node:crypto'
import {mkdtemp, rm, mkdir, writeFile} from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import {afterEach, describe, expect, it} from 'vite-plus/test'
import {canSelfUpdateMacBundle, installMacZipUpdate, macUpdateInfoSchema, resolveMacAppBundlePath, resolveMacZipUrl, selectMacZipFile, verifyBase64Sha512} from '@main/services/updater/MacSelfUpdater.js'

const TEMP_DIRS: string[] = []

afterEach(async () => {
	while (TEMP_DIRS.length > 0) {
		const dir = TEMP_DIRS.pop()!
		await rm(dir, {recursive: true, force: true})
	}
})

describe('MacSelfUpdater helpers', () => {
	it('resolves the enclosing .app bundle from an executable path', () => {
		expect(resolveMacAppBundlePath('/Applications/Creelbox.app/Contents/MacOS/Creelbox')).toBe('/Applications/Creelbox.app')
		expect(resolveMacAppBundlePath('/Users/test/Applications/Creelbox.app/Contents/MacOS/Creelbox')).toBe('/Users/test/Applications/Creelbox.app')
		expect(resolveMacAppBundlePath('/usr/local/bin/creelbox')).toBeNull()
	})

	it('rejects DMG /Volumes and App Translocation mounts as non-writable', async () => {
		await expect(canSelfUpdateMacBundle('/Volumes/Creelbox Installer/Creelbox.app/Contents/MacOS/Creelbox', 'darwin')).resolves.toBe(false)
		await expect(canSelfUpdateMacBundle('/private/var/folders/xx/AppTranslocation/Creelbox.app/Contents/MacOS/Creelbox', 'darwin')).resolves.toBe(false)
		await expect(canSelfUpdateMacBundle('/Applications/Creelbox.app/Contents/MacOS/Creelbox', 'win32')).resolves.toBe(false)
	})

	it('detects a writable local .app directory on darwin', async () => {
		const root = await mkdtemp(path.join(os.tmpdir(), 'creelbox-mac-test-'))
		TEMP_DIRS.push(root)
		// Force a non-/tmp path test? Note POSIX `/tmp/` prefix is guarded as translocation;
		// simulate a normal non-translocated path only if root does not start with `/tmp/`.
		const bundleMac = path.join(root, 'Creelbox.app', 'Contents', 'MacOS', 'Creelbox')
		await mkdir(path.dirname(bundleMac), {recursive: true})
		await writeFile(bundleMac, '')

		const expected = !root.startsWith('/tmp/') && !root.startsWith('/private/var/folders/')
		await expect(canSelfUpdateMacBundle(bundleMac.split(path.sep).join('/'), 'darwin')).resolves.toBe(expected)
	})

	it('validates external UpdateInfo metadata at trust transition', () => {
		expect(macUpdateInfoSchema.safeParse({version: '1.0.1', files: [{url: 'Creelbox-mac-arm64.zip', sha512: 'abc'}]}).success).toBe(true)
		expect(macUpdateInfoSchema.safeParse({version: '1.0.1', files: []}).success).toBe(false)
		expect(macUpdateInfoSchema.safeParse(null).success).toBe(false)
	})

	it('selects matching arm64 or x64 ZIP and rejects unsafe relative paths', () => {
		const files = [
			{url: 'Creelbox-mac-arm64.dmg', sha512: 'dmg-arm'},
			{url: 'Creelbox-mac-x64.zip', sha512: 'zip-x64'},
			{url: 'Creelbox-mac-arm64.zip', sha512: 'zip-arm'},
			{url: '../escape.zip', sha512: 'bad'}
		]
		expect(selectMacZipFile(files, 'arm64')?.url).toBe('Creelbox-mac-arm64.zip')
		expect(selectMacZipFile(files, 'x64')?.url).toBe('Creelbox-mac-x64.zip')
		expect(() => resolveMacZipUrl({provider: 'github', owner: 'MFayizE', repo: 'Creelbox', channel: 'latest'}, '1.0.1', '../escape.zip')).toThrow(/unsafe/i)
	})

	it('builds GitHub and loopback feed URLs accurately', () => {
		expect(resolveMacZipUrl({provider: 'github', owner: 'MFayizE', repo: 'Creelbox', channel: 'latest'}, '1.0.1', 'Creelbox-mac-arm64.zip')).toBe('https://github.com/MFayizE/Creelbox/releases/download/v1.0.1/Creelbox-mac-arm64.zip')
		expect(resolveMacZipUrl({provider: 'generic', url: 'http://127.0.0.1:8765', channel: 'latest'}, '1.0.1', 'Creelbox-mac-arm64.zip')).toBe('http://127.0.0.1:8765/Creelbox-mac-arm64.zip')
	})

	it('verifies base64 SHA-512 hashes with timing-safe comparison', () => {
		const payload = Buffer.from('creelbox-zip-bytes')
		const digest = createHash('sha512').update(payload).digest('base64')
		expect(verifyBase64Sha512(digest, digest)).toBe(true)
		expect(verifyBase64Sha512(digest, 'invalid-digest')).toBe(false)
	})

	it('rejects install cleanly if metadata lacks macOS update files', async () => {
		await expect(installMacZipUpdate({feed: {provider: 'github', owner: 'MFayizE', repo: 'Creelbox', channel: 'latest'}, updateInfo: {version: '1.0.1'}})).rejects.toThrow(/metadata/i)
	})
})
