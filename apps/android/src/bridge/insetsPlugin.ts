import {Capacitor, registerPlugin, type PluginListenerHandle} from '@capacitor/core'

export interface NativeInsetsPayload {
	top: number
	bottom: number
	left: number
	right: number
	ime: number
	imeVisible: boolean
}

export interface SharedIntentPayload {
	url: string
	source: 'share' | 'deeplink'
}

export interface CreelboxInsetsPlugin {
	getInsets(): Promise<NativeInsetsPayload>
	consumePendingSharedUrl(): Promise<{url: string | null; source?: 'share' | 'deeplink'}>
	addListener(eventName: 'insetsChanged', listenerFunc: (insets: NativeInsetsPayload) => void): Promise<PluginListenerHandle>
	addListener(eventName: 'sharedUrlReceived', listenerFunc: (payload: SharedIntentPayload) => void): Promise<PluginListenerHandle>
}

export const CreelboxInsets = registerPlugin<CreelboxInsetsPlugin>('CreelboxInsets')

export function applyNativeInsets(insets: NativeInsetsPayload): void {
	const root = document.documentElement
	root.style.setProperty('--inset-top', `${Math.max(0, Math.round(insets.top))}px`)
	root.style.setProperty('--inset-bottom', `${Math.max(0, Math.round(insets.bottom))}px`)
	root.style.setProperty('--inset-left', `${Math.max(0, Math.round(insets.left))}px`)
	root.style.setProperty('--inset-right', `${Math.max(0, Math.round(insets.right))}px`)
	root.style.setProperty('--inset-ime', `${Math.max(0, Math.round(insets.ime))}px`)
	root.dataset.imeOpen = insets.imeVisible || insets.ime > 0 ? 'true' : 'false'
}

export async function attachNativeInsetsBridge(onSharedUrl?: (payload: SharedIntentPayload) => void): Promise<() => Promise<void>> {
	if (!Capacitor.isNativePlatform() || !Capacitor.isPluginAvailable('CreelboxInsets')) {
		return () => Promise.resolve(undefined)
	}

	const handles: PluginListenerHandle[] = []
	try {
		const initial = await CreelboxInsets.getInsets()
		applyNativeInsets(initial)
		handles.push(await CreelboxInsets.addListener('insetsChanged', applyNativeInsets))

		if (onSharedUrl) {
			handles.push(await CreelboxInsets.addListener('sharedUrlReceived', onSharedUrl))
			const pending = await CreelboxInsets.consumePendingSharedUrl()
			if (pending.url) {
				onSharedUrl({url: pending.url, source: pending.source ?? 'share'})
			}
		}
	} catch (error) {
		console.warn('[creelbox:android] CreelboxInsets setup skipped:', error)
	}

	return async () => {
		await Promise.all(handles.map(handle => handle.remove().catch(() => undefined)))
	}
}
