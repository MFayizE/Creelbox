import {useRef, useState, type ClipboardEvent, type KeyboardEvent, type ReactNode} from 'react'
import type {TFunction} from 'i18next'
import {useTranslation} from 'react-i18next'
import {ChevronRight, ClipboardPaste, Link2, ListPlus, Wand2, X, type LucideIcon} from 'lucide-react'
import {downloadProfileRefFor} from '@shared/downloadProfiles.js'
import {cleanUrl} from '@shared/cleanUrl.js'
import {classifyPastedText} from '@shared/clipboardLinks.js'
import {videoListKind} from '@shared/urlIntent.js'
import type {DownloadProfile, DownloadProfileRef} from '@shared/types.js'
import {cn} from '@renderer/lib/utils.js'
import {notify} from '@renderer/lib/notify.js'
import {useProfileDisplayName} from '@renderer/lib/profileName.js'
import {useDownloadHomeView, type DownloadHomeView, type DownloadInputType} from '../../store/downloadHomeView.js'
import {Badge} from '../ui/badge.js'
import {Button} from '../ui/button.js'
import {Card, CardContent, CardDescription, CardTitle} from '../ui/card.js'
import {InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput} from '../ui/input-group.js'
import {Tabs, TabsContent} from '../ui/tabs.js'
import {Tooltip, TooltipContent, TooltipTrigger} from '../ui/tooltip.js'
import {BulkUrlDialog} from './BulkUrlDialog.js'
import {DownloadProfilesSettingsTab, SettingsTopActions} from './DownloadProfilesSettingsTab.js'
import {ProfilesManageTab} from './DownloadProfilesManageTab.js'
import {IncompleteCookiesConfigDialog} from './IncompleteCookiesConfigDialog.js'
import {QuickProfileControl} from './QuickProfileControl.js'
import {QueueManagerTab} from '../queue/QueueManagerTab.js'
import {ExploreTab} from '../explore/ExploreTab.js'
import {isProfilesTab, selectProfilesTab, useProfilesTabRoute, useQueueTabSummary, type ProfilesTab} from './homeTabRoute.js'
import {useBulkUrlDialog, useCopiedLinkIntake} from './downloadHomeIntake.js'
import {ProfileEditorDialog} from './ProfileEditorDialog.js'
import {useProfileEditor} from './useProfileEditor.js'
import {IconTile} from '../shared/IconTile.js'
import {Hint} from '../shared/Hint.js'
import {TopBar} from '../layout/TopBar.js'
import {browserMockScenarioId} from '../../lib/browserMockScenario.js'

// Each destination names the screen in its own words; the shell only draws it.
const HOME_TAB_TITLE = {download: 'wizard.steps.url', explore: 'explore.tabLabel', queue: 'queue.tabLabel', profiles: 'wizard.url.tabs.profiles', settings: 'wizard.url.tabs.settings'} as const satisfies Record<ProfilesTab, string>

// The line under the heading: what Quick Download will do with the link in the
// field.
// `inHint`: the buttons already say what the link offers, so the line waits in the heading's hint.
function downloadGuidance({activeProfileName, hasActiveDownloads, hasInput, inputType, t}: {activeProfileName: string; hasActiveDownloads: boolean; hasInput: boolean; inputType: DownloadInputType | null; t: TFunction}): {body: string; inHint?: boolean} {
	if (!hasInput) {
		return {body: hasActiveDownloads ? t('wizard.url.mascotBusy') : t('wizard.url.mascotIdle')}
	}

	if (inputType === 'Playlist URL' || inputType === 'Channel URL' || inputType === 'Search URL') {
		return {body: t('wizard.url.mascotCollection', {profileName: activeProfileName})}
	}

	if (inputType === 'Mixed URL') {
		return {body: t('wizard.url.mascotVideoInList'), inHint: true}
	}

	if (inputType === 'Single URL') {
		return {body: t('wizard.url.mascotSingle', {profileName: activeProfileName})}
	}

	return {body: t('wizard.url.quickSingleOnly')}
}

