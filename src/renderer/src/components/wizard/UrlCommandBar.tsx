import {useId, useRef, useState, type ClipboardEvent, type KeyboardEvent, type ReactNode} from 'react'
import type {TFunction} from 'i18next'
import {useTranslation} from 'react-i18next'
import {ChevronDown, ClipboardPaste, Download, Folder, Link2, ListPlus, PenLine, Wand2, X} from 'lucide-react'
import {cleanUrl} from '@shared/cleanUrl.js'
import {classifyPastedText} from '@shared/clipboardLinks.js'
import {videoListKind} from '@shared/urlIntent.js'
import type {DownloadProfile, DownloadProfileRef} from '@shared/types.js'
import {cn} from '@renderer/lib/utils.js'
import {notify} from '@renderer/lib/notify.js'
import {useProfileDisplayName} from '@renderer/lib/profileName.js'
import type {DownloadHomeView, DownloadInputType} from '../../store/downloadHomeView.js'
import {Button} from '../ui/button.js'
import {Popover, PopoverTrigger} from '../ui/popover.js'
import {Tooltip, TooltipContent, TooltipTrigger} from '../ui/tooltip.js'
import {Hint} from '../shared/Hint.js'
import {buildDownloadProfileActionModel} from './downloadProfileActions.js'
import {ProfilePickerMenu} from './ProfilePicker.js'
import {ProfileSummaryContent} from './ProfileSummaryContent.js'
import {DOWNLOAD_LIST_KEY, LIST_KIND_ICONS} from './listKindCopy.js'
import {UrlKindBadge} from './UrlKindBadge.js'

// What the line under the heading says, which depends on what was pasted. The
// old card was tight enough that the longest of these had to hide in a hint on
// the heading; this screen has the room to simply say it.
function downloadGuidance({activeProfileName, hasActiveDownloads, hasInput, inputType, t}: {activeProfileName: string; hasActiveDownloads: boolean; hasInput: boolean; inputType: DownloadInputType | null; t: TFunction}): string {
	if (!hasInput) return hasActiveDownloads ? t('wizard.url.mascotBusy') : t('wizard.url.mascotIdle')
	if (inputType === 'Playlist URL' || inputType === 'Channel URL' || inputType === 'Search URL') return t('wizard.url.mascotCollection', {profileName: activeProfileName})
	if (inputType === 'Mixed URL') return t('wizard.url.mascotVideoInList')
	if (inputType === 'Single URL') return t('wizard.url.mascotSingle', {profileName: activeProfileName})
	return t('wizard.url.quickSingleOnly')
}

interface UrlCommandBarProps {
	view: DownloadHomeView
	defaultProfileMenuOpen: boolean
	onEditProfile: (profile: DownloadProfile | null) => void
	onManageProfiles: () => void
	onOpenBulk: () => void
	onPasteBulk: (raw: string) => void
}

