import type {ReactNode} from 'react'
import * as React from 'react'
import {Input as InputPrimitive} from '@base-ui/react/input'

import {cn} from '@renderer/lib/utils.js'

// `bare` is for a field whose wrapper already draws the control, as the
// profile search box does: the chrome would otherwise be drawn twice.
function Input({className, type, variant = 'default', ...props}: React.ComponentProps<'input'> & {variant?: 'default' | 'bare'}): ReactNode {
	if (variant === 'bare') {
		return <InputPrimitive type={type} data-slot="input" className={cn('w-full min-w-0 bg-transparent outline-none placeholder:text-subtle-foreground', className)} {...props} />
	}
	return (
		<InputPrimitive
			type={type}
			data-slot="input"
			className={cn(
				'h-8 w-full min-w-0 rounded-lg border border-[var(--field-border)] bg-[var(--field-bg)] px-2.5 py-1 text-base shadow-[inset_0_1px_0_var(--field-highlight)] transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-[var(--field-placeholder)] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-[var(--field-disabled-border)] disabled:bg-[var(--field-disabled-bg)] disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
				className
			)}
			{...props}
		/>
	)
}

export {Input}