// How wide each tab may grow. The URL tab is a short form, so it keeps the
// wizard's reading width; the Downloads table gains a column of text with every
// extra rem; Explore is a browser and takes the whole window.
const TAB_MAX_WIDTH: Record<ProfilesTab, string> = {download: 'max-w-6xl', explore: 'max-w-none', queue: 'max-w-[120rem]', profiles: 'max-w-[92rem]', settings: 'max-w-[92rem]'}

// Explore's browser, the Downloads table and Settings fill the remaining
// height; the other tabs size to their content.
const FILLS_HEIGHT: ReadonlySet<ProfilesTab> = new Set<ProfilesTab>(['explore', 'queue', 'settings'])

export function DownloadProfilesHome(): ReactNode {
	const {t} = useTranslation()
	const view = useDownloadHomeView()
	const {activeProfile, cookiesConfigDialogIssue, dismissCookiesConfigDialog, moveDownloadProfile, openCookiesSettings, profiles, profilesPrefs, removeDownloadProfile, setActiveDownloadProfile, setDownloadProfileEnabled, setWizardUrl} = view
	const initialBrowserMockScenario = browserMockScenarioId()
	const {activeTab, exploreEnabled, compact} = useProfilesTabRoute()
	const {queueCount} = useQueueTabSummary()
	const bulkDialog = useBulkUrlDialog(initialBrowserMockScenario)
	useCopiedLinkIntake({bulkOpen: bulkDialog.bulkOpen, downloadTabActive: activeTab === 'download', setWizardUrl})
	const editor = useProfileEditor({initialBrowserMockScenario, profilesPrefs, removeDownloadProfile})
	const {openEditor} = editor
	// Settings' search lives up here because the box it types into is in the top
	// bar, which belongs to the shell, while what it filters is in the tab.
	const [settingsQuery, setSettingsQuery] = useState('')
	const manageProfiles = (): void => selectProfilesTab('profiles')
	const activateProfile = (profile: DownloadProfile): void => {
		void setActiveDownloadProfile(downloadProfileRefFor(profile, profilesPrefs))
	}

	function handleTabChange(value: unknown): void {
		if (!isProfilesTab(value)) return
		selectProfilesTab(value)
	}

	return (
		<div className="wizard-step flex min-h-0 w-full flex-1 flex-col" data-testid="download-profiles-home">
			<TopBar heading={t(HOME_TAB_TITLE[activeTab])} count={activeTab === 'queue' && queueCount > 0 ? queueCount : undefined} actions={activeTab === 'settings' ? <SettingsTopActions query={settingsQuery} onQueryChange={setSettingsQuery} /> : undefined} />

			{/* The scroll is here, not around the whole shell: the rail and the status
			    strip have to stay put while a long screen moves under them. */}
			<div className="flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden" data-testid="wizard-scrollport">
				<Tabs orientation="vertical" value={activeTab} onValueChange={handleTabChange} className="flex min-h-0 w-full flex-1 gap-0">
					<div data-testid="home-content" className={cn('mx-auto flex min-h-0 w-full min-w-0 flex-col gap-4 px-6', TAB_MAX_WIDTH[activeTab], FILLS_HEIGHT.has(activeTab) && 'flex-1', compact ? 'pb-2' : 'pb-5')}>
						<TabsContent value="download" className="flex flex-col gap-4">
							<DownloadTabPanel view={view} initialBrowserMockScenario={initialBrowserMockScenario} onEditProfile={openEditor} onManageProfiles={manageProfiles} onOpenBulk={bulkDialog.openBulkDialog} onPasteBulk={bulkDialog.openBulkDialogWith} />
						</TabsContent>

						{exploreEnabled ? (
							<TabsContent value="explore" className="flex min-h-0 flex-col">
								<ExploreTab onEditProfile={openEditor} onNewProfile={() => openEditor(null)} onManageProfiles={manageProfiles} />
							</TabsContent>
						) : null}

						<TabsContent value="queue" className="flex min-h-0 flex-col">
							<QueueManagerTab />
						</TabsContent>

						<TabsContent value="profiles">
							<ProfilesManageTab
								activeProfile={activeProfile}
								onEdit={openEditor}
								onMove={(id, targetId) => void moveDownloadProfile(id, targetId)}
								onPick={activateProfile}
								onRemove={profile => void removeDownloadProfile(profile.id)}
								onToggleEnabled={(id, enabled) => void setDownloadProfileEnabled(id, enabled)}
								profiles={profiles}
								profilesPrefs={profilesPrefs}
							/>
						</TabsContent>
						<TabsContent value="settings" className="flex min-h-0 flex-col">
							<DownloadProfilesSettingsTab query={settingsQuery} onQueryChange={setSettingsQuery} />
						</TabsContent>
					</div>
				</Tabs>
			</div>

			{bulkDialog.bulkOpen ? <BulkUrlDialog open={bulkDialog.bulkOpen} onOpenChange={bulkDialog.handleBulkOpenChange} initialRaw={bulkDialog.bulkInitialRaw} onEditProfile={() => openEditor(activeProfile)} onManageProfiles={manageProfiles} onNewProfile={() => openEditor(null)} /> : null}
			<ProfileEditorDialog editor={editor} view={view} />
			<IncompleteCookiesConfigDialog issue={cookiesConfigDialogIssue} onDismiss={dismissCookiesConfigDialog} onOpenSettings={openCookiesSettings} />
		</div>
	)
}

