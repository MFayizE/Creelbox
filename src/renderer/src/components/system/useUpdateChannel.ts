import {useEffect} from 'react'
import {useShallow} from 'zustand/react/shallow'
import type {UpdateAvailablePayload} from '@shared/types.js'
import type {UpdateCheckStatus, UpdateProgressPayload} from '@shared/updaterTypes.js'
import {useUpdateStore} from '../../store/updateStore.js'

export interface UpdateChannelState {
	info: UpdateAvailablePayload | null
	status: UpdateCheckStatus
	progress: UpdateProgressPayload | null
	installing: boolean
	error: string | null
	install: () => void
	download: () => void
	dismiss: () => void
	reopen: () => void
	check: () => Promise<void>
}

export function useUpdateChannel(): UpdateChannelState {
	const store = useUpdateStore(
		useShallow(state => ({
			info: state.bannerInfo,
			status: state.status,
			progress: state.progress,
			installing: state.installing,
			error: state.error,
			announce: state.announce,
			setStatus: state.setStatus,
			setProgress: state.setProgress,
			install: state.install,
			download: state.download,
			dismiss: state.dismiss,
			reopen: state.reopen,
			check: state.check,
			reset: state.reset
		}))
	)

	const {announce, setStatus, setProgress, reset} = store

	useEffect(() => {
		const updater = window.appApi?.updater
		if (!updater) return
		const unsubAvailable = updater.onUpdateAvailable(announce)
		const unsubProgress = updater.onProgress?.(setProgress) ?? (() => undefined)
		const unsubStatus = updater.onStatusChanged?.(setStatus) ?? (() => undefined)
		void updater
			.getState?.()
			.then(initial => {
				if (initial) setStatus(initial)
			})
			.catch(() => undefined)
		return () => {
			unsubAvailable()
			unsubProgress()
			unsubStatus()
			reset()
		}
	}, [announce, setProgress, setStatus, reset])

	return {info: store.info, status: store.status, progress: store.progress, installing: store.installing, error: store.error, install: store.install, download: store.download, dismiss: store.dismiss, reopen: store.reopen, check: store.check}
}
