import {Compass, Cookie, Download, Folder, Info, Layers, ListVideo, Palette, RefreshCw, SlidersHorizontal, type LucideIcon} from 'lucide-react'
import {DEFAULTS, NORMAL_LANE_CAP} from '@shared/constants.js'
import {resolvePlaylistProbeLimit} from '@shared/networkPacing.js'
import {exploreSearchEngineName, exploreSearchEngineOf} from '@shared/sites/exploreSearch.js'
import type {AppSettings, UiTheme} from '@shared/types.js'

export type SettingsSection = 'appearance' | 'downloads' | 'network' | 'playlists' | 'cookies' | 'explore' | 'profiles' | 'files' | 'behavior' | 'about'

export interface SettingsSectionMeta {
	value: SettingsSection
	labelKey: `settings.nav.${SettingsSection}`
	icon: LucideIcon
}

export interface SettingsNavGroup {
	id: 'general' | 'engine' | 'browser' | 'system'
	labelKey: `settings.navGroup.${'general' | 'engine' | 'browser' | 'system'}`
	items: readonly SettingsSectionMeta[]
}

export const SETTINGS_SECTIONS: readonly SettingsSectionMeta[] = [
	{value: 'appearance', labelKey: 'settings.nav.appearance', icon: Palette},
	{value: 'downloads', labelKey: 'settings.nav.downloads', icon: Download},
	{value: 'network', labelKey: 'settings.nav.network', icon: RefreshCw},
	{value: 'playlists', labelKey: 'settings.nav.playlists', icon: ListVideo},
	{value: 'cookies', labelKey: 'settings.nav.cookies', icon: Cookie},
	{value: 'explore', labelKey: 'settings.nav.explore', icon: Compass},
	{value: 'profiles', labelKey: 'settings.nav.profiles', icon: Layers},
	{value: 'files', labelKey: 'settings.nav.files', icon: Folder},
	{value: 'behavior', labelKey: 'settings.nav.behavior', icon: SlidersHorizontal},
	{value: 'about', labelKey: 'settings.nav.about', icon: Info}
] as const

export const SETTINGS_NAV_GROUPS: readonly SettingsNavGroup[] = [
	{id: 'general', labelKey: 'settings.navGroup.general', items: [SETTINGS_SECTIONS[0], SETTINGS_SECTIONS[8], SETTINGS_SECTIONS[7]]},
	{id: 'engine', labelKey: 'settings.navGroup.engine', items: [SETTINGS_SECTIONS[1], SETTINGS_SECTIONS[2], SETTINGS_SECTIONS[3], SETTINGS_SECTIONS[6]]},
	{id: 'browser', labelKey: 'settings.navGroup.browser', items: [SETTINGS_SECTIONS[4], SETTINGS_SECTIONS[5]]},
	{id: 'system', labelKey: 'settings.navGroup.system', items: [SETTINGS_SECTIONS[9]]}
] as const

/**
 * Computes the short live status pill shown next to each Settings nav item.
 */
export function settingsSectionPill(section: SettingsSection, options: {uiTheme: UiTheme; settings: AppSettings | null; appVersion: string; offLabel: string; hiddenLabel: string; allLabel: string}): string | null {
	const common = options.settings?.common
	switch (section) {
		case 'appearance':
			return options.uiTheme
		case 'behavior': {
			if (!common?.hotkeyEnabled) return options.offLabel
			const chord = common.hotkeyAccelerator && common.hotkeyAccelerator.trim() !== '' ? common.hotkeyAccelerator : DEFAULTS.hotkeyAccelerator
			return chord.replace(/\s*\+\s*/g, '+')
		}
		case 'files':
			return null
		case 'downloads':
			return `${common?.concurrentDownloads ?? NORMAL_LANE_CAP}×`
		case 'network':
			return common?.networkPacingPreset ?? 'balanced'
		case 'playlists':
			return String(resolvePlaylistProbeLimit(common))
		case 'profiles':
			return (common?.hdrPreference ?? DEFAULTS.hdrPreference).toUpperCase()
		case 'cookies':
			return common?.cookiesMode ?? 'off'
		case 'explore':
			return common?.exploreEnabled === false ? options.hiddenLabel : exploreSearchEngineName(exploreSearchEngineOf(common ?? {}))
		case 'about':
			return options.appVersion
	}
}
