import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {ArrowUpRight, PinOff} from 'lucide-react'
import {DndContext, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent} from '@dnd-kit/core'
import {SortableContext, horizontalListSortingStrategy, sortableKeyboardCoordinates, useSortable} from '@dnd-kit/sortable'
import {CSS} from '@dnd-kit/utilities'
import {KeyboardSortSensor} from '@renderer/lib/keyboardSortSensor.js'
import {cn} from '@renderer/lib/utils.js'
import {useProfileDisplayName} from '@renderer/lib/profileName.js'
import {Button} from '../ui/button.js'
import {PROFILE_ICONS} from './downloadProfileVisuals.js'
import type {ProfilePickerOption} from './profilePickerOptions.js'
import {PINNED_PROFILE_SLOTS} from './pinnedProfiles.js'

// The URL screen's own strip, shown here as it will appear there: this screen
// is where it is made, so it is worth seeing rather than describing. The cards
// drag against each other, and that order is the order the URL screen shows.
export function PinnedProfileDock({pinned, waiting, spec, onUnpin, onReorder, onPreview}: {pinned: readonly ProfilePickerOption[]; waiting: number; spec: (option: ProfilePickerOption) => string; onUnpin: (id: string) => void; onReorder: (id: string, targetId: string) => void; onPreview?: () => void}): ReactNode {
	const {t} = useTranslation()
	const nameOf = useProfileDisplayName()
	const sensors = useSensors(useSensor(PointerSensor, {activationConstraint: {distance: 6}}), useSensor(KeyboardSortSensor, {coordinateGetter: sortableKeyboardCoordinates}))
	const onDragEnd = ({active, over}: DragEndEvent): void => {
		if (over && active.id !== over.id) onReorder(String(active.id), String(over.id))
	}

	return (
		<section className="flex flex-col gap-3 rounded-deck-panel border border-dashed border-border-strong bg-card p-3.5" data-testid="pinned-profile-dock">
			<div className="flex flex-wrap items-center justify-between gap-2">
				<span className="flex items-center gap-2">
					<span className="size-1.5 rounded-full bg-primary" aria-hidden />
					<span className="text-label uppercase text-subtle-foreground">{t('wizard.url.deck.pinnedDockTitle')}</span>
					<span className="rounded-full border border-border bg-secondary px-2 py-[2px] font-mono text-deck-micro font-semibold text-muted-foreground" data-testid="pinned-profile-dock-count">
						{t('wizard.url.deck.pinnedDockCount', {used: pinned.length, total: PINNED_PROFILE_SLOTS})}
					</span>
				</span>
				<span className="flex flex-wrap items-center gap-2.5">
					<span className="text-deck-micro text-subtle-foreground" data-testid="pinned-profile-dock-meta">
						{waiting > 0 ? t('wizard.url.profile.pinnedFull', {count: PINNED_PROFILE_SLOTS}) : t('wizard.url.deck.pinnedDockMeta')}
					</span>
					{onPreview ? (
						<Button type="button" variant="outline" size="sm" onClick={onPreview} className="rounded-full" data-testid="pinned-profile-dock-preview">
							{t('wizard.url.profile.previewOnUrl')}
							<ArrowUpRight data-icon="inline-end" />
						</Button>
					) : null}
				</span>
			</div>
			<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
				<SortableContext items={pinned.map(option => option.profile.id)} strategy={horizontalListSortingStrategy}>
					<div className="grid grid-cols-2 gap-2.5 @2xl:grid-cols-3 @4xl:grid-cols-5">
						{pinned.map(option => (
							<PinnedCard key={option.profile.id} option={option} name={nameOf(option.profile)} spec={spec(option)} onUnpin={onUnpin} />
						))}
					</div>
				</SortableContext>
			</DndContext>
		</section>
	)
}

function PinnedCard({option, name, spec, onUnpin}: {option: ProfilePickerOption; name: string; spec: string; onUnpin: (id: string) => void}): ReactNode {
	const {t} = useTranslation()
	const Icon = PROFILE_ICONS[option.profile.icon]
	const {attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging} = useSortable({id: option.profile.id, attributes: {roleDescription: t('wizard.url.profile.movableProfile')}})

	return (
		<div
			ref={setNodeRef}
			{...listeners}
			{...attributes}
			style={{transform: CSS.Translate.toString(transform), transition}}
			className={cn('group relative flex touch-none flex-col gap-2 rounded-deck-tile border p-3.5 text-start', option.current ? 'border-primary bg-accent shadow-accent-soft' : 'border-border bg-secondary', isDragging ? 'z-20 cursor-grabbing outline-2 outline-offset-2 outline-primary/70' : 'cursor-grab')}
			data-testid={`pinned-profile-${option.profile.id}`}
		>
			<span className="flex items-center justify-between">
				<span ref={setActivatorNodeRef} className={cn('grid size-[30px] place-items-center rounded-lg [&_svg]:size-4', option.current ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground')}>
					<Icon aria-hidden />
				</span>
				<Button
					type="button"
					variant="ghost"
					size="icon-sm"
					onClick={() => onUnpin(option.profile.id)}
					aria-label={t('wizard.url.profile.unpinAria', {profileName: name})}
					className="opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
					data-testid={`pinned-profile-${option.profile.id}-unpin`}
				>
					<PinOff aria-hidden />
				</Button>
			</span>
			<span className="flex flex-col gap-0.5">
				<span className="truncate text-deck-action font-bold">{name}</span>
				<span className="truncate text-deck-micro text-muted-foreground">{spec}</span>
			</span>
		</div>
	)
}
