import {useCallback, useEffect, useRef, useState, type ReactNode} from 'react'
import {useShallow} from 'zustand/react/shallow'
import {useTranslation} from 'react-i18next'
import {Keyboard, Palette, Compass, SlidersHorizontal, TextCursorInput, type LucideIcon} from 'lucide-react'
import {useAppStore} from '../../store/useAppStore.js'
import type {AdvancedSettingsTarget} from '../../store/types.js'
import {SectionNav} from '../console/SectionNav.js'
import {Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldTitle} from '../ui/field.js'
import {InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput} from '../ui/input-group.js'
import {SettingSwitch} from '../shared/SettingSwitch.js'
import {Panel} from '../shared/Panel.js'
import {HotkeySettingsSection} from './HotkeySettingsSection.js'
import {PlaylistProbeLimitSelector} from './PlaylistProbeLimitSelector.js'
import {ExploreSettingsPanel} from '../explore/ExploreSettingsPanel.js'
import {BehaviorSettingsPanel} from './BehaviorSettingsPanel.js'
import {CookiesSettingsFields} from './CookiesSettingsFields.js'
import {AppPreferencesPanel} from '../system/AppPreferencesPanel.js'

const ADVANCED_SETTINGS_TARGET_TEST_IDS: Record<AdvancedSettingsTarget, string> = {cookies: 'cookies-source', network: 'network-pacing-section', hotkey: 'hotkey-section'}

// The sections in the order the screen lists them; the nav is this list, and so
// is the scroll spy, so neither can fall out of step with what is on screen. The
// nav names each in a word or two, where the section's own heading has room to
// say more -- a truncated nav is worse than a short one.
const SECTIONS = [
	{value: 'appearance', testId: 'app-preferences-section', labelKey: 'settings.nav.appearance', icon: Palette},
	{value: 'input', testId: 'input-settings-section', labelKey: 'settings.nav.input', icon: TextCursorInput},
	{value: 'explore', testId: 'explore-settings', labelKey: 'settings.nav.explore', icon: Compass},
	{value: 'hotkey', testId: 'hotkey-section', labelKey: 'settings.nav.hotkey', icon: Keyboard},
	{value: 'behavior', testId: 'behavior-settings-section', labelKey: 'settings.nav.behavior', icon: SlidersHorizontal}
] as const satisfies readonly {value: string; testId: string; labelKey: string; icon: LucideIcon}[]

type SettingsSection = (typeof SECTIONS)[number]['value']

export function DownloadProfilesSettingsTab(): ReactNode {
	const {t} = useTranslation()
	const scrollportRef = useRef<HTMLDivElement>(null)
	useAdvancedSettingsAutoScroll()
	const {current, goTo} = useSectionSpy(scrollportRef)

	return (
		<section className="console-two grid min-h-0 w-full flex-1" data-testid="profiles-settings-tab">
			<SectionNav label={t('settings.nav.label')} heading={t('settings.nav.heading')} currentAs="page" testId="settings-sections" current={current} onSelect={goTo} items={SECTIONS.map(section => ({value: section.value, label: t(section.labelKey), icon: section.icon}))} />
			<div ref={scrollportRef} className="min-h-0 overflow-y-auto px-4 py-3" data-testid="settings-scrollport">
				<div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
					<AppPreferencesPanel />

					<InputSettingsPanel />

					<ExploreSettingsPanel />

					<Panel testId="hotkey-section" title={t('wizard.url.hotkey.sectionTitle')} description={t('wizard.url.hotkey.sectionDescription')}>
						<HotkeySettingsSection />
					</Panel>

					<BehaviorSettingsPanel />
				</div>
			</div>
		</section>
	)
}

