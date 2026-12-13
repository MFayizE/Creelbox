import type {ReactNode} from 'react'
import {cn} from '@renderer/lib/utils.js'

// Console top bar (chrome): screen heading, item count, telemetry pill, or integrated browser tabs, with actions right.
export function TopBar({heading, count, telemetry, tabs, actions, className}: {heading: ReactNode; count?: ReactNode; telemetry?: ReactNode; tabs?: ReactNode; actions?: ReactNode; className?: string}): ReactNode {
	return (
		<header className={cn('console-top flex min-h-14 shrink-0 flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-border px-3 sm:px-5', tabs ? 'explore-top-bar min-h-11 items-end pt-1.5 pb-0' : 'py-2', className)} data-testid="console-top-bar">
			<div className={cn('flex min-w-0 flex-wrap items-center gap-2.5', tabs && 'shrink-0 pb-1.5')}>
				<h1 className="truncate text-base font-extrabold tracking-tight" data-testid="console-top-title">
					{heading}
				</h1>
				{count === undefined || count === null ? null : (
					<span className="console-count shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-deck-micro font-semibold" data-testid="console-top-count">
						{count}
					</span>
				)}
				{telemetry}
			</div>
			{tabs ? <div className="flex min-w-full flex-1 items-end sm:min-w-0">{tabs}</div> : null}
			{actions ? (
				<div className={cn('ms-auto flex min-w-0 max-w-full flex-wrap items-center justify-end gap-2', tabs && 'pb-1.5')} data-testid="console-top-actions">
					{actions}
				</div>
			) : null}
		</header>
	)
}
