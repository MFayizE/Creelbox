import React, {Suspense} from 'react'
import {createRoot} from 'react-dom/client'
import {initI18n, isRtl} from '@shared/i18n/index.js'
import {App} from '@renderer/App.js'
import {ensureAppBridge, renderBridgeFailure} from '@renderer/bootstrapBridge.js'
import {loadKhmerFontIfNeeded} from '@renderer/khmerFont.js'
import {systemLanguage} from '@renderer/systemLanguage.js'
import {useAppStore} from '@renderer/store/useAppStore.js'
import './android.css'
import {dispatchIncomingAndroidUrl, installAndroidBridge} from './bridge/installAndroidBridge.js'
import {startCapacitorRuntime, triggerLightHaptic} from './bridge/capacitorRuntime.js'

function handleAndroidBackButton(): boolean {
	// 1. Dismiss any open modal/dialog/sheet/popover via synthetic Escape
	const openDialog = document.querySelector('[role="dialog"], [role="alertdialog"], [data-state="open"]')
	if (openDialog) {
		document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true, cancelable: true}))
		return true
	}

	// 2. If inside a wizard step other than URL home, step back cleanly
	const store = useAppStore.getState()
	if (store.wizardStep !== 'url') {
		store.back()
		void triggerLightHaptic()
		return true
	}

	// 3. If on another primary tab (Explore, Downloads, Profiles, Settings), return to Pull
	if (window.location.hash && window.location.hash !== '#download' && window.location.hash !== '#') {
		store.openHomeTab('download')
		void triggerLightHaptic()
		return true
	}

	// 4. Root Pull screen: allow Capacitor to minimize the app without killing background jobs
	return false
}

async function bootstrapAndroid(): Promise<void> {
	await ensureAppBridge({mode: 'android', userAgent: navigator.userAgent, hasAppApi: () => Object.hasOwn(window, 'appApi'), installBrowserMock: () => undefined, installCapacitorBridge: installAndroidBridge})

	await startCapacitorRuntime({
		onBackAction: handleAndroidBackButton,
		onIncomingUrl: payload => {
			dispatchIncomingAndroidUrl(payload)
			const store = useAppStore.getState()
			store.openHomeTab('download')
			void triggerLightHaptic()
		}
	})

	const lang = systemLanguage()
	await initI18n(lang)
	void loadKhmerFontIfNeeded(lang)
	document.documentElement.lang = lang
	document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr'
	document.documentElement.dataset.platform = 'android'

	const rootElement = document.getElementById('root')
	if (!rootElement) {
		throw new Error('Android renderer root element was not found')
	}

	createRoot(rootElement).render(
		<React.StrictMode>
			<Suspense fallback={null}>
				<App />
			</Suspense>
		</React.StrictMode>
	)
}

void bootstrapAndroid().catch((error: unknown) => {
	console.error(error)
	renderBridgeFailure(document.getElementById('root'), error)
})
