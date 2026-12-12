import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import type {ParseKeys} from 'i18next'
import {Archive, BookOpen, Captions, Clapperboard, Download, FileAudio, Headphones, Music, Scissors, SlidersHorizontal, type LucideIcon} from 'lucide-react'
import {DOWNLOAD_PROFILE_ICONS, DOWNLOAD_PROFILE_NAME_MAX} from '@shared/schemas.js'
import type {DownloadProfileIcon} from '@shared/types.js'
import type {DownloadProfileDraftAction} from '../../store/wizard/downloadProfileDraft.js'
import {Field, FieldLabel} from '../ui/field.js'
import {Input} from '../ui/input.js'
import {Switch} from '../ui/switch.js'
import {PINNED_PROFILE_SLOTS} from './pinnedProfiles.js'
import {ToggleGroup, ToggleGroupItem} from '../ui/toggle-group.js'
import {Panel} from '../shared/Panel.js'
import {Hint} from '../shared/Hint.js'
import {isBuiltinDownloadProfileId} from '@shared/downloadProfiles.js'
import {useProfileDisplayName} from '@renderer/lib/profileName.js'

const PROFILE_ICON_META = {
	controls: {labelKey: 'wizard.profileEditor.icon.controls', icon: SlidersHorizontal},
	download: {labelKey: 'wizard.profileEditor.icon.download', icon: Download},
	video: {labelKey: 'wizard.profileEditor.icon.video', icon: Clapperboard},
	captions: {labelKey: 'wizard.profileEditor.icon.captions', icon: Captions},
	audio: {labelKey: 'wizard.profileEditor.icon.audio', icon: FileAudio},
	music: {labelKey: 'wizard.profileEditor.icon.music', icon: Music},
	podcast: {labelKey: 'wizard.profileEditor.icon.podcast', icon: Headphones},
	classes: {labelKey: 'wizard.profileEditor.icon.classes', icon: BookOpen},
	clip: {labelKey: 'wizard.profileEditor.icon.clip', icon: Scissors},
	archive: {labelKey: 'wizard.profileEditor.icon.archive', icon: Archive}
} as const satisfies Record<DownloadProfileIcon, {labelKey: ParseKeys; icon: LucideIcon}>

const PROFILE_ICON_OPTIONS = DOWNLOAD_PROFILE_ICONS.map(value => ({value, ...PROFILE_ICON_META[value]}))

interface ProfileIdentityPanelProps {
	profileId: string | null
	profileName: string | null
	// Shown while a custom profile's name is empty: what it saves under.
	fallbackName: string
	profileIcon: DownloadProfileIcon
	// Pinning is not part of the draft: it takes effect at once, as it does
	// from a profile card, so there is nothing to save or discard.
	pinned: boolean
	onTogglePinned?: () => void
	onAction: (action: DownloadProfileDraftAction) => void
}

// The profile editor's Identity panel: the profile name with its icon picker.
export function ProfileIdentityPanel({profileId, profileName, fallbackName, profileIcon, pinned, onTogglePinned, onAction}: ProfileIdentityPanelProps): ReactNode {
	const {t} = useTranslation()
	const nameOf = useProfileDisplayName()
	// A built-in's own name fills the field until the user types one, and comes
	// back as the placeholder when they clear it.
	const ownName = profileId !== null && isBuiltinDownloadProfileId(profileId) ? nameOf({id: profileId}) : undefined
	const builtin = profileId !== null && isBuiltinDownloadProfileId(profileId)

	return (
		<Panel
			title={t('wizard.profileEditor.panel.identity.title')}
			description={t('wizard.profileEditor.panel.identity.description')}
			action={
				builtin ? (
					<span className="rounded-full border border-border bg-card px-2.5 py-[3px] text-deck-micro font-semibold text-muted-foreground" data-testid="profiles-editor-builtin-badge">
						{t('wizard.url.profile.builtin')}
					</span>
				) : undefined
			}
		>
			<Field className="gap-2">
				<FieldLabel htmlFor="profile-name">{t('wizard.profileEditor.field.nameAndIcon')}</FieldLabel>
				<ToggleGroup
					variant="outline"
					value={[profileIcon]}
					onValueChange={value => {
						const next = value[0] as DownloadProfileIcon | undefined
						if (next) onAction({type: 'set-profile-icon', profileIcon: next})
					}}
					spacing={1}
					className="flex flex-wrap gap-1.5"
					aria-label={t('wizard.profileEditor.field.icon')}
				>
					{PROFILE_ICON_OPTIONS.map(option => {
						const Icon = option.icon
						return (
							<Hint key={option.value} label={t(option.labelKey)}>
								<ToggleGroupItem value={option.value} size="lg" className="size-9 rounded-deck-chip" data-testid={`profiles-editor-icon-${option.value}`}>
									<Icon aria-hidden />
									<span className="sr-only">{t(option.labelKey)}</span>
								</ToggleGroupItem>
							</Hint>
						)
					})}
				</ToggleGroup>
				<Input id="profile-name" value={profileName ?? ownName ?? ''} placeholder={ownName ?? fallbackName} maxLength={DOWNLOAD_PROFILE_NAME_MAX} onChange={event => onAction({type: 'set-profile-name', profileName: event.target.value})} className="h-10" data-testid="profiles-editor-name" />
			</Field>
			{onTogglePinned ? (
				<div className="mt-3 flex items-center justify-between gap-3 rounded-deck-chip border border-border bg-card px-3 py-2.5">
					<span className="flex min-w-0 flex-col">
						<span className="text-deck-action font-semibold">{t('wizard.profileEditor.field.pinToUrl')}</span>
						<span className="text-deck-micro text-subtle-foreground">{t('wizard.profileEditor.field.pinToUrlHint', {count: PINNED_PROFILE_SLOTS})}</span>
					</span>
					<Switch checked={pinned} onCheckedChange={onTogglePinned} aria-label={t('wizard.profileEditor.field.pinToUrl')} data-testid="profiles-editor-pin" />
				</div>
			) : null}
		</Panel>
	)
}
