import type {ReactNode} from 'react'
import {cn} from '@renderer/lib/utils.js'
import {RadioGroup, RadioGroupItem} from '../../ui/radio-group.js'
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '../../ui/table.js'

// The format picker as a table: one stream per row, one fact per column, so
// resolution, codec, frame rate, size and bitrate line up down the screen and
// two streams can be compared by reading across. Chips said the same facts in
// a different order on every chip, which is why they had to be hovered.
//
// A radio in the first column is the control -- the row is a convenience, not
// the widget, so the table keeps its own semantics and a screen reader still
// reads it as a table of streams with a radio each. Arrow keys move between the
// radios, which is the group's own roving focus.

export interface FormatTableColumn {
	key: string
	label: string
	// Numbers read down a column, so they sit on the end edge and share one width.
	numeric?: boolean
	className?: string
}

export interface FormatTableRow {
	value: string
	// Every fact about the stream, for the radio's spoken name.
	name: string
	cells: Record<string, ReactNode>
	disabled?: boolean
}

interface FormatTableBodyProps {
	columns: readonly FormatTableColumn[]
	rows: readonly FormatTableRow[]
	value: string | null
	onValueChange: (value: string) => void
	disabled?: boolean
	chooseLabel: string
	testId?: string
	className?: string
}

interface FormatTableProps extends FormatTableBodyProps {
	label: string
}

// The table on its own, for a group that holds more than streams: Audio's group
// also carries the keep-as-is and convert chips, which are not streams and so
// are not rows, but share the one group so arrow keys reach every choice.
export function FormatTableBody({columns, rows, value, onValueChange, disabled = false, chooseLabel, testId, className}: FormatTableBodyProps): ReactNode {
	return (
		<Table className={cn('console-format-table', className)} containerClassName="rounded-lg border border-border" data-testid={testId}>
			<TableHeader>
				<TableRow className="hover:bg-transparent">
					<TableHead className="w-9 ps-3 pe-0">
						<span className="sr-only">{chooseLabel}</span>
					</TableHead>
					{columns.map(column => (
						<TableHead key={column.key} className={cn('text-caption font-medium text-subtle-foreground', column.numeric && 'text-end', column.className)}>
							{column.label}
						</TableHead>
					))}
				</TableRow>
			</TableHeader>
			<TableBody>
				{rows.map(row => {
					const checked = !disabled && row.value === value
					const rowDisabled = disabled || row.disabled === true
					return (
						<TableRow
							key={row.value}
							data-state={checked ? 'selected' : undefined}
							data-disabled={rowDisabled || undefined}
							data-format-row={row.value}
							// The whole row is a target for the pointer; the radio alone is the
							// control, so this never changes what the keyboard or a reader sees.
							onClick={rowDisabled ? undefined : () => onValueChange(row.value)}
							className={cn('cursor-pointer', checked && 'bg-primary/10 hover:bg-primary/12', rowDisabled && 'pointer-events-none opacity-45')}
						>
							<TableCell className="ps-3 pe-0">
								<RadioGroupItem value={row.value} aria-label={row.name} disabled={rowDisabled} />
							</TableCell>
							{columns.map(column => (
								<TableCell key={column.key} className={cn(column.numeric && 'text-end tabular-nums', column.className)}>
									{row.cells[column.key]}
								</TableCell>
							))}
						</TableRow>
					)
				})}
			</TableBody>
		</Table>
	)
}

export function FormatTable({label, ...body}: FormatTableProps): ReactNode {
	return (
		<RadioGroup
			// A disabled group shows nothing as chosen, even though the store keeps a selection.
			value={body.disabled === true ? null : body.value}
			onValueChange={next => body.onValueChange(String(next))}
			disabled={body.disabled}
			aria-label={label}
			className="block"
		>
			<FormatTableBody {...body} />
		</RadioGroup>
	)
}
