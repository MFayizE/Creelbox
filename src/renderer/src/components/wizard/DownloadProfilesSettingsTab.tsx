import {useCallback, useEffect, useMemo, useRef, useState, type ReactNode} from 'react'
import {useShallow} from 'zustand/react/shallow'
import {useTranslation} from 'react-i18next'
import {Compass, Cookie, Download, Folder, Info, Layers, ListVideo, Palette, RefreshCw, SlidersHorizontal, type LucideIcon} from 'lucide-react'
import {useAppStore} from '../../store/useAppStore.js'
import type {AdvancedSettingsTarget} from '../../store/types.js'
import {SectionNav} from '../console/SectionNav.js'
import {SettingsGroup, SettingsRow} from '../settings/SettingsGroup.js'
import {Field, FieldContent, FieldDescription, FieldLabel} from '../ui/field.js'
import {InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput} from '../ui/input-group.js'
import {SettingSwitch} from '../shared/SettingSwitch.js'
import {HotkeySettingsSection} from './HotkeySettingsSection.js'
import {PlaylistProbeLimitSelector} from './PlaylistProbeLimitSelector.js'
import {ExploreSettingsFields} from '../explore/ExploreSettingsPanel.js'
import {NetworkPacingSettings} from './NetworkPacingSettings.js'
import {AppBehaviorFields, ConcurrencyFields, FailureFields, FilenameTemplateSetting, HdrPreferenceField, LimitRateField, NativeAudioPreferenceField} from '../settings/DownloadSettingsFields.js'
import {CookiesSettingsFields} from './CookiesSettingsFields.js'
import {AboutActionsFields, AppearanceFields} from '../system/AppPreferencesPanel.js'

const ADVANCED_SETTINGS_TARGET_SECTION: Record<AdvancedSettingsTarget, SettingsSection> = {cookies: 'cookies', network: 'network', hotkey: 'behavior'}
const ADVANCED_SETTINGS_TARGET_TEST_IDS: Record<AdvancedSettingsTarget, string> = {cookies: 'cookies-source', network: 'network-pacing-section', hotkey: 'hotkey-section'}

// The screen shows one section at a time, as the prototype does. The old shape
// -- every setting on one scroll, with the nav marking whichever heading had
// drifted to the top -- is what made the screen feel endless: there was no
// point at which a reader could tell they had seen all of something.
//
// Appearance and Explore are the two the prototype does not name. Its list of
// eight was drawn from the app's own option labels, and these two are things
// the app settles that would otherwise have to hide inside Behaviour, where
// nobody would look for either of them.
const SECTIONS = [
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
] as const satisfies readonly {value: string; labelKey: string; icon: LucideIcon}[]

type SettingsSection = (typeof SECTIONS)[number]['value']

export function DownloadProfilesSettingsTab({query = '', onQueryChange}: {query?: string; onQueryChange?: (value: string) => void}): ReactNode {
	const {t} = useTranslation()
	const scrollportRef = useRef<HTMLDivElement>(null)
	const {current, setCurrent} = useCurrentSection()
	useAdvancedSettingsAutoScroll()
	const searching = query.trim().length > 0
	const matches = useRowFilter(scrollportRef, query, current)

	const goTo = useCallback(
		(value: SettingsSection) => {
			setCurrent(value)
			onQueryChange?.('')
		},
		[onQueryChange, setCurrent]
	)

	return (
		<section className="console-two grid min-h-0 w-full flex-1" data-testid="profiles-settings-tab">
			<SectionNav label={t('settings.nav.label')} heading={t('settings.nav.heading')} currentAs="page" testId="settings-sections" current={searching ? undefined : current} onSelect={goTo} items={SECTIONS.map(section => ({value: section.value, label: t(section.labelKey), icon: section.icon}))} />
			<div className="flex min-h-0 flex-col">
				<div ref={scrollportRef} className="@container/settings min-h-0 flex-1 overflow-y-auto px-6 py-5" data-testid="settings-scrollport">
					<div className="mx-auto flex w-full max-w-[760px] flex-col gap-4">
						{searching ? null : <SettingsSectionHeading section={current} />}
						{SECTIONS.map(section => (
							<div key={section.value} hidden={!searching && section.value !== current} className="flex flex-col gap-4" data-settings-section={section.value}>
								{searching ? <SearchSectionLabel label={t(section.labelKey)} /> : null}
								<SettingsSectionBody section={section.value} />
							</div>
						))}
						{searching && matches === 0 ? (
							<p className="py-10 text-center text-sm text-subtle-foreground" data-testid="settings-search-empty">
								{t('settings.search.empty', {query: query.trim()})}
							</p>
						) : null}
					</div>
				</div>
			</div>
		</section>
	)
}

