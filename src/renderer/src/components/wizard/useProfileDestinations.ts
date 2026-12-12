import {useCallback} from 'react'
import {resolveDownloadProfileOutputDir} from '@shared/downloadProfiles.js'
import {formatHomeRelativePath} from '@renderer/lib/utils.js'
import type {DownloadProfile} from '@shared/types.js'
import {useAppStore} from '../../store/useAppStore.js'

// Each card says where its own profile saves, resolved the same way the URL
// screen resolves the active one: the override if it has one, else the
// global folder, written home-relative.
export function useProfileDestinations(): (profile: DownloadProfile) => string {
	const currentOutputDir = useAppStore(state => state.wizardOutputDir)
	const defaultOutputDir = useAppStore(state => state.settings?.common?.defaultOutputDir)
	const commonPaths = useAppStore(state => state.settings?.common?.commonPaths)

	return useCallback(
		(profile: DownloadProfile) => {
			try {
				return formatHomeRelativePath(resolveDownloadProfileOutputDir(profile, {currentOutputDir: currentOutputDir ?? '', defaultOutputDir: defaultOutputDir ?? ''}), commonPaths)
			} catch {
				return ''
			}
		},
		[currentOutputDir, defaultOutputDir, commonPaths]
	)
}
