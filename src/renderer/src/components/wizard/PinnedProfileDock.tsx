import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Check, PinOff} from 'lucide-react'
import {cn} from '@renderer/lib/utils.js'
import {useProfileDisplayName} from '@renderer/lib/profileName.js'
import {Button} from '../ui/button.js'
import {PROFILE_ICONS} from './downloadProfileVisuals.js'
import type {ProfilePickerOption} from './profilePickerOptions.js'
import {PINNED_PROFILE_SLOTS} from './pinnedProfiles.js'

// The URL screen's own strip, shown here as it will appear there: this screen
// is where it is made, so it is worth seeing rather than describing. Unpinning
// from a card is the same act as unpinning here, and both write the one list.
export function PinnedProfileDock({pinned, waiting, onUnpin}: {pinned: readonly ProfilePickerOption[]; waiting: number; onUnpin: (id: string) => void}): ReactNode {
	const {t} = useTranslation()
	const nameOf = useProfileDisplayName()

	return (
		<section className="flex flex-col gap-2.5 rounded-deck-panel border border-dashed border-border-strong bg-card p-3.5" data-testid="pinned-profile-dock">
			<div className="flex flex-wrap items-center justify-between gap-2">
				<span className="text-label uppercase text-subtle-foreground">{t('wizard.url.deck.pinnedDockTitle')}</span>
				<span className="text-deck-micro font-semibold text-muted-foreground" data-testid="pinned-profile-dock-count">
					{t('wizard.url.deck.pinnedDockCount', {used: pinned.length, total: PINNED_PROFILE_SLOTS})}
				</span>
			</div>
			<div className="grid grid-cols-2 gap-2.5 @2xl:grid-cols-3 @4xl:grid-cols-5">
				{pinned.map(option => {
					const Icon = PROFILE_ICONS[option.profile.icon]
					return (
						<div key={option.profile.id} className={cn('group relative flex flex-col gap-2 rounded-deck-tile border p-3.5 text-start', option.current ? 'border-primary bg-accent shadow-accent-soft' : 'border-border bg-secondary')} data-testid={`pinned-profile-${option.profile.id}`}>
							<span className="flex items-center justify-between">
								<span className={cn('grid size-[30px] place-items-center rounded-lg [&_svg]:size-4', option.current ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground')}>
									<Icon aria-hidden />
								</span>
								{option.current ? <Check aria-hidden className="size-4 text-selected" /> : null}
							</span>
							<span className="truncate text-deck-action font-bold">{nameOf(option.profile)}</span>
							<Button
								type="button"
								variant="ghost"
								size="icon-sm"
								onClick={() => onUnpin(option.profile.id)}
								aria-label={t('wizard.url.profile.unpinAria', {profileName: nameOf(option.profile)})}
								className="absolute end-1.5 top-1.5 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
								data-testid={`pinned-profile-${option.profile.id}-unpin`}
							>
								<PinOff aria-hidden />
							</Button>
						</div>
					)
				})}
			</div>
			<p className="text-deck-micro text-subtle-foreground" data-testid="pinned-profile-dock-meta">
				{waiting > 0 ? t('wizard.url.profile.pinnedFull', {count: PINNED_PROFILE_SLOTS}) : t('wizard.url.deck.pinnedDockMeta')}
			</p>
		</section>
	)
}
