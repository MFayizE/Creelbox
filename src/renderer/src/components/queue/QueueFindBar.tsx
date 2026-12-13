import {useEffect, useRef, type ReactNode} from 'react'
import type {TFunction} from 'i18next'
import {Search} from 'lucide-react'
import {InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput} from '../ui/input-group.js'
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from '../ui/select.js'
import {QUEUE_MEDIA_KINDS, type QueueMediaKind, type QueueSearchFilters} from './queueFiltering.js'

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
export function QueueFindBar({t, filters, sites, onFiltersChange}: {t: TFunction; filters: QueueSearchFilters; sites: readonly string[]; onFiltersChange: (filters: Partial<QueueSearchFilters>) => void}): ReactNode {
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
		<div className="flex min-w-0 flex-wrap items-center gap-2" data-testid="queue-find-bar">
			<InputGroup className="h-8 w-56 min-w-0 max-w-full shrink">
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
				<SelectTrigger size="sm" className="min-w-28" aria-label={t('queue.find.mediaLabel')} data-testid="queue-filter-media">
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

			{sites.length < 2 ? null : (
				<Select value={filters.site} onValueChange={value => typeof value === 'string' && onFiltersChange({site: value})}>
					<SelectTrigger size="sm" className="min-w-32" aria-label={t('queue.find.siteLabel')} data-testid="queue-filter-site">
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
