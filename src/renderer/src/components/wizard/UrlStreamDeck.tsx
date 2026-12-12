import {useMemo, useRef, useState, type ClipboardEvent, type KeyboardEvent, type ReactNode} from 'react'
import type {TFunction} from 'i18next'
import {useTranslation} from 'react-i18next'
import {Check, ChevronDown, ClipboardPaste, Download, FolderOpen, Link2, PenLine, Wand2, X} from 'lucide-react'
import {cleanUrl} from '@shared/cleanUrl.js'
import {classifyPastedText} from '@shared/clipboardLinks.js'
import {videoListKind} from '@shared/urlIntent.js'
import type {DownloadProfile} from '@shared/types.js'
import {cn} from '@renderer/lib/utils.js'
import {notify} from '@renderer/lib/notify.js'
import {useProfileDisplayName} from '@renderer/lib/profileName.js'
import type {DownloadHomeView, DownloadInputType} from '../../store/downloadHomeView.js'
import {useAppStore} from '../../store/useAppStore.js'
import {Button} from '../ui/button.js'
import {Popover, PopoverTrigger} from '../ui/popover.js'
import {Hint} from '../shared/Hint.js'
import {buildBulkUrlPreview} from './bulkUrlPreview.js'
import {buildDownloadProfileActionModel} from './downloadProfileActions.js'
import {ProfilePickerMenu} from './ProfilePicker.js'
import {ProfileSummaryContent} from './ProfileSummaryContent.js'
import {DOWNLOAD_LIST_KEY, LIST_KIND_ICONS} from './listKindCopy.js'
import {PROFILE_ICONS} from './downloadProfileVisuals.js'

// What the line under the heading says. With nothing pasted it is the deck's
// own subtitle; once there is a link it says what that link is and what the
// buttons below will do with it.
function deckGuidance({activeProfileName, hasInput, inputType, t}: {activeProfileName: string; hasInput: boolean; inputType: DownloadInputType | null; t: TFunction}): string {
	if (!hasInput) return t('wizard.url.deck.subtitle')
	if (inputType === 'Playlist URL' || inputType === 'Channel URL' || inputType === 'Search URL') return t('wizard.url.mascotCollection', {profileName: activeProfileName})
	if (inputType === 'Mixed URL') return t('wizard.url.mascotVideoInList')
	if (inputType === 'Single URL') return t('wizard.url.mascotSingle', {profileName: activeProfileName})
	return t('wizard.url.quickSingleOnly')
}

// How many profiles the one-click strip holds before the rest wait behind
// "all profiles": five across is the widest row that keeps a name on one line.
const STRIP_SIZE = 5

interface UrlStreamDeckProps {
	view: DownloadHomeView
	onEditProfile: (profile: DownloadProfile | null) => void
	onManageProfiles: () => void
}

