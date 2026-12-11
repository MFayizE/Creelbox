import type {ReactNode} from 'react'
import {cn} from '@renderer/lib/utils.js'

// The work column's header. One per screen, filled by the screen rather than
// guessed at here: a screen knows its own title, count and actions, and the
// shell does not.
//
// It is a `header` with the page heading inside it, so the h1 lives in exactly
// one place no matter which screen is up. Screens render their own content
// headings at h2 and below.
//
// No actions slot yet: the prototype puts a search box and buttons up here on
// the queue, and they arrive with that screen's own work rather than as an
// empty hole nothing fills.
//
// The prop is `heading`, not `title`: a prop named `title` reads as the native
// tooltip attribute, which this app bans in favour of Hint.
export function TopBar({heading, count, className}: {heading: ReactNode; count?: ReactNode; className?: string}): ReactNode {
	return (
		<header className={cn('console-top flex shrink-0 items-center gap-3 border-b border-border px-4 py-2.5', className)} data-testid="console-top-bar">
			<h1 className="truncate text-base font-semibold" data-testid="console-top-title">
				{heading}
			</h1>
			{count === undefined || count === null ? null : (
				<span className="console-count shrink-0 rounded-full px-2.5 py-1 text-xs font-medium tracking-wide uppercase" data-testid="console-top-count">
					{count}
				</span>
			)}
			<div className="flex-1" aria-hidden />
		</header>
	)
}
