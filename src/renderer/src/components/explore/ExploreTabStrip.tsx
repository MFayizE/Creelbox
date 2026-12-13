import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Plus, X} from 'lucide-react'
import {cn} from '@renderer/lib/utils.js'
import {Button} from '../ui/button.js'
import type {ExplorePageTab} from './exploreTabs.js'

// The pages you have open, as a browser shows them. The strip is Explore's own
// rather than the window's: the title bar belongs to the whole app, and these
// tabs mean nothing on the other screens.
export function ExploreTabStrip({tabs, activeId, onSelect, onClose, onOpen}: {tabs: readonly ExplorePageTab[]; activeId: string; onSelect: (id: string) => void; onClose: (id: string) => void; onOpen: () => void}): ReactNode {
	const {t} = useTranslation()

	return (
		<div role="tablist" aria-label={t('explore.tabs.aria')} className="flex min-w-0 items-end gap-1 overflow-x-auto" data-testid="explore-tab-strip">
			{tabs.map(tab => {
				const active = tab.id === activeId
				// A button does not shrink on its own, so a long page name would run
				// past the tab and over its neighbour: this one may shrink, and the
				// tab clips whatever is still too wide.
				return (
					<span
						key={tab.id}
						className={cn(
							'group/tab flex h-8 max-w-[14rem] min-w-0 shrink-0 items-center gap-1.5 overflow-hidden rounded-t-deck-control border border-b-0 px-3 text-deck-meta font-semibold transition-colors',
							active ? 'border-border bg-card text-foreground' : 'border-transparent text-muted-foreground hover:bg-secondary'
						)}
					>
						<Button type="button" variant="ghost" size="sm" role="tab" aria-selected={active} onClick={() => onSelect(tab.id)} className="h-auto min-w-0 shrink gap-1.5 p-0 text-deck-meta font-semibold" data-testid={`explore-tab-${tab.id}`}>
							<span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
							<span className="min-w-0 truncate">{tab.title === '' ? t('explore.tabs.untitled') : tab.title}</span>
						</Button>
						{tabs.length > 1 ? (
							<Button type="button" variant="ghost" size="icon-sm" className="size-5 shrink-0 opacity-0 group-hover/tab:opacity-100 data-[selected]:opacity-100" data-selected={active || undefined} aria-label={t('explore.tabs.close')} onClick={() => onClose(tab.id)} data-testid={`explore-tab-close-${tab.id}`}>
								<X aria-hidden className="size-3" />
							</Button>
						) : null}
					</span>
				)
			})}
			<Button type="button" variant="ghost" size="icon-sm" className="shrink-0" aria-label={t('explore.tabs.open')} onClick={onOpen} data-testid="explore-tab-open">
				<Plus aria-hidden />
			</Button>
		</div>
	)
}
