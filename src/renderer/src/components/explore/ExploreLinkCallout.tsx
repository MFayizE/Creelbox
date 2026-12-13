import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {MousePointerClick, X} from 'lucide-react'
import {Button} from '../ui/button.js'

// One-time strip above the page: the link menu is a right-click, which nothing
// on screen hints at. A line rather than a card -- every pixel it takes is a
// pixel of page, and it is read once and dismissed.
export function ExploreLinkCallout({onDismiss}: {onDismiss: () => void}): ReactNode {
	const {t} = useTranslation()
	return (
		<div className="flex items-center gap-2 rounded-deck-chip border border-border bg-accent px-3 py-1.5 text-deck-meta text-muted-foreground" data-testid="explore-link-callout">
			<MousePointerClick aria-hidden className="size-3.5 shrink-0 text-selected" />
			<span className="min-w-0 flex-1 truncate">
				<strong className="font-semibold text-selected">{t('explore.linkCallout.title')}</strong> {t('explore.linkCallout.body')}
			</span>
			<Button type="button" variant="ghost" size="icon-sm" className="size-6 shrink-0" aria-label={t('titleBar.close')} onClick={onDismiss} data-testid="explore-link-callout-dismiss">
				<X />
			</Button>
		</div>
	)
}
