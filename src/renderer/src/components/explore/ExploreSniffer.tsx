import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Check, Download, X} from 'lucide-react'
import type {ExploreSniff, ExploreSniffItem} from '../../store/types.js'
import {cn} from '@renderer/lib/utils.js'
import {Button} from '../ui/button.js'
import {Spinner} from '../ui/spinner.js'
import {formatDuration} from '@renderer/lib/formatDuration.js'

// Everything the open page will play, listed so a page can be taken without
// right-clicking each card. It slides in beside the view rather than over it,
// so the page stays readable while you pick from it.
export function ExploreSniffer({sniff, profileName, onClose, onToggle, onDownloadOne, onDownloadSelected}: {sniff: ExploreSniff; profileName: string; onClose: () => void; onToggle: (id: string) => void; onDownloadOne: (item: ExploreSniffItem) => void; onDownloadSelected: () => void}): ReactNode {
	const {t} = useTranslation()
	const chosen = sniff.items.filter(item => sniff.selected.includes(item.id))

	return (
		<aside className="flex h-full w-[22.25rem] max-w-full shrink-0 flex-col border-s border-border bg-card" aria-label={t('explore.sniffer.title')} data-testid="explore-sniffer">
			<div className="flex items-center justify-between gap-2 border-b border-border px-[15px] py-[13px]">
				<span className="min-w-0">
					<span className="block text-deck-body font-extrabold">{t('explore.sniffer.title')}</span>
					<span className="block truncate text-deck-micro text-muted-foreground" data-testid="explore-sniffer-count">
						{sniff.status === 'loading' ? t('explore.sniffer.reading') : sniff.status === 'error' ? t('explore.sniffer.failed') : t('explore.sniffer.found', {count: sniff.items.length})}
					</span>
				</span>
				<Button type="button" variant="ghost" size="icon-sm" aria-label={t('titleBar.close')} onClick={onClose} data-testid="explore-sniffer-close">
					<X aria-hidden />
				</Button>
			</div>

			<div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-3 py-2.5">
				{sniff.status === 'loading' ? (
					<span className="flex items-center gap-2 px-1 py-3 text-deck-meta text-muted-foreground">
						<Spinner aria-hidden /> {t('explore.sniffer.reading')}
					</span>
				) : null}
				{sniff.status === 'ready' && sniff.items.length === 0 ? <span className="px-1 py-3 text-deck-meta text-muted-foreground">{t('explore.sniffer.empty')}</span> : null}
				{sniff.items.map(item => {
					const taken = sniff.selected.includes(item.id)
					return (
						<div key={item.id} className={cn('flex items-center gap-2.5 rounded-deck-tile border p-2.5', taken ? 'border-primary bg-accent' : 'border-border bg-secondary')} data-testid={`explore-sniffer-item-${item.id}`}>
							<Button
								type="button"
								variant="ghost"
								size="icon-sm"
								role="checkbox"
								aria-checked={taken}
								aria-label={item.title}
								onClick={() => onToggle(item.id)}
								className={cn('size-[17px] shrink-0 rounded-deck-inner border p-0', taken ? 'border-primary bg-primary text-primary-foreground' : 'border-border-strong bg-input')}
								data-testid={`explore-sniffer-check-${item.id}`}
							>
								{taken ? <Check aria-hidden className="size-3" /> : null}
							</Button>
							{item.thumbnail ? <img src={item.thumbnail} alt="" className="h-10 w-16 shrink-0 rounded-deck-inner object-cover" /> : <span className="h-10 w-16 shrink-0 rounded-deck-inner bg-muted" aria-hidden />}
							<span className="min-w-0 flex-1">
								<span className="block truncate text-deck-meta font-bold">{item.title}</span>
								{item.durationSeconds === null ? null : <span className="block font-mono text-deck-micro text-subtle-foreground">{formatDuration(item.durationSeconds)}</span>}
							</span>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={t('explore.sniffer.pullOne', {title: item.title})} onClick={() => onDownloadOne(item)} data-testid={`explore-sniffer-pull-${item.id}`}>
								<Download aria-hidden />
							</Button>
						</div>
					)
				})}
			</div>

			<div className="flex flex-col gap-2.5 border-t border-border bg-secondary px-3.5 py-3">
				<span className="flex items-center justify-between gap-2 text-deck-meta">
					<span className="text-muted-foreground">{t('explore.sniffer.activeProfile')}</span>
					<strong className="truncate text-selected">{profileName}</strong>
				</span>
				<Button type="button" disabled={chosen.length === 0} focusableWhenDisabled onClick={onDownloadSelected} className="w-full" data-testid="explore-sniffer-pull-selected">
					{chosen.length === 0 ? t('explore.sniffer.pickSome') : t('explore.sniffer.pullSelected', {count: chosen.length})}
				</Button>
			</div>
		</aside>
	)
}