// Which section the nav marks, and what clicking one does. The mark follows the
// scroll rather than the last click: a click that lands near the foot of the
// screen cannot scroll its section to the top, and a nav that then claimed it
// was there would be lying about where the reader is.
function useSectionSpy(scrollportRef: {current: HTMLDivElement | null}): {current: SettingsSection; goTo: (value: SettingsSection) => void} {
	const [current, setCurrent] = useState<SettingsSection>('appearance')

	const sync = useCallback(() => {
		const scrollport = scrollportRef.current
		if (!scrollport) return
		const top = scrollport.getBoundingClientRect().top
		// The last section whose heading has reached the top of the scrollport;
		// the first one wins until any has, so the nav is never blank.
		let reached: SettingsSection = SECTIONS[0].value
		for (const section of SECTIONS) {
			const element = scrollport.querySelector(`[data-testid="${section.testId}"]`)
			if (element && element.getBoundingClientRect().top - top <= 12) reached = section.value
		}
		setCurrent(reached)
	}, [scrollportRef])

	useEffect(() => {
		const scrollport = scrollportRef.current
		if (!scrollport) return
		let frame = 0
		const onScroll = (): void => {
			cancelAnimationFrame(frame)
			frame = requestAnimationFrame(sync)
		}
		sync()
		scrollport.addEventListener('scroll', onScroll, {passive: true})
		return () => {
			cancelAnimationFrame(frame)
			scrollport.removeEventListener('scroll', onScroll)
		}
	}, [scrollportRef, sync])

	const goTo = useCallback(
		(value: SettingsSection) => {
			const scrollport = scrollportRef.current
			const section = SECTIONS.find(candidate => candidate.value === value)
			const element = section ? scrollport?.querySelector(`[data-testid="${section.testId}"]`) : null
			if (!scrollport || !(element instanceof HTMLElement)) return
			// `scrollIntoView` would scroll every ancestor too, moving the whole screen.
			scrollport.scrollTo({top: scrollport.scrollTop + element.getBoundingClientRect().top - scrollport.getBoundingClientRect().top, behavior: 'smooth'})
			setCurrent(value)
		},
		[scrollportRef]
	)

	return {current, goTo}
}

// A request to open the advanced settings at a target scrolls that section into
// view once the tab has rendered, then clears the request.
function useAdvancedSettingsAutoScroll(): void {
	const {advancedAutoOpen, advancedAutoTarget, setAdvancedAutoOpen} = useAppStore(useShallow(state => ({advancedAutoOpen: state.advancedAutoOpen, advancedAutoTarget: state.advancedAutoTarget, setAdvancedAutoOpen: state.setAdvancedAutoOpen})))

	useEffect(() => {
		if (!advancedAutoOpen) return
		const targetTestId = ADVANCED_SETTINGS_TARGET_TEST_IDS[advancedAutoTarget]
		const target = document.querySelector(`[data-testid="${targetTestId}"]`)
		if (target instanceof HTMLElement) {
			target.scrollIntoView?.({block: 'center', behavior: 'smooth'})
		}
		setAdvancedAutoOpen(false, advancedAutoTarget)
	}, [advancedAutoOpen, advancedAutoTarget, setAdvancedAutoOpen])
}

function InputSettingsPanel(): ReactNode {
	const {t} = useTranslation()
	const {settings, setClipboardWatchEnabled} = useAppStore(useShallow(state => ({settings: state.settings, setClipboardWatchEnabled: state.setClipboardWatchEnabled})))
	return (
		<Panel testId="input-settings-section" title={t('wizard.url.settings.inputHeading')} description={t('wizard.url.advanced')}>
			<FieldGroup className="gap-4">
				<SettingSwitch id="profiles-settings-clipboard" label={t('wizard.url.clipboard.toggle')} description={t('wizard.url.clipboard.toggleDescription')} checked={settings?.common?.clipboardWatchEnabled ?? false} onCheckedChange={checked => void setClipboardWatchEnabled(checked)} />

				<CookiesSettingsFields />

				<ProxyUrlField />

				<Field orientation="horizontal" className="items-start justify-between gap-3" data-testid="playlist-probe-limit-section">
					<FieldContent className="gap-0.5">
						<FieldTitle id="profiles-settings-playlist-probe-limit">{t('wizard.url.playlistProbeLimit.label')}</FieldTitle>
						<FieldDescription>{t('wizard.url.playlistProbeLimit.description')}</FieldDescription>
					</FieldContent>
					<PlaylistProbeLimitSelector testId="profiles-settings-playlist-probe-limit" className="w-40" showCurrent={false} />
				</Field>
			</FieldGroup>
		</Panel>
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
