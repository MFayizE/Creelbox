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
// `actions` is the end of the bar, where the prototype puts a screen's search
// box and its buttons. The screen fills it, since the shell has no idea what a
// screen can do.
//
// The prop is `heading`, not `title`: a prop named `title` reads as the native
// tooltip attribute, which this app bans in favour of Hint.
export function TopBar({heading, count, actions, className}: {heading: ReactNode; count?: ReactNode; actions?: ReactNode; className?: string}): ReactNode {
	return (
		<header className={cn('console-top flex h-[52px] shrink-0 items-center gap-3 border-b border-border px-7', className)} data-testid="console-top-bar">
			<h1 className="truncate text-[15px] font-bold tracking-[-0.01em]" data-testid="console-top-title">
				{heading}
			</h1>
			{count === undefined || count === null ? null : (
				<span className="console-count shrink-0 rounded-full px-2.5 py-[3px] text-[11.5px] font-semibold" data-testid="console-top-count">
					{count}
				</span>
			)}
			<div className="flex-1" aria-hidden />
			{actions ? (
				<div className="flex min-w-0 shrink items-center gap-2" data-testid="console-top-actions">
					{actions}
				</div>
			) : null}
		</header>
	)
}