interface DownloadTabPanelProps {
	view: DownloadHomeView
	initialBrowserMockScenario: string | null
	onEditProfile: (profile: DownloadProfile | null) => void
	onManageProfiles: () => void
	onOpenBulk: () => void
	onPasteBulk: (raw: string) => void
}

const URL_KIND_KEYS = {'Single URL': 'wizard.url.kind.single', 'Playlist URL': 'wizard.url.kind.playlist', 'Channel URL': 'wizard.url.kind.channel', 'Search URL': 'wizard.url.kind.search', 'Mixed URL': 'wizard.url.kind.mixed', 'Unsupported URL': 'wizard.url.kind.unsupported'} as const satisfies Partial<
	Record<DownloadInputType, string>
>

function hasKindLabel(inputType: DownloadInputType): inputType is keyof typeof URL_KIND_KEYS {
	return inputType in URL_KIND_KEYS
}

// What the field is holding, in a word, beside the heading. The buttons below
// say what will happen to it; this says what it is, which is the part a reader
// cannot get from a long link.
function UrlKindBadge({hasInput, inputType}: {hasInput: boolean; inputType: DownloadInputType | null}): ReactNode {
	const {t} = useTranslation()
	if (!hasInput || inputType === null || !hasKindLabel(inputType)) return null
	return (
		<Badge variant={inputType === 'Unsupported URL' ? 'warning' : 'secondary'} data-testid="url-kind-badge">
			{t(URL_KIND_KEYS[inputType])}
		</Badge>
	)
}

