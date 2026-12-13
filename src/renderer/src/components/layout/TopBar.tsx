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
export function TopBar({heading, count, telemetry, actions, className}: {heading: ReactNode; count?: ReactNode; telemetry?: ReactNode; actions?: ReactNode; className?: string}): ReactNode {
	return (
		<header className={cn('console-top flex min-h-14 shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-border px-3 py-2 sm:px-5', className)} data-testid="console-top-bar">
			<div className="flex min-w-0 flex-wrap items-center gap-2.5">
				<h1 className="truncate text-base font-extrabold tracking-tight" data-testid="console-top-title">
					{heading}
				</h1>
				{count === undefined || count === null ? null : (
					<span className="console-count shrink-0 whitespace-nowrap rounded-full px-2.5 py-[3px] text-deck-micro font-semibold" data-testid="console-top-count">
						{count}
					</span>
				)}
				{telemetry}
			</div>
			{actions ? (
				<div className="ms-auto flex min-w-0 max-w-full flex-wrap items-center justify-end gap-2" data-testid="console-top-actions">
					{actions}
				</div>
			) : null}
		</header>
	)
}