// The screen asks for one thing, so the screen is one thing: a line to put a
// link in, with the action that acts on it inside the same line. Everything
// else -- what the link is, which profile will take it, where it lands -- is a
// single quiet row beneath, and the two other ways in are text, not tiles.
export function UrlCommandBar({view, defaultProfileMenuOpen, onEditProfile, onManageProfiles, onOpenBulk, onPasteBulk}: UrlCommandBarProps): ReactNode {
	const {t} = useTranslation()
	const {activeProfile, activeProfileDestination, activeProfileDestinationDetailKey, hasActiveDownloads, hasInput, inputType, profilesPrefs, quickDownload, setActiveDownloadProfile, setWizardUrl, submitUrl, urlReady, wizardUrl} = view
	const nameOf = useProfileDisplayName()
	const model = buildDownloadProfileActionModel(profilesPrefs)
	const listKind = videoListKind(wizardUrl.trim())
	const profileName = nameOf(activeProfile)
	const inputRef = useRef<HTMLInputElement>(null)
	const destinationDetail = t(activeProfileDestinationDetailKey)
	const guidance = downloadGuidance({activeProfileName: profileName, hasActiveDownloads, hasInput, inputType, t})
	const downloadDescriptionId = useId()
	const videoDescriptionId = useId()

	function clearUrl(): void {
		setWizardUrl('')
		inputRef.current?.focus()
	}

	async function pasteFromClipboard(): Promise<void> {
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
		if (event.key !== 'Enter' || !urlReady) return
		// Enter takes the no-question path, the same one the big button takes.
		void quickDownload({url: wizardUrl, entry: 'url-tab'})
	}

	// A link pasted with tracking parameters is cleaned as it lands, not after.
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

	const downloadLabel = listKind ? t(DOWNLOAD_LIST_KEY[listKind]) : t('wizard.url.quickDownload')
	const DownloadIcon = listKind ? LIST_KIND_ICONS[listKind] : Download
	const blocked = !urlReady

	return (
		<div className="mx-auto flex w-full max-w-2xl flex-col gap-7" data-testid="url-command-bar">
			<header className="flex flex-col items-center gap-2 text-center" data-testid="profiles-heading">
				<h1 className="text-display">{t('wizard.url.heading')}</h1>
				<p className="text-body text-subtle-foreground" data-testid="profiles-guidance">
					{guidance}
				</p>
			</header>

			<div className="url-command-row flex w-full items-center gap-1.5 rounded-2xl border border-border bg-card p-1.5 ps-4 transition-[box-shadow,border-color] focus-within:border-primary/60 focus-within:ring-[3px] focus-within:ring-ring/40">
				<Link2 aria-hidden className="size-4 shrink-0 text-subtle-foreground" />
				<input
					ref={inputRef}
					type="url"
					value={wizardUrl}
					onChange={event => setWizardUrl(event.target.value)}
					onKeyDown={handleKeyDown}
					onPaste={handlePaste}
					placeholder={t('wizard.url.placeholder')}
					spellCheck={false}
					aria-label={t('wizard.url.heading')}
					className="h-11 min-w-0 flex-1 bg-transparent text-title outline-none placeholder:text-subtle-foreground"
					data-testid="profiles-main-input"
				/>
				{hasInput ? (
					<Button type="button" variant="ghost" size="icon-sm" aria-label={t('wizard.url.clearAria')} onClick={clearUrl} data-testid="url-clear">
						<X aria-hidden />
					</Button>
				) : (
					<Hint label={t('wizard.url.pasteLink')}>
						<Button type="button" variant="ghost" size="icon-sm" aria-label={t('wizard.url.pasteLink')} onClick={() => void pasteFromClipboard()} data-testid="url-paste">
							<ClipboardPaste aria-hidden />
						</Button>
					</Hint>
				)}
				<Hint label={t('wizard.url.quickDownloadTooltip', {profileName})}>
					{/* aria-disabled, not disabled: the hint carries the profile, so the
					    button must still take hover and focus before a link is ready. */}
					<Button
						type="button"
						variant="glow"
						aria-disabled={blocked}
						aria-describedby={downloadDescriptionId}
						onClick={() => {
							if (!blocked) void quickDownload({url: wizardUrl, entry: 'url-tab'})
						}}
						className={cn('shrink-0 rounded-xl', blocked && 'cursor-default opacity-55 saturate-[0.65]')}
						data-testid="profiles-quick-download"
						data-list-kind={listKind ?? undefined}
					>
						<DownloadIcon data-icon="inline-start" aria-hidden />
						{downloadLabel}
					</Button>
				</Hint>
				<span id={downloadDescriptionId} className="sr-only">
					{t('wizard.url.quickDownloadTooltip', {profileName})}
				</span>
			</div>

			{listKind ? (
				<div className="-mt-4 flex justify-center">
					<Hint label={t('wizard.url.thisVideoTooltip', {profileName})}>
						<Button
							type="button"
							variant="outline"
							aria-disabled={blocked}
							aria-describedby={videoDescriptionId}
							onClick={() => {
								if (!blocked) void quickDownload({url: wizardUrl, entry: 'url-tab', playlistMode: 'video'})
							}}
							data-testid="profiles-quick-download-video"
						>
							{t('wizard.url.thisVideo')}
						</Button>
					</Hint>
					<span id={videoDescriptionId} className="sr-only">
						{t('wizard.url.thisVideoTooltip', {profileName})}
					</span>
				</div>
			) : null}

			<UrlMetaRow
				activeProfile={activeProfile}
				defaultProfileMenuOpen={defaultProfileMenuOpen}
				destination={activeProfileDestination}
				destinationDetail={destinationDetail}
				hasInput={hasInput}
				inputType={inputType}
				model={model}
				onEditProfile={onEditProfile}
				onManageProfiles={onManageProfiles}
				onPickProfile={ref => void setActiveDownloadProfile(ref)}
				profileName={profileName}
			/>

			{/* The two other ways in, as text rather than tiles: one link needs one
			    action, and these are what you reach for when it is not the plain one.
			    What each does stays in its hint, where the old rows kept it. */}
			<div className="flex flex-wrap items-center justify-center gap-1" data-testid="profiles-action-rows">
				<Hint label={t('wizard.url.fetchFormatsTooltip')}>
					<Button type="button" variant="ghost" disabled={!urlReady} focusableWhenDisabled aria-description={t('wizard.url.fetchFormatsTooltip')} onClick={() => void submitUrl()} data-testid="profiles-interactive-download">
						<Wand2 data-icon="inline-start" aria-hidden />
						{listKind ? t('wizard.url.interactiveDownloadAsks') : t('wizard.url.interactiveDownload')}
					</Button>
				</Hint>
				<Hint label={t('wizard.url.bulkTooltip')}>
					<Button type="button" variant="ghost" aria-description={t('wizard.url.bulkTooltip')} onClick={onOpenBulk} data-testid="profiles-bulk-urls">
						<ListPlus data-icon="inline-start" aria-hidden />
						{t('wizard.url.bulkButton')}
					</Button>
				</Hint>
			</div>
		</div>
	)
}