// The URL tab: paste a link, then download it with the active profile, review
// it in the wizard, or open the bulk dialog.
function DownloadTabPanel({view, initialBrowserMockScenario, onEditProfile, onManageProfiles, onOpenBulk, onPasteBulk}: DownloadTabPanelProps): ReactNode {
	const {t} = useTranslation()
	const {activeProfileDestination, activeProfileDestinationDetailKey, profilesPrefs, quickDownload, setActiveDownloadProfile, submitUrl, urlReady, wizardUrl} = view
	const listKind = videoListKind(wizardUrl.trim())
	const pickProfileRef = (ref: DownloadProfileRef): void => {
		void setActiveDownloadProfile(ref)
	}
	return (
		<Card variant="glass" className="flex h-full flex-col justify-center" data-testid="profiles-download-panel">
			{/* One column, centred and capped: the pane is far wider than a link
			    needs, and a field stretched across all of it reads as a form to
			    fill in rather than the one thing this screen asks for. */}
			<CardContent className="@container mx-auto flex w-full max-w-3xl flex-col gap-5 px-5 py-6 md:px-8 md:py-9">
				<DownloadPanelHeader view={view} />
				<DownloadUrlInput view={view} onPasteBulk={onPasteBulk} />
				<QuickProfileControl
					defaultProfileMenuOpen={initialBrowserMockScenario === 'profiles-split-menu' || initialBrowserMockScenario === 'profiles-picker-origins'}
					destination={activeProfileDestination}
					destinationDetail={t(activeProfileDestinationDetailKey)}
					disabled={!urlReady}
					onDownload={() => void quickDownload({url: wizardUrl, entry: 'url-tab'})}
					onDownloadVideo={() => void quickDownload({url: wizardUrl, entry: 'url-tab', playlistMode: 'video'})}
					listKind={listKind}
					onEditProfile={onEditProfile}
					onManageProfiles={onManageProfiles}
					onNewProfile={() => onEditProfile(null)}
					onPickProfile={pickProfileRef}
					profilesPrefs={profilesPrefs}
				/>

				<div className="grid w-full gap-2 @md:grid-cols-2" data-testid="profiles-action-rows">
					<ActionRow disabled={!urlReady} icon={Wand2} title={listKind ? t('wizard.url.interactiveDownloadAsks') : t('wizard.url.interactiveDownload')} description={t('wizard.url.fetchFormatsTooltip')} onClick={() => void submitUrl()} testId="profiles-interactive-download" />
					<ActionRow icon={ListPlus} title={t('wizard.url.bulkButton')} description={t('wizard.url.bulkTooltip')} onClick={onOpenBulk} testId="profiles-bulk-urls" />
				</div>
			</CardContent>
		</Card>
	)
}

function DownloadPanelHeader({view}: {view: DownloadHomeView}): ReactNode {
	const {t} = useTranslation()
	const {activeProfile, hasActiveDownloads, hasInput, inputType} = view
	const nameOf = useProfileDisplayName()
	const guidance = downloadGuidance({activeProfileName: nameOf(activeProfile), hasActiveDownloads, hasInput, inputType, t})
	const showGuidance = inputType !== 'Unknown URL' && inputType !== 'Unsupported URL'
	const body = showGuidance ? guidance.body : t('wizard.url.quickSingleOnly')
	// The buttons say what a video-in-a-list link offers; the why waits in the heading's hint.
	const bodyInHint = showGuidance && guidance.inHint === true
	const title = (
		<div className="flex flex-wrap items-center gap-2.5">
			<CardTitle className="text-display">{t('wizard.url.heading')}</CardTitle>
			<UrlKindBadge hasInput={hasInput} inputType={inputType} />
		</div>
	)
	return (
		<div className="min-w-0" data-testid="profiles-heading">
			{bodyInHint ? (
				<Hint label={<span className="block max-w-xs">{body}</span>}>
					<span className="inline-block" data-testid="profiles-guidance-hint">
						{title}
					</span>
				</Hint>
			) : (
				<>
					{title}
					<CardDescription className="mt-1.5 text-body text-subtle-foreground" data-testid="profiles-guidance">
						{body}
					</CardDescription>
				</>
			)}
		</div>
	)
}

