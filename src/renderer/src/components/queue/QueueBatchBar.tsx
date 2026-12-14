import type {ReactNode} from 'react'
import type {TFunction} from 'i18next'
import type {QueueItem} from '@shared/types.js'
import {cn} from '@renderer/lib/utils.js'
import {Button} from '../ui/button.js'
import {SELECTED_ACTIONS, actionButtonDisabled, actionDisabledTooltip, type QueueSelectedAction} from './queueManagerActions.js'

// Two of these were icon-only, so their labels are whole sentences. On a bar of
// nine they are too long to read; the sentence stays as the tooltip.
const SHORT_LABEL_KEYS: Partial<Record<QueueSelectedAction, 'queue.item.pullNowShort' | 'queue.item.openDestinationFolderShort'>> = {'pull-now': 'queue.item.pullNowShort', 'open-destination-folder': 'queue.item.openDestinationFolderShort'}
import {Hint} from '../shared/Hint.js'

/**
 * What to do with the rows you have ticked.
 *
 * It is here only while something is ticked. The actions used to sit on the
 * screen the whole time, greyed out, which asked the reader to work out that
 * they were for a selection they had not made yet.
 */
export function QueueBatchBar({t, selectedItems, onAction, onClear}: {t: TFunction; selectedItems: QueueItem[]; onAction: (action: QueueSelectedAction) => void; onClear: () => void}): ReactNode {
	if (selectedItems.length === 0) return null

	return (
		<div className="flex flex-wrap items-center justify-between gap-2 rounded-deck-tile border border-accent-border bg-secondary px-3 py-2" data-testid="queue-batch-bar">
			<div className="flex items-center gap-2.5">
				<strong className="text-sm font-bold text-selected-foreground" data-testid="queue-batch-count">
					{t('queue.select.count', {count: selectedItems.length})}
				</strong>
				<Button type="button" variant="link" size="sm" className="h-auto p-0 text-caption text-muted-foreground underline" onClick={onClear} data-testid="queue-batch-clear">
					{t('queue.select.clear')}
				</Button>
			</div>
			<div className="flex flex-wrap items-center gap-1.5" data-testid="queue-batch-actions">
				{SELECTED_ACTIONS.map(action => {
					const disabled = actionButtonDisabled(action.id, selectedItems)
					const {Icon} = action
					return (
						// A disabled action still says why, as it did when these were icons.
						<Hint key={action.id} label={disabled ? actionDisabledTooltip(action.id, disabled, t) : t(action.labelKey)}>
							<Button
								type="button"
								variant="outline"
								size="sm"
								disabled={disabled}
								focusableWhenDisabled
								className={cn('gap-1.5 bg-card', action.destructive === true && 'hover:border-destructive/45 hover:bg-destructive/12 hover:text-destructive')}
								onClick={() => onAction(action.id)}
								data-testid={`queue-batch-${action.id}`}
							>
								<Icon aria-hidden data-icon="inline-start" />
								{t(SHORT_LABEL_KEYS[action.id] ?? action.labelKey)}
							</Button>
						</Hint>
					)
				})}
			</div>
		</div>
	)
}
