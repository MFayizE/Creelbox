// @vitest-environment jsdom
import {beforeEach, afterEach, describe, expect, it} from 'vite-plus/test'
import {useAppStore} from '@renderer/store/useAppStore.js'
import {bindCopiedLinks} from '@renderer/store/wizard/copiedLinkIntake.js'
import {buildMockAppApi} from '../shared/mockAppApi.js'
import {defaultAppSettings} from '@shared/constants.js'
import type {AppApi} from '@shared/api.js'

const LINK = 'https://www.youtube.com/watch?v=copied'

let mockApi: AppApi
let clipboardListener: ((url: string) => void) | null
let unbind: () => void = () => undefined

function setUp(clipboardAutoDownload: boolean): void {
	const settings = defaultAppSettings('/tmp')
	useAppStore.setState({initialized: true, settings: {...settings, common: {...settings.common, clipboardWatchEnabled: true, clipboardAutoDownload}}, copiedLink: null})
}

beforeEach(() => {
	clipboardListener = null
	mockApi = buildMockAppApi()
	mockApi.events.onClipboardUrl = (cb): (() => void) => {
		clipboardListener = cb
		return () => {
			clipboardListener = null
		}
	}
	window.appApi = mockApi
	unbind = bindCopiedLinks(useAppStore.setState, useAppStore.getState)
})

afterEach(() => {
	unbind()
})

describe('auto-download from the clipboard', () => {
	it('leaves the link waiting on the deck while the setting is off', () => {
		setUp(false)

		clipboardListener?.(LINK)

		expect(useAppStore.getState().copiedLink).toEqual({url: LINK, from: 'clipboard'})
		expect(mockApi.downloads.probe).not.toHaveBeenCalled()
	})

	it('starts the link itself while the setting is on, and leaves nothing waiting', () => {
		setUp(true)

		clipboardListener?.(LINK)

		expect(useAppStore.getState().copiedLink).toBeNull()
	})
})
