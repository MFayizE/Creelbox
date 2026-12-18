import {ok} from '@shared/result.js'
import {installBrowserMock} from '@renderer/browserMock.js'
import type {SharedIntentPayload} from './insetsPlugin.js'

declare const __CREELBOX_ANDROID_VERSION__: string

const openedLinkListeners = new Set<(url: string) => void>()
const pendingIncomingUrls: string[] = []

export function dispatchIncomingAndroidUrl(payload: SharedIntentPayload): void {
	const raw = payload.url.trim()
	if (!raw) return
	if (openedLinkListeners.size === 0) {
		pendingIncomingUrls.push(raw)
		return
	}
	for (const listener of openedLinkListeners) {
		listener(raw)
	}
}

export function installAndroidBridge(): void {
	document.documentElement.dataset.platform = 'android'

	// Phase 2 mounts the real Creelbox renderer against the full AppApi contract,
	// overriding platform identity, link intake, and external URL handling for Android.
	// Phase 3 replaces the mock engine methods behind this same swap point with Kotlin plugins.
	installBrowserMock()

	window.platform = 'android'
	window.appVersion = typeof __CREELBOX_ANDROID_VERSION__ === 'string' ? __CREELBOX_ANDROID_VERSION__ : '0.1.0'
	window.runtimeInfo = {arch: 'arm64', osVersion: navigator.userAgent, installChannel: null, systemLanguage: navigator.language || 'en'}

	const baseApi = window.appApi
	window.appApi = {
		...baseApi,
		events: {
			...baseApi.events,
			onOpenedLink: callback => {
				openedLinkListeners.add(callback)
				return () => {
					openedLinkListeners.delete(callback)
				}
			}
		},
		links: {
			rendererReady: () => {
				while (pendingIncomingUrls.length > 0) {
					const next = pendingIncomingUrls.shift()
					if (!next) continue
					for (const listener of openedLinkListeners) {
						listener(next)
					}
				}
				return Promise.resolve(ok(undefined))
			}
		},
		shell: {
			...baseApi.shell,
			openExternal: (url: string) => {
				const opened = window.open(url, '_blank', 'noopener,noreferrer') !== null
				return Promise.resolve(ok({opened}))
			}
		}
	}
}