interface UrlMetaRowProps {
	activeProfile: DownloadProfile
	defaultProfileMenuOpen: boolean
	destination: string
	destinationDetail: string
	hasInput: boolean
	inputType: DownloadHomeView['inputType']
	model: ReturnType<typeof buildDownloadProfileActionModel>
	onEditProfile: (profile: DownloadProfile | null) => void
	onManageProfiles: () => void
	onPickProfile: (ref: DownloadProfileRef) => void
	profileName: string
}

// One line for the three facts about what is about to happen: what the link is,
// which profile takes it, where the file lands. They were three stacked cards.
// The profile keeps everything it could do there -- its summary on hover, the
// pencil that opens it, the rule behind the destination -- because a smaller
// control is only an improvement if it still answers the same questions.
function UrlMetaRow({activeProfile, defaultProfileMenuOpen, destination, destinationDetail, hasInput, inputType, model, onEditProfile, onManageProfiles, onPickProfile, profileName}: UrlMetaRowProps): ReactNode {
	const {t} = useTranslation()
	const [menuOpen, setMenuOpen] = useState(defaultProfileMenuOpen)
	const {ActiveIcon} = model
	const editActiveProfileLabel = t('wizard.url.profile.editActive')

	return (
		<div className="-mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-caption text-subtle-foreground" data-linked-control="quick-profile" data-testid="profiles-quick-preview">
			<UrlKindBadge hasInput={hasInput} inputType={inputType} />

			<Popover open={menuOpen} onOpenChange={setMenuOpen}>
				<span className="flex items-center gap-0.5" data-testid="profiles-active-profile-card">
					<Hint
						label={
							<span className="flex flex-col gap-1.5" data-testid="profiles-active-profile-hint">
								<span className="text-label uppercase text-muted-foreground">{t('wizard.url.profile.activeLabel')}</span>
								<ProfileSummaryContent profile={activeProfile} />
							</span>
						}
						delay={600}
					>
						<PopoverTrigger
							render={
								<Button type="button" variant="ghost" size="sm" className="gap-1.5 text-caption" aria-label={t('wizard.url.profile.switchAria', {profileName})} data-testid="profiles-active-profile-trigger">
									<ActiveIcon aria-hidden />
									<span className="max-w-48 truncate font-medium text-foreground">{profileName}</span>
									<ChevronDown aria-hidden className="text-muted-foreground transition-transform duration-200 group-aria-expanded/button:rotate-180" />
								</Button>
							}
						/>
					</Hint>
					<Tooltip>
						<TooltipTrigger
							render={props => (
								<Button {...props} type="button" variant="ghost" size="icon-sm" aria-label={editActiveProfileLabel} onClick={() => onEditProfile(activeProfile)} data-testid="profiles-edit-active-profile">
									<PenLine aria-hidden />
								</Button>
							)}
						/>
						<TooltipContent>{editActiveProfileLabel}</TooltipContent>
					</Tooltip>
				</span>
				<ProfilePickerMenu layout="grid" options={model.options} editProfile={activeProfile} onPickProfile={onPickProfile} onEditProfile={onEditProfile} onNewProfile={() => onEditProfile(null)} onManageProfiles={onManageProfiles} onClose={() => setMenuOpen(false)} testIdPrefix="profiles" />
			</Popover>

			{destination.trim() ? (
				// Read-only here: the profile owns where it saves, so the hint says
				// which rule produced this path and where to change it.
				<Hint
					label={
						<span className="flex max-w-xs flex-col gap-1" data-testid="profiles-profile-destination-hint">
							<span className="wrap-anywhere font-mono text-xs">{destination}</span>
							<span className="text-muted-foreground">{destinationDetail}</span>
							<span>{t('wizard.url.profile.destinationEditHint')}</span>
						</span>
					}
				>
					<span className="flex min-w-0 items-center gap-1.5" data-testid="profiles-profile-destination">
						<Folder aria-hidden className="size-3.5 shrink-0" />
						<span className="sr-only">{t('wizard.url.profile.savesTo')}</span>
						<span className="truncate font-mono">{destination}</span>
					</span>
				</Hint>
			) : null}
		</div>
	)
}
