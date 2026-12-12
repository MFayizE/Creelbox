import path from 'node:path'
import {existsSync} from 'node:fs'

/**
 * The window's icon file, or undefined when the platform supplies its own.
 *
 * A packaged Windows or macOS build wears the icon that electron-builder put
 * on the executable, and passing one here would do nothing. Everywhere else
 * the window asks for it: a dev run otherwise shows Electron's own mark in the
 * taskbar, and a packaged Linux build has only what the window names.
 */
export function resolveAppIconPath(env: Readonly<Record<string, string | undefined>> = process.env, platform: NodeJS.Platform = process.platform): string | undefined {
	const packaged = !env.ELECTRON_RENDERER_URL && Boolean(process.resourcesPath)
	if (packaged && platform !== 'linux') return undefined
	const file = packaged ? path.join(process.resourcesPath, 'icon.png') : path.join(import.meta.dirname, '../../build/icon.png')
	return existsSync(file) ? file : undefined
}