function DownloadUrlInput({view, onPasteBulk}: {view: DownloadHomeView; onPasteBulk: (raw: string) => void}): ReactNode {
	const {t} = useTranslation()
	const {hasInput, setWizardUrl, submitUrl, urlReady, wizardUrl} = view
	const inputRef = useRef<HTMLInputElement>(null)

	function handleClearUrl(): void {
		setWizardUrl('')
		inputRef.current?.focus()
	}

	async function handlePasteFromClipboard(): Promise<void> {
		let raw: string
		try {
			raw = await navigator.clipboard.readText()
		} catch (error) {
			console.warn('[clipboard] paste button could not read the clipboard', error)
			notify.clipboard(t('wizard.url.clipboard.readFailed'))
			return
		}
		const pasted = classifyPastedText(raw)
		if (pasted.kind === 'none') {
			notify.clipboard(t('wizard.url.clipboard.noLink'))
			return
		}
		if (pasted.kind === 'bulk') {
			onPasteBulk(pasted.raw)
			return
		}
		setWizardUrl(pasted.url)
		inputRef.current?.focus()
	}

	function handleKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
		if (event.key === 'Enter' && urlReady) {
			void submitUrl()
		}
	}

	function handlePaste(event: ClipboardEvent<HTMLInputElement>): void {
		const pasted = event.clipboardData.getData('text')
		const cleaned = cleanUrl(pasted)
		if (cleaned === pasted) return
		event.preventDefault()
		const input = event.currentTarget
		const start = input.selectionStart ?? wizardUrl.length
		const end = input.selectionEnd ?? wizardUrl.length
		setWizardUrl(wizardUrl.slice(0, start) + cleaned + wizardUrl.slice(end))
	}

	return (
		<InputGroup className="glow-tile h-14 rounded-2xl border-transparent px-1.5">
			<InputGroupAddon align="inline-start">
				<Link2 aria-hidden />
			</InputGroupAddon>
			<InputGroupInput ref={inputRef} type="url" value={wizardUrl} onChange={event => setWizardUrl(event.target.value)} onKeyDown={handleKeyDown} onPaste={handlePaste} placeholder={t('wizard.url.placeholder')} spellCheck={false} data-testid="profiles-main-input" className="text-title" />
			{hasInput ? (
				<InputGroupAddon align="inline-end">
					<InputGroupButton type="button" size="icon-sm" aria-label={t('wizard.url.clearAria')} onClick={handleClearUrl} data-testid="url-clear">
						<X aria-hidden />
					</InputGroupButton>
				</InputGroupAddon>
			) : (
				<InputGroupAddon align="inline-end">
					<Tooltip>
						<TooltipTrigger render={<InputGroupButton type="button" size="icon-sm" aria-label={t('wizard.url.pasteLink')} onClick={() => void handlePasteFromClipboard()} data-testid="url-paste" />}>
							<ClipboardPaste aria-hidden />
						</TooltipTrigger>
						<TooltipContent>{t('wizard.url.pasteLink')}</TooltipContent>
					</Tooltip>
				</InputGroupAddon>
			)}
		</InputGroup>
	)
}

function ActionRow({description, disabled = false, icon: Icon, onClick, testId, title}: {description: string; disabled?: boolean; icon: LucideIcon; onClick: () => void; testId: string; title: string}): ReactNode {
	// The name and what it does, both on the tile. These two sat behind a tooltip,
	// which hides the difference between them exactly when a reader is choosing
	// between the two. Focusable when disabled, so a disabled tile still answers.
	return (
		<Hint label={description}>
			<Button
				type="button"
				variant="ghost"
				disabled={disabled}
				focusableWhenDisabled
				aria-description={description}
				onClick={onClick}
				data-testid={testId}
				className="glow-tile h-auto min-h-16 justify-start gap-3 whitespace-normal rounded-xl border-transparent px-4 py-3 text-left transition-[filter,transform] duration-200 hover:bg-transparent hover:brightness-(--hover-brightness) active:translate-y-px"
			>
				<IconTile tone="lit">
					<Icon />
				</IconTile>
				<span className="min-w-0 flex-1">
					<span className="block text-title">{title}</span>
					<span className="block text-caption text-subtle-foreground">{description}</span>
				</span>
				<ChevronRight className="ms-auto text-muted-foreground" aria-hidden />
			</Button>
		</Hint>
	)
}
