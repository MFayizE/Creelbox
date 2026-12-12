import type {ReactNode} from 'react'
import {cn} from '@renderer/lib/utils.js'

// A settings screen is groups of rows, not a column of loose fields: the
// prototype gives every group a titled card and every setting one row inside
// it, so a reader can find what they came for by its heading instead of
// reading the whole screen.
//
// The padding and the dividers are the group's, applied to whatever its direct
// children turn out to be. That is deliberate: the settings this app already
// has are `Field`s and `SettingSwitch`es, built before this shape existed, and
// a group that only worked with its own row type would mean rewriting every
// one of them to gain nothing a reader can see. `.settings-group-rows` in the
// stylesheet carries the rule.
export function SettingsGroup({heading, children, className, testId}: {heading: ReactNode; children: ReactNode; className?: string; testId?: string}): ReactNode {
	return (
		<section className={cn('settings-group overflow-hidden rounded-xl border border-border bg-card', className)} data-testid={testId}>
			<h3 className="border-b border-border px-4 py-3.5 text-sm font-semibold">{heading}</h3>
			<div className="settings-group-rows">{children}</div>
		</section>
	)
}

export interface SettingsRowProps {
	label: ReactNode
	description?: ReactNode
	// The control, on the end edge. Left out for a row that is all label.
	control?: ReactNode
	// Anything that needs the row's full width under the label and control.
	children?: ReactNode
	className?: string
	testId?: string
	labelId?: string
}

export function SettingsRow({label, description, control, children, className, testId, labelId}: SettingsRowProps): ReactNode {
	return (
		<div className={cn('flex flex-wrap items-center gap-x-[18px] gap-y-3', className)} data-testid={testId}>
			<div className="flex min-w-0 flex-1 flex-col gap-0.5">
				<span className="text-sm font-semibold" id={labelId}>
					{label}
				</span>
				{description ? <span className="text-xs text-subtle-foreground">{description}</span> : null}
			</div>
			{control ? <div className="flex shrink-0 items-center gap-2">{control}</div> : null}
			{children ? <div className="min-w-0 basis-full">{children}</div> : null}
		</div>
	)
}
