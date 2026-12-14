import {lazy, type ComponentType} from 'react'

type QueueManagerTabComponent = typeof import('../queue/QueueManagerTab.js').QueueManagerTab
type ExploreTabComponent = typeof import('../explore/ExploreTab.js').ExploreTab
type ProfilesManageTabComponent = typeof import('./DownloadProfilesManageTab.js').ProfilesManageTab
type DownloadProfilesSettingsTabComponent = typeof import('./DownloadProfilesSettingsTab.js').DownloadProfilesSettingsTab

let cachedQueueManagerTab: QueueManagerTabComponent | null = null
let cachedExploreTab: ExploreTabComponent | null = null
let cachedProfilesManageTab: ProfilesManageTabComponent | null = null
let cachedSettingsTab: DownloadProfilesSettingsTabComponent | null = null

const loadQueueManagerTab = (): Promise<{default: QueueManagerTabComponent}> =>
	import('../queue/QueueManagerTab.js').then(module => {
		cachedQueueManagerTab = module.QueueManagerTab
		return {default: module.QueueManagerTab}
	})
const loadExploreTab = (): Promise<{default: ExploreTabComponent}> =>
	import('../explore/ExploreTab.js').then(module => {
		cachedExploreTab = module.ExploreTab
		return {default: module.ExploreTab}
	})
const loadProfilesManageTab = (): Promise<{default: ProfilesManageTabComponent}> =>
	import('./DownloadProfilesManageTab.js').then(module => {
		cachedProfilesManageTab = module.ProfilesManageTab
		return {default: module.ProfilesManageTab}
	})
const loadSettingsTab = (): Promise<{default: DownloadProfilesSettingsTabComponent}> =>
	import('./DownloadProfilesSettingsTab.js').then(module => {
		cachedSettingsTab = module.DownloadProfilesSettingsTab
		return {default: module.DownloadProfilesSettingsTab}
	})

const LazyQueueManagerTab: ComponentType = lazy(loadQueueManagerTab)
const LazyExploreTab: ExploreTabComponent = lazy(loadExploreTab)
const LazyProfilesManageTab: ProfilesManageTabComponent = lazy(loadProfilesManageTab)
const LazyDownloadProfilesSettingsTab: ComponentType = lazy(loadSettingsTab)

export interface HomeTabComponents {
	ActiveExploreTab: ExploreTabComponent
	ActiveQueueManagerTab: ComponentType
	ActiveProfilesManageTab: ProfilesManageTabComponent
	ActiveSettingsTab: ComponentType
}

/** Returns already-loaded home tab components synchronously when cached, falling back to lazy wrappers. */
export function resolveHomeTabComponents(): HomeTabComponents {
	return {ActiveExploreTab: cachedExploreTab ?? LazyExploreTab, ActiveQueueManagerTab: cachedQueueManagerTab ?? LazyQueueManagerTab, ActiveProfilesManageTab: cachedProfilesManageTab ?? LazyProfilesManageTab, ActiveSettingsTab: cachedSettingsTab ?? LazyDownloadProfilesSettingsTab}
}

/** Preloads lazy home tabs; used by synchronous JSDOM test suites while keeping production startup split. */
export async function preloadHomeTabs(): Promise<void> {
	await Promise.all([loadQueueManagerTab(), loadExploreTab(), loadProfilesManageTab(), loadSettingsTab()])
}
