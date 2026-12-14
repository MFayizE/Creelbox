import {useEffect, useRef, type ReactNode} from 'react'
import type {TFunction} from 'i18next'
import {Search} from 'lucide-react'
import {InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput} from '../ui/input-group.js'
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from '../ui/select.js'
import {QUEUE_MEDIA_KINDS, type QueueMediaKind, type QueueSearchFilters} from './queueFiltering.js'
import type {QueueTableColumnId} from './queueTablePreferences.js'

// The five orders the prototype offers, each one a column the table can already
// sort by, so the list and the column headers say the same thing.
const SORTS = [
	{id: 'addedAt', desc: true, labelKey: 'queue.sort.addedDesc'},
	{id: 'progressPercent', desc: true, labelKey: 'queue.sort.progressDesc'},
	{id: 'fileSize', desc: true, labelKey: 'queue.sort.sizeDesc'},
	{id: 'title', desc: false, labelKey: 'queue.sort.titleAsc'},
	{id: 'status', desc: false, labelKey: 'queue.sort.statusAsc'}
] as const satisfies readonly {id: QueueTableColumnId; desc: boolean; labelKey: string}[]

const SORT_LABEL_KEYS: Partial<Record<QueueTableColumnId, 'queue.sort.addedDesc' | 'queue.sort.progressDesc' | 'queue.sort.sizeDesc' | 'queue.sort.titleAsc' | 'queue.sort.statusAsc'>> = {
	addedAt: 'queue.sort.addedDesc',
	progressPercent: 'queue.sort.progressDesc',
	fileSize: 'queue.sort.sizeDesc',
	title: 'queue.sort.titleAsc',
	status: 'queue.sort.statusAsc'
}

function sortLabelKey(value: unknown): 'queue.sort.addedDesc' | 'queue.sort.progressDesc' | 'queue.sort.sizeDesc' | 'queue.sort.titleAsc' | 'queue.sort.statusAsc' {
	if (typeof value !== 'string') return 'queue.sort.addedDesc'
	const id = value.split(':')[0]
	return (id === undefined ? undefined : SORT_LABEL_KEYS[id as QueueTableColumnId]) ?? 'queue.sort.addedDesc'
}

// Spelled out rather than built from the kind, so every key the screen asks for
// is one the translation files can be checked against.
const MEDIA_LABEL_KEYS = {all: 'queue.find.media.all', video: 'queue.find.media.video', audio: 'queue.find.media.audio', subtitles: 'queue.find.media.subtitles'} as const satisfies Record<QueueMediaKind, string>

/**
 * Finding one download among many: what it is called, what it is, where it
 * came from.
 *
 * The site list is built from the queue itself rather than a fixed list of
 * sites, so it only ever offers somewhere a row actually came from.
 */
export function QueueFindBar({
	t,
	filters,
	sites,
	sort,
	onSortChange,
	onFiltersChange
}: {
	t: TFunction
	filters: QueueSearchFilters
	sites: readonly string[]
	sort: {id: string; desc: boolean} | null
	onSortChange: (id: QueueTableColumnId, desc: boolean) => void
	onFiltersChange: (filters: Partial<QueueSearchFilters>) => void
}): ReactNode {
	const searchRef = useRef<HTMLInputElement>(null)

	// Ctrl+F reaches the search box from anywhere on the screen, as it does in a
	// browser. Bound on the window so no row has to be focused first.
	useEffect(() => {
		const onKey = (event: KeyboardEvent): void => {
			if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'f') return
			event.preventDefault()
			searchRef.current?.focus()
			searchRef.current?.select()
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [])

	return (
		<div className="flex min-w-0 flex-wrap items-center gap-2 max-sm:w-full" data-testid="queue-find-bar">
			<InputGroup className="h-8 w-full min-w-0 shrink sm:w-56">
				<InputGroupAddon>
					<Search aria-hidden className="size-3.5 text-subtle-foreground" />
				</InputGroupAddon>
				<InputGroupInput ref={searchRef} value={filters.search} onChange={event => onFiltersChange({search: event.target.value})} placeholder={t('queue.find.placeholder')} aria-label={t('queue.find.placeholder')} data-testid="queue-search" />
				{filters.search === '' ? null : (
					<InputGroupAddon align="inline-end">
						<InputGroupButton type="button" onClick={() => onFiltersChange({search: ''})} data-testid="queue-search-clear">
							{t('queue.find.clear')}
						</InputGroupButton>
					</InputGroupAddon>
				)}
			</InputGroup>

			<Select value={filters.media} onValueChange={value => typeof value === 'string' && onFiltersChange({media: value})}>
				<SelectTrigger size="default" className="min-w-28" aria-label={t('queue.find.mediaLabel')} data-testid="queue-filter-media">
					<SelectValue>{value => t(MEDIA_LABEL_KEYS[(typeof value === 'string' ? value : 'all') as QueueMediaKind])}</SelectValue>
				</SelectTrigger>
				<SelectContent align="start">
					<SelectGroup>
						{QUEUE_MEDIA_KINDS.map(kind => (
							<SelectItem key={kind} value={kind}>
								{t(MEDIA_LABEL_KEYS[kind])}
							</SelectItem>
						))}
					</SelectGroup>
				</SelectContent>
			</Select>

			{/* The same five orders the column headers give, in one place. */}
			<Select
				value={sort ? `${sort.id}:${sort.desc ? 'desc' : 'asc'}` : ''}
				onValueChange={value => {
					if (typeof value !== 'string') return
					const [id, direction] = value.split(':')
					const picked = SORTS.find(entry => entry.id === id)
					if (picked) onSortChange(picked.id, direction === 'desc')
				}}
			>
				<SelectTrigger size="default" className="min-w-32" aria-label={t('queue.sort.label')} data-testid="queue-sort">
					<SelectValue>{value => t(sortLabelKey(value))}</SelectValue>
				</SelectTrigger>
				<SelectContent align="start">
					<SelectGroup>
						{SORTS.map(entry => (
							<SelectItem key={entry.id} value={`${entry.id}:${entry.desc ? 'desc' : 'asc'}`}>
								{t(entry.labelKey)}
							</SelectItem>
						))}
					</SelectGroup>
				</SelectContent>
			</Select>

			{sites.length < 2 ? null : (
				<Select value={filters.site} onValueChange={value => typeof value === 'string' && onFiltersChange({site: value})}>
					<SelectTrigger size="default" className="min-w-32" aria-label={t('queue.find.siteLabel')} data-testid="queue-filter-site">
						<SelectValue>{value => (value === 'all' || typeof value !== 'string' ? t('queue.find.allSites') : value)}</SelectValue>
					</SelectTrigger>
					<SelectContent align="start">
						<SelectGroup>
							<SelectItem value="all">{t('queue.find.allSites')}</SelectItem>
							{sites.map(site => (
								<SelectItem key={site} value={site}>
									{site}
								</SelectItem>
							))}
						</SelectGroup>
					</SelectContent>
				</Select>
			)}
		</div>
	)
}