// One deck down the middle of the canvas: what you pasted, what will happen to
// it, and where it lands. A batch is the same deck with more lines in it, so
// there is no second screen and no dialog for it.
export function UrlStreamDeck({view, onEditProfile, onManageProfiles}: UrlStreamDeckProps): ReactNode {
	const {t} = useTranslation()
	const {activeProfile, activeProfileDestination, activeProfileDestinationDetailKey, hasInput, inputType, profilesPrefs, quickDownload, setActiveDownloadProfile, setWizardUrl, submitUrl, urlReady, wizardUrl} = view
	const bulkQuickDownload = useAppStore(state => state.bulkQuickDownload)
	const startBulkUrls = useAppStore(state => state.startBulkUrls)
	const nameOf = useProfileDisplayName()
	const model = buildDownloadProfileActionModel(profilesPrefs)
	const inputRef = useRef<HTMLTextAreaElement>(null)
	const [menuOpen, setMenuOpen] = useState(false)
	const profileName = nameOf(activeProfile)

	// Where the deck morphs: one line is a link, more than one is a batch. The
	// text decides, so nothing has to be switched by hand.
	const preview = useMemo(() => buildBulkUrlPreview(wizardUrl), [wizardUrl])
	const lines = wizardUrl.split('\n').filter(line => line.trim().length > 0)
	// More than one link, however they were separated -- lines, commas, spaces.
	const batch = lines.length > 1 || preview.accepted.length + preview.rejected.length > 1
	const listKind = batch ? null : videoListKind(wizardUrl.trim())
	const ready = batch ? preview.canConfirm : urlReady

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
		setWizardUrl(pasted.kind === 'bulk' ? pasted.raw : pasted.url)
		inputRef.current?.focus()
	}

	function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>): void {
		// Enter sends; a batch is built with Shift+Enter, or pasted whole.
		if (event.key !== 'Enter' || event.shiftKey || !ready) return
		event.preventDefault()
		runQuick()
	}

	// A link pasted with tracking parameters is cleaned as it lands.
	function handlePaste(event: ClipboardEvent<HTMLTextAreaElement>): void {
		const pasted = event.clipboardData.getData('text')
		if (classifyPastedText(pasted).kind === 'bulk') return
		const cleaned = cleanUrl(pasted)
		if (cleaned === pasted) return
		event.preventDefault()
		const field = event.currentTarget
		const start = field.selectionStart ?? wizardUrl.length
		const end = field.selectionEnd ?? wizardUrl.length
		setWizardUrl(wizardUrl.slice(0, start) + cleaned + wizardUrl.slice(end))
	}

	function runQuick(): void {
		if (!ready) return
		if (batch) {
			void bulkQuickDownload(buildBulkUrlPreview(wizardUrl).acceptedUrls)
			return
		}
		void quickDownload({url: wizardUrl, entry: 'url-tab'})
	}

	// The one video out of a list it sits in, rather than the list.
	function runThisVideo(): void {
		if (!ready) return
		void quickDownload({url: wizardUrl, entry: 'url-tab', playlistMode: 'video'})
	}

	function runInteractive(): void {
		if (!ready) return
		if (batch) {
			startBulkUrls(buildBulkUrlPreview(wizardUrl).acceptedUrls)
			return
		}
		void submitUrl()
	}

	const quickLabel = listKind ? t(DOWNLOAD_LIST_KEY[listKind]) : t('wizard.url.quickDownload')
	const QuickIcon = listKind ? LIST_KIND_ICONS[listKind] : Download

	return (
		<div className="@container flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-7 pb-8 pt-[26px]" data-testid="url-stream-deck">
			<div className="my-auto flex w-full max-w-[52.5rem] flex-col gap-[18px]">
				<header className="flex flex-col gap-4 px-1 py-0.5 @3xl:flex-row @3xl:items-end @3xl:justify-between" data-testid="profiles-heading">
					<div>
						<h1 className="text-[28px] font-extrabold leading-[1.1] tracking-[-0.03em]">
							{t('wizard.url.deck.headingLead')} <span className="text-selected">{t('wizard.url.deck.headingAccent')}</span>
						</h1>
						<p className="mt-[5px] text-[14px] text-muted-foreground" data-testid="profiles-guidance">
							{deckGuidance({activeProfileName: profileName, hasInput, inputType, t})}
						</p>
					</div>
					<div className="inline-flex w-fit shrink-0 gap-[2px] rounded-[10px] border border-border bg-card p-[3px]" role="tablist" aria-label={t('wizard.url.deck.modeLabel')} data-testid="deck-modes">
						<ModeTab active={!batch} label={t('wizard.url.deck.modeSmart')} testId="deck-mode-smart" />
						<ModeTab active={batch} label={t('wizard.url.deck.modeBatch')} testId="deck-mode-batch" />
					</div>
				</header>

				<div className="stream-deck-card overflow-hidden rounded-[20px] border-border-strong bg-card [border-width:1.5px] transition-colors focus-within:border-primary" data-testid="deck-composer">
					<div className="flex items-start gap-3 px-[18px] pb-3 pt-4">
						<span className="mt-px grid size-[38px] shrink-0 place-items-center rounded-[11px] bg-accent text-[color:var(--selected-foreground)]">
							<Link2 aria-hidden className="size-[18px]" />
						</span>
						<textarea
							ref={inputRef}
							rows={batch ? 4 : 1}
							value={wizardUrl}
							onChange={event => setWizardUrl(event.target.value)}
							onKeyDown={handleKeyDown}
							onPaste={handlePaste}
							placeholder={batch ? t('wizard.url.deck.batchPlaceholder') : t('wizard.url.deck.placeholder')}
							spellCheck={false}
							aria-label={t('wizard.url.heading')}
							className="max-h-40 min-h-9 w-full flex-1 resize-none bg-transparent text-[16px] font-medium leading-[1.45] outline-none placeholder:text-subtle-foreground"
							data-testid="profiles-main-input"
						/>
						<span className="flex shrink-0 gap-1.5">
							{hasInput ? (
								<DeckIconButton label={t('wizard.url.clearAria')} onClick={clearUrl} testId="url-clear">
									<X aria-hidden />
								</DeckIconButton>
							) : (
								<DeckIconButton label={t('wizard.url.pasteLink')} onClick={() => void pasteFromClipboard()} testId="url-paste">
									<ClipboardPaste aria-hidden />
								</DeckIconButton>
							)}
						</span>
					</div>

					{batch ? (
						<div className="flex items-center justify-between gap-2 border-t border-border px-[18px] py-2.5 text-[12.5px]" data-testid="deck-batch-summary">
							<span className="flex items-center gap-2">
								<strong>{t('wizard.url.deck.batchReady', {count: preview.accepted.length})}</strong>
								{preview.rejected.length > 0 ? <span className="rounded-md bg-accent px-2 py-0.5 text-[11.5px] font-semibold text-selected">{t('wizard.url.deck.dedupe', {count: preview.rejected.length})}</span> : null}
							</span>
							<span className="text-subtle-foreground">{t('wizard.url.deck.batchScope')}</span>
						</div>
					) : null}

					<div className="flex flex-wrap items-center gap-3 border-t border-border bg-secondary px-4 py-3 @2xl:flex-nowrap" data-testid="deck-dock">
						<div className="flex min-w-0 flex-wrap items-center gap-2 @2xl:flex-nowrap">
							<span className="flex shrink-0 items-center gap-2" data-testid="profiles-active-profile-card">
								<Popover open={menuOpen} onOpenChange={setMenuOpen}>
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
												<button
													type="button"
													className="inline-flex items-center gap-2 rounded-[10px] border border-border-strong bg-card px-[11px] py-[7px] text-[13px] font-bold transition-colors hover:border-primary"
													aria-label={t('wizard.url.profile.switchAria', {profileName})}
													data-testid="profiles-active-profile-trigger"
												>
													<ActiveProfileIcon profile={activeProfile} />
													<span className="max-w-44 shrink-0 truncate">{profileName}</span>
													<span className="hidden shrink-0 text-[11.5px] font-medium text-subtle-foreground @xl:inline">{profileSpec(activeProfile, t)}</span>
													<ChevronDown aria-hidden className="size-3.5 text-subtle-foreground" />
												</button>
											}
										/>
									</Hint>
									<ProfilePickerMenu
										layout="grid"
										options={model.options}
										editProfile={activeProfile}
										onPickProfile={ref => {
											void setActiveDownloadProfile(ref)
											setMenuOpen(false)
										}}
										onEditProfile={onEditProfile}
										onNewProfile={() => onEditProfile(null)}
										onManageProfiles={onManageProfiles}
										onClose={() => setMenuOpen(false)}
										testIdPrefix="profiles"
									/>
								</Popover>
								<DeckIconButton label={t('wizard.url.profile.editActive')} onClick={() => onEditProfile(activeProfile)} testId="profiles-edit-active-profile">
									<PenLine aria-hidden />
								</DeckIconButton>
							</span>
							{activeProfileDestination.trim() ? (
								// Read-only here: the profile owns where it saves, so the hint
								// says which rule produced this path and where to change it.
								<Hint
									label={
										<span className="flex max-w-xs flex-col gap-1" data-testid="profiles-profile-destination-hint">
											<span className="wrap-anywhere font-mono text-xs">{activeProfileDestination}</span>
											<span className="text-muted-foreground">{t(activeProfileDestinationDetailKey)}</span>
											<span>{t('wizard.url.profile.destinationEditHint')}</span>
										</span>
									}
								>
									<button
										type="button"
										onClick={() => onEditProfile(activeProfile)}
										className="inline-flex min-w-0 items-center gap-1.5 rounded-[9px] border border-transparent px-2.5 py-[7px] text-[12.5px] font-medium text-muted-foreground transition-colors hover:border-border hover:text-foreground"
										data-testid="profiles-profile-destination"
									>
										<FolderOpen aria-hidden className="size-4 shrink-0" />
										<span className="sr-only">{t('wizard.url.profile.savesTo')}</span>
										<span className="truncate font-mono text-[11.5px]">{activeProfileDestination}</span>
									</button>
								</Hint>
							) : null}
						</div>
						<div className="ms-auto flex shrink-0 items-center gap-2">
							{listKind ? (
								<Hint label={t('wizard.url.thisVideoTooltip', {profileName})}>
									<button
										type="button"
										aria-disabled={!ready}
										onClick={runThisVideo}
										className={cn('inline-flex items-center gap-[7px] rounded-[10px] border border-border-strong bg-card px-3.5 py-[9px] text-[13px] font-semibold transition-colors hover:border-primary', !ready && 'cursor-default opacity-50')}
										data-testid="profiles-quick-download-video"
									>
										{t('wizard.url.thisVideo')}
									</button>
								</Hint>
							) : null}
							<Hint label={t('wizard.url.fetchFormatsTooltip')}>
								<button
									type="button"
									aria-disabled={!ready}
									onClick={runInteractive}
									className={cn('inline-flex items-center gap-[7px] rounded-[10px] border border-border-strong bg-card px-3.5 py-[9px] text-[13px] font-semibold transition-colors hover:border-primary', !ready && 'cursor-default opacity-50')}
									data-testid="profiles-interactive-download"
								>
									<Wand2 aria-hidden className="size-4" />
									{listKind ? t('wizard.url.interactiveDownloadAsks') : t('wizard.url.interactiveDownload')}
								</button>
							</Hint>
							<Hint label={t('wizard.url.quickDownloadTooltip', {profileName})}>
								<button
									type="button"
									aria-disabled={!ready}
									onClick={runQuick}
									className={cn('inline-flex items-center gap-[7px] rounded-[10px] bg-primary px-[18px] py-[9px] text-[13.5px] font-extrabold text-primary-foreground shadow-[0_6px_22px_rgba(167,255,0,0.28)] transition-transform hover:-translate-y-px', !ready && 'cursor-default opacity-50 hover:translate-y-0')}
									data-testid="profiles-quick-download"
									data-list-kind={listKind ?? undefined}
								>
									<QuickIcon aria-hidden className="size-4" />
									{quickLabel}
								</button>
							</Hint>
						</div>
					</div>
				</div>

				<section className="flex flex-col gap-2.5" data-testid="deck-profile-strip-section">
					<div className="flex items-center justify-between px-1 text-[12px] font-bold uppercase tracking-[0.08em] text-subtle-foreground">
						<span>{t('wizard.url.deck.quickProfiles')}</span>
						<button type="button" onClick={onManageProfiles} className="uppercase tracking-[0.08em] transition-colors hover:text-foreground" data-testid="deck-all-profiles">
							{t('wizard.url.deck.allProfiles', {count: model.options.length})}
						</button>
					</div>
					<div className="grid grid-cols-2 gap-2.5 @2xl:grid-cols-3 @4xl:grid-cols-5" data-testid="deck-profile-strip">
						{model.options.slice(0, STRIP_SIZE).map(option => (
							<ProfileStripCard key={option.profile.id} profile={option.profile} current={option.current} name={nameOf(option.profile)} spec={profileSpec(option.profile, t)} onPick={() => void setActiveDownloadProfile(option.ref)} />
						))}
					</div>
				</section>

				{/* What the next pull will produce, before it is asked for: the folder
				    the active profile resolves to, and the file that lands in it. */}
				<div className="flex flex-wrap items-center justify-between gap-3 rounded-[13px] border border-dashed border-border-strong bg-card px-4 py-[11px] text-[12.5px]" data-testid="deck-blueprint">
					<span className="flex min-w-0 flex-wrap items-center gap-2">
						<span className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-muted-foreground">{t('wizard.url.deck.output')}</span>
						<span className="truncate font-mono text-[12px] text-muted-foreground">{activeProfileDestination}</span>
					</span>
				</div>
			</div>
		</div>
	)
}

