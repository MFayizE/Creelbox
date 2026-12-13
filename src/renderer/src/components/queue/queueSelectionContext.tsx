import {createContext, useContext, type ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Checkbox} from '../ui/checkbox.js'

/** What the ticks need to know, kept out of the column definitions. */
export interface QueueSelectionColumn {
	isChecked: (itemId: string) => boolean
	onToggle: (itemId: string) => void
	onToggleAll: () => void
	allChecked: boolean
	someChecked: boolean
}

const EMPTY: QueueSelectionColumn = {isChecked: () => false, onToggle: () => {}, onToggleAll: () => {}, allChecked: false, someChecked: false}

const QueueSelectionContext = createContext<QueueSelectionColumn>(EMPTY)

/**
 * The ticks read the selection from here rather than from a prop threaded
 * through the column definitions.
 *
 * Those definitions are built once and memoised; giving them the selection
 * would rebuild them whenever it changed, and with them every cell in the
 * table -- including the progress cells, which are memoised precisely so a
 * row that did not move is not recalculated.
 */
export function QueueSelectionProvider({selection, children}: {selection: QueueSelectionColumn; children: ReactNode}): ReactNode {
	return <QueueSelectionContext value={selection}>{children}</QueueSelectionContext>
}

// `itemTitle`, not `title`: the repo bans the native title attribute in favour
// of Hint, and the guard that enforces it reads prop names.
export function QueueRowCheckbox({itemId, itemTitle}: {itemId: string; itemTitle: string}): ReactNode {
	const {t} = useTranslation()
	const selection = useContext(QueueSelectionContext)
	return <Checkbox checked={selection.isChecked(itemId)} onCheckedChange={() => selection.onToggle(itemId)} onClick={event => event.stopPropagation()} aria-label={t('queue.select.row', {title: itemTitle})} data-testid={`queue-select-${itemId}`} />
}

export function QueueSelectAllCheckbox(): ReactNode {
	const {t} = useTranslation()
	const selection = useContext(QueueSelectionContext)
	return <Checkbox checked={selection.allChecked} indeterminate={selection.someChecked && !selection.allChecked} onCheckedChange={() => selection.onToggleAll()} aria-label={t('queue.select.all')} data-testid="queue-select-all" />
}
