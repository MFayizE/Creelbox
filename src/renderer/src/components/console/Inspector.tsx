import type {ReactNode} from 'react'
import {cn} from '@renderer/lib/utils.js'

export interface InspectorProps {
	// Named by the thing being inspected, not by the word "Inspector": the panel
	// is the detail of whatever the table has selected.
	//
	// `heading` rather than `title`, because a React prop called `title` reaches
	// a DOM element as the native tooltip attribute and draws a second, unstyled
	// bubble beside the app's own. `no-native-title` enforces it.
	heading: ReactNode
	subheading?: ReactNode
	children: ReactNode
	// Actions on the inspected thing. Pinned to the foot, outside the scroll, so
	// they stay reachable however long the body runs.
	footer?: ReactNode
	label: string
	testId?: string
	className?: string
}

// The Console's right-hand column: what the table's selected row actually is.
// Header and footer are fixed and only the body scrolls, which is what `min-h-0`
// buys here — without it the column grows to fit its contents and the footer is
// pushed out of the window.
//
// An `aside` with a name, because it is a landmark a screen-reader user should
// be able to jump to: the table says which row, the inspector says what it is.
export function Inspector({heading, subheading, children, footer, label, testId, className}: InspectorProps): ReactNode {
	return (
		<aside aria-label={label} className={cn('console-side flex min-h-0 min-w-0 flex-col', className)} data-testid={testId}>
			<header className="shrink-0 border-b border-border px-4 py-3.5">
				<h3 className="m-0 truncate text-base leading-tight font-semibold">{heading}</h3>
				{subheading ? <p className="m-0 mt-1 truncate text-xs text-subtle-foreground">{subheading}</p> : null}
			</header>
			<div className="min-h-0 flex-1 overflow-y-auto p-4">{children}</div>
			{footer ? <footer className="flex shrink-0 gap-2 border-t border-border px-4 py-3.5">{footer}</footer> : null}
		</aside>
	)
}