function ActiveProfileIcon({profile}: {profile: DownloadProfile}): ReactNode {
	const Icon = PROFILE_ICONS[profile.icon]
	return <Icon aria-hidden className="size-4 shrink-0 text-selected" />
}

function ModeTab({active, label, testId}: {active: boolean; label: string; testId: string}): ReactNode {
	// Which shape the text already is, not a switch: the deck follows the lines.
	return (
		<span role="tab" aria-selected={active} className={cn('inline-flex items-center gap-1.5 rounded-[7px] px-3 py-1.5 text-[12.5px] font-semibold transition-colors', active ? 'bg-popover text-selected' : 'text-muted-foreground')} data-testid={testId}>
			{label}
		</span>
	)
}

function DeckIconButton({children, label, onClick, testId}: {children: ReactNode; label: string; onClick: () => void; testId: string}): ReactNode {
	return (
		<Hint label={label}>
			<Button type="button" variant="outline" size="icon" aria-label={label} onClick={onClick} className="size-[34px] rounded-[9px] border-border text-muted-foreground [background-color:var(--card)] [&_svg]:size-4" data-testid={testId}>
				{children}
			</Button>
		</Hint>
	)
}

// What a profile does, in the words the editor already uses for it: the codec
// pair for video, and for the other two what they fetch at all.
function profileSpec(profile: DownloadProfile, t: TFunction): string {
	if (profile.media.kind === 'audio-only') return t('wizard.formats.kind.audio')
	if (profile.media.kind === 'subtitles-only') return t('wizard.formats.kind.subtitles')
	return profile.media.goal === 'smart-tv' ? t('wizard.profileEditor.goal.smartTv.tag') : t('wizard.profileEditor.goal.bestPicture.tag')
}

function ProfileStripCard({current, name, onPick, profile, spec}: {current: boolean; name: string; onPick: () => void; profile: DownloadProfile; spec: string}): ReactNode {
	const Icon = PROFILE_ICONS[profile.icon]
	return (
		<button
			type="button"
			aria-pressed={current}
			onClick={onPick}
			className={cn('relative flex flex-col gap-2 rounded-[14px] border p-[13px] text-left transition-all hover:-translate-y-px', current ? 'border-primary bg-accent shadow-[0_8px_24px_rgba(167,255,0,0.12)]' : 'border-border bg-card hover:border-border-strong')}
			data-testid={`deck-profile-${profile.id}`}
		>
			<span className="flex items-center justify-between">
				<span className={cn('grid size-[30px] place-items-center rounded-lg [&_svg]:size-4', current ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground')}>
					<Icon aria-hidden />
				</span>
				{current ? <Check aria-hidden className="size-4 text-selected" /> : null}
			</span>
			<span className="flex flex-col gap-0.5">
				<span className="truncate text-[13px] font-bold leading-[1.2]">{name}</span>
				<span className="truncate text-[11.5px] text-muted-foreground">{spec}</span>
			</span>
		</button>
	)
}
