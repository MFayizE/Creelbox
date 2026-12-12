import type {LucideIcon} from 'lucide-react'
import {type KeyboardEvent, type ReactNode, useCallback} from 'react'
import {cn} from '@renderer/lib/utils.js'
import {Button} from '../ui/button.js'

export interface SectionNavItem<T extends string> {
	value: T
	label: string
	icon?: LucideIcon
	// Drawn at the end of the row: a step's tick, a section's count.
	badge?: ReactNode
	// A step already completed. Reads differently from the current one.
	done?: boolean
	disabled?: boolean
}

export interface SectionNavProps<T extends string> {
	items: readonly SectionNavItem<T>[]
	// Undefined marks nothing, for a screen that is showing something other
	// than one of these sections -- Settings while a search is open.
	current: T | undefined
	onSelect: (value: T) => void
	// Names the nav for a screen reader. Two navs on one screen (the wizard has
	// the rail and its steps) are indistinguishable without it.
	label: string
	// The small uppercase caption above the list. Omit for no caption.
	heading?: string
	// What the current item is: a step of a flow, or a place in the screen.
	currentAs?: 'step' | 'page'
	testId?: string
	className?: string
}

// The vertical list down the inside edge of a screen: Settings' sections, the
// wizard's steps. Not the app rail — that is `ConsoleRail`, it is always on
// screen, and it navigates between screens rather than within one.
//
// Focus roves with Up/Down/Home/End and the list is a single tab stop, which is
// what makes a long list usable from the keyboard. The handler sits on each
// button rather than the `nav`, because keys only reach something focusable,
// and a listener on a non-interactive container is a genuine a11y smell.
export function SectionNav<T extends string>({items, current, onSelect, label, heading, currentAs = 'step', testId, className}: SectionNavProps<T>): ReactNode {
	const onKeyDown = useCallback((event: KeyboardEvent<HTMLElement>) => {
		const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End']
		if (!keys.includes(event.key)) return
		const container = event.currentTarget.closest('[data-section-nav]')
		if (!container) return
		const buttons = [...container.querySelectorAll<HTMLElement>('[data-section-nav-item]:not([disabled])')]
		const at = buttons.indexOf(event.currentTarget)
		if (at === -1) return
		event.preventDefault()
		const to = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (at + (event.key === 'ArrowDown' ? 1 : buttons.length - 1)) % buttons.length
		buttons[to]?.focus()
	}, [])

	return (
		<nav aria-label={label} data-section-nav="" className={cn('console-nav flex min-h-0 flex-col overflow-y-auto p-2.5', className)} data-testid={testId}>
			{heading ? <h4 className="console-nav-heading m-0 mb-2.5 px-2.5 pt-1.5">{heading}</h4> : null}
			{items.map(item => {
				const isCurrent = item.value === current
				const Icon = item.icon
				return (
					<Button
						key={item.value}
						type="button"
						variant="ghost"
						data-section-nav-item=""
						data-done={item.done ? '' : undefined}
						aria-current={isCurrent ? currentAs : undefined}
						disabled={item.disabled}
						onKeyDown={onKeyDown}
						onClick={() => onSelect(item.value)}
						className="console-nav-item h-auto w-full justify-start gap-2.5 px-2.5 py-2.5 font-normal"
						data-testid={testId ? `${testId}-${item.value}` : undefined}
					>
						{Icon ? <Icon aria-hidden className="size-4 shrink-0" /> : null}
						<span className="min-w-0 flex-1 truncate text-start">{item.label}</span>
						{item.badge ? <span className="console-nav-badge shrink-0">{item.badge}</span> : null}
					</Button>
				)
			})}
		</nav>
	)
}