// The top bar's end, lent to it by the screen: search across every section,
// and a way back to the defaults for the one on screen.
export function SettingsTopActions({query, onQueryChange}: {query: string; onQueryChange: (value: string) => void}): ReactNode {
	const {t} = useTranslation()
	return (
		<>
			<InputGroup className="h-8 w-56">
				<InputGroupInput value={query} onChange={event => onQueryChange(event.target.value)} placeholder={t('settings.search.placeholder')} aria-label={t('settings.search.placeholder')} data-testid="settings-search" />
				{query ? (
					<InputGroupAddon align="inline-end">
						<InputGroupButton type="button" onClick={() => onQueryChange('')} data-testid="settings-search-clear">
							{t('settings.search.clear')}
						</InputGroupButton>
					</InputGroupAddon>
				) : null}
			</InputGroup>
		</>
	)
}

function SearchSectionLabel({label}: {label: string}): ReactNode {
	return <h2 className="text-caption font-medium tracking-wide text-subtle-foreground uppercase">{label}</h2>
}

function SettingsSectionHeading({section}: {section: SettingsSection}): ReactNode {
	const {t} = useTranslation()
	return (
		<header className="flex flex-col gap-1" data-testid={`settings-heading-${section}`}>
			<h2 className="text-xl font-semibold">{t(`settings.sections.${section}.title` as 'settings.sections.appearance.title')}</h2>
			<p className="text-sm text-subtle-foreground">{t(`settings.sections.${section}.lede` as 'settings.sections.appearance.lede')}</p>
		</header>
	)
}

function SettingsSectionBody({section}: {section: SettingsSection}): ReactNode {
	const {t} = useTranslation()
	switch (section) {
		case 'appearance':
			return (
				<SettingsGroup heading={t('settings.groups.appearance')} testId="app-preferences-section">
					<AppearanceFields />
				</SettingsGroup>
			)
		case 'downloads':
			return (
				<>
					<SettingsGroup heading={t('settings.groups.atOnce')} testId="downloads-concurrency-group">
						<ConcurrencyFields />
					</SettingsGroup>
					<SettingsGroup heading={t('settings.groups.speed')} testId="downloads-speed-group">
						<LimitRateField />
					</SettingsGroup>
					<SettingsGroup heading={t('settings.groups.failures')} testId="downloads-failures-group">
						<FailureFields />
					</SettingsGroup>
				</>
			)
		case 'network':
			return (
				<>
					<SettingsGroup heading={t('settings.groups.connection')} testId="network-connection-group">
						<ProxyUrlField />
					</SettingsGroup>
					<SettingsGroup heading={t('settings.groups.pacing')} testId="network-pacing-group">
						<NetworkPacingSettings />
					</SettingsGroup>
				</>
			)
		case 'playlists':
			return (
				<SettingsGroup heading={t('settings.groups.playlists')} testId="playlists-group">
					<PlaylistProbeLimitRow />
				</SettingsGroup>
			)
		case 'cookies':
			return (
				<SettingsGroup heading={t('settings.groups.cookies')} testId="cookies-group">
					<CookiesSettingsFields />
				</SettingsGroup>
			)
		case 'profiles':
			return (
				<SettingsGroup heading={t('settings.groups.media')} testId="profiles-media-group">
					<NativeAudioPreferenceField />
					<HdrPreferenceField />
				</SettingsGroup>
			)
		case 'files':
			return (
				<SettingsGroup heading={t('settings.groups.files')} testId="files-group">
					<FilenameTemplateSetting />
				</SettingsGroup>
			)
		case 'explore':
			return (
				<SettingsGroup heading={t('settings.groups.explore')} testId="explore-settings">
					<ExploreSettingsFields />
				</SettingsGroup>
			)
		case 'behavior':
			return (
				<>
					<SettingsGroup heading={t('settings.groups.whileRunning')} testId="behavior-settings-section">
						<ClipboardWatchRow />
						<AppBehaviorFields />
					</SettingsGroup>
					<SettingsGroup heading={t('settings.groups.shortcut')} testId="hotkey-section">
						<HotkeySettingsSection />
					</SettingsGroup>
				</>
			)
		case 'about':
			return (
				<SettingsGroup heading={t('settings.groups.about')} testId="about-group">
					<AboutActionsFields />
				</SettingsGroup>
			)
	}
}

// Search hides rows rather than re-listing them. The settings this app has are
// `Field`s and switches of a dozen shapes; asking each one to describe itself
// to a filter would mean touching every one of them and keeping a second copy
// of its words in step. Reading what is already on screen cannot fall out of
// step with what is on screen.
function useRowFilter(scrollportRef: {current: HTMLDivElement | null}, query: string, current: string): number {
	const needle = useMemo(() => query.trim().toLowerCase(), [query])
	const [matches, setMatches] = useState(0)

	useEffect(() => {
		const scrollport = scrollportRef.current
		if (!scrollport) return
		const rows = [...scrollport.querySelectorAll<HTMLElement>('.settings-group-rows > *')]
		const groups = [...scrollport.querySelectorAll<HTMLElement>('.settings-group')]
		if (!needle) {
			for (const node of [...rows, ...groups]) node.removeAttribute('data-filtered-out')
			setMatches(rows.length)
			return
		}
		let found = 0
		for (const row of rows) {
			const hit = (row.textContent ?? '').toLowerCase().includes(needle)
			if (hit) found += 1
			row.toggleAttribute('data-filtered-out', !hit)
		}
		for (const group of groups) {
			const heading = (group.querySelector('h3')?.textContent ?? '').toLowerCase()
			const anyRow = group.querySelector('.settings-group-rows > *:not([data-filtered-out])')
			group.toggleAttribute('data-filtered-out', !anyRow && !heading.includes(needle))
		}
		setMatches(found)
	}, [needle, current, scrollportRef])

	return matches
}

