import {useRef, type ReactNode} from 'react'
import {useVirtualizer} from '@tanstack/react-virtual'
import {useTranslation} from 'react-i18next'
import {compactSize} from '@shared/format.js'
import {visibleQueueArtifacts} from '@shared/queueArtifacts.js'
import type {QueueItem} from '@shared/types.js'
import {cn} from '@renderer/lib/utils.js'
import {Progress} from '../ui/progress.js'
import {QueueRowActions, QueueRowCheckbox} from './queueSelectionContext.js'
import {QueueRowThumbnail} from './QueueRowThumbnail.js'
import {QueueStatusBadge} from './QueueStatusBadge.js'
import {queueItemSizeBytes} from './queueFileSize.js'

const CARD_HEIGHT = 96

/**
 * The same downloads, read as cards rather than a table.
 *
 * A table is for comparing rows against each other; a card is for taking one
 * in on its own, and it survives a narrow window, where a table can only
 * scroll sideways. Both lists are virtualised: a long queue draws only what
 * is on screen.
 */
export function QueueCards({items, selectedIds, onSelectRow, emptyLabel, emptyDescription}: {items: readonly QueueItem[]; selectedIds: ReadonlySet<string>; onSelectRow: (itemId: string) => void; emptyLabel: string; emptyDescription: ReactNode}): ReactNode {
	const {t} = useTranslation()
	const scrollRef = useRef<HTMLDivElement>(null)
	// TanStack Virtual returns function-bearing objects that React Compiler cannot safely memoize.
	// oxlint-disable-next-line react-hooks-js/incompatible-library
	const virtualizer = useVirtualizer({count: items.length, getScrollElement: () => scrollRef.current, estimateSize: () => CARD_HEIGHT, overscan: 6})

	if (items.length === 0) {
		return (
			<div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 p-10 text-center" data-testid="queue-cards-empty">
				<p className="m-0 text-sm font-semibold text-foreground">{emptyLabel}</p>
				<div className="text-caption text-subtle-foreground">{emptyDescription}</div>
			</div>
		)
	}

	return (
		<div ref={scrollRef} role="listbox" aria-multiselectable aria-label={t('queue.view.cards')} className="min-h-0 flex-1 overflow-y-auto p-3" data-testid="queue-cards">
			<div className="relative w-full" style={{height: `${virtualizer.getTotalSize()}px`}}>
				{virtualizer.getVirtualItems().map(virtualRow => {
					const item = items[virtualRow.index]
					if (!item) return null
					const sizeBytes = queueItemSizeBytes(item.artifacts)
					const fileCount = visibleQueueArtifacts(item.artifacts).length
					return (
						<div key={item.id} className="absolute top-0 left-0 w-full pb-2" style={{height: `${virtualRow.size}px`, transform: `translateY(${virtualRow.start}px)`}}>
							{/* A row, not a button: it holds buttons of its own, and one
							    interactive element may not sit inside another. Click and
							    Enter or Space pick it, as they do in the table. */}
							<div
								role="option"
								aria-selected={selectedIds.has(item.id)}
								tabIndex={0}
								onClick={() => onSelectRow(item.id)}
								onKeyDown={event => {
									if (event.target !== event.currentTarget) return
									if (event.key !== 'Enter' && event.key !== ' ') return
									event.preventDefault()
									onSelectRow(item.id)
								}}
								className={cn(
									'flex h-full w-full cursor-pointer items-center gap-3 rounded-deck-card border bg-card px-3.5 text-start transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
									selectedIds.has(item.id) ? 'border-primary bg-accent' : 'border-border hover:border-border-strong'
								)}
								data-testid={`queue-card-${item.id}`}
								data-status={item.status}
							>
								<QueueRowCheckbox itemId={item.id} itemTitle={item.title} />
								<QueueRowThumbnail item={item} />
								<div className="flex min-w-0 flex-1 flex-col gap-1.5">
									<div className="flex min-w-0 items-center justify-between gap-2">
										<span className="truncate text-sm font-semibold text-foreground">{item.title}</span>
										<QueueStatusBadge item={item} />
									</div>
									<div className="flex min-w-0 flex-wrap items-center gap-x-2 text-caption text-subtle-foreground">
										<span className="truncate">{item.formatLabel}</span>
										{sizeBytes === null ? null : <span>· {compactSize(sizeBytes)}</span>}
										<span>· {t('queue.inspector.files', {count: fileCount})}</span>
										<span className="truncate font-mono text-subtle-foreground">{item.outputDir}</span>
									</div>
									<Progress value={item.progressPercent} className="gap-0 [&_[data-slot=progress-track]]:h-[3px]" />
								</div>
								<QueueRowActions item={item} />
							</div>
						</div>
					)
				})}
			</div>
		</div>
	)
}