// A request to open the advanced settings at a target shows that section, then
// brings the target into view and clears the request.
//
// Two steps, not one: the section has to be rendered before anything in it can
// be scrolled to, so the first pass only chooses the section and remembers what
// it was after. Doing both in one pass meant reaching for an element that was
// not on screen yet.
function useAdvancedSettingsAutoScroll(): void {
	const {advancedAutoOpen, advancedAutoTarget, setAdvancedAutoOpen, setSettingsSection} = useAppStore(useShallow(state => ({advancedAutoOpen: state.advancedAutoOpen, advancedAutoTarget: state.advancedAutoTarget, setAdvancedAutoOpen: state.setAdvancedAutoOpen, setSettingsSection: state.setSettingsSection})))
	const settled = useRef<AdvancedSettingsTarget | null>(null)

	useEffect(() => {
		if (advancedAutoOpen) {
			settled.current = advancedAutoTarget
			setSettingsSection(ADVANCED_SETTINGS_TARGET_SECTION[advancedAutoTarget])
			setAdvancedAutoOpen(false, advancedAutoTarget)
			return
		}
		// The second pass, once the section the target lives in has rendered.
		const target = settled.current
		if (!target) return
		settled.current = null
		const element = document.querySelector(`[data-testid="${ADVANCED_SETTINGS_TARGET_TEST_IDS[target]}"]`)
		if (element instanceof HTMLElement) element.scrollIntoView?.({block: 'center', behavior: 'smooth'})
	}, [advancedAutoOpen, advancedAutoTarget, setAdvancedAutoOpen, setSettingsSection])
}

// The section on screen. Held in the store because an "Open advanced settings"
// link elsewhere in the app names a setting, and whichever section holds it has
// to be the one that comes up.
function useCurrentSection(): {current: SettingsSection; setCurrent: (value: SettingsSection) => void} {
	const {section, setSettingsSection} = useAppStore(useShallow(state => ({section: state.settingsSection, setSettingsSection: state.setSettingsSection})))
	const current = SECTIONS.some(candidate => candidate.value === section) ? (section as SettingsSection) : SECTIONS[0].value
	return {current, setCurrent: setSettingsSection}
}

function ClipboardWatchRow(): ReactNode {
	const {t} = useTranslation()
	const {settings, setClipboardWatchEnabled} = useAppStore(useShallow(state => ({settings: state.settings, setClipboardWatchEnabled: state.setClipboardWatchEnabled})))
	return <SettingSwitch id="profiles-settings-clipboard" label={t('wizard.url.clipboard.toggle')} description={t('wizard.url.clipboard.toggleDescription')} checked={settings?.common?.clipboardWatchEnabled ?? false} onCheckedChange={checked => void setClipboardWatchEnabled(checked)} />
}

function PlaylistProbeLimitRow(): ReactNode {
	const {t} = useTranslation()
	return (
		<SettingsRow
			label={t('wizard.url.playlistProbeLimit.label')}
			description={t('wizard.url.playlistProbeLimit.description')}
			labelId="profiles-settings-playlist-probe-limit"
			testId="playlist-probe-limit-section"
			control={<PlaylistProbeLimitSelector testId="profiles-settings-playlist-probe-limit" className="w-40" showCurrent={false} />}
		/>
	)
}

function ProxyUrlField(): ReactNode {
	const {t} = useTranslation()
	const {settings, setProxyUrl} = useAppStore(useShallow(state => ({settings: state.settings, setProxyUrl: state.setProxyUrl})))
	const proxyUrl = settings?.common?.proxyUrl ?? ''
	return (
		<Field className="gap-1.5">
			<FieldContent className="gap-0.5">
				<FieldLabel htmlFor="profiles-settings-proxy-url">{t('wizard.url.proxy.label')}</FieldLabel>
				<FieldDescription>{t('wizard.url.proxy.description')}</FieldDescription>
			</FieldContent>
			<InputGroup className="h-9">
				<InputGroupInput id="profiles-settings-proxy-url" type="url" value={proxyUrl} onChange={event => void setProxyUrl(event.target.value)} placeholder={t('wizard.url.proxy.placeholder')} className="text-xs font-mono" data-testid="profiles-settings-proxy-url" />
				<InputGroupAddon align="inline-end">
					<InputGroupButton type="button" onClick={() => void setProxyUrl('')} disabled={!proxyUrl}>
						{t('wizard.url.proxy.clear')}
					</InputGroupButton>
				</InputGroupAddon>
			</InputGroup>
		</Field>
	)
}
