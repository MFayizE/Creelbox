import type {ComponentType, ReactNode} from 'react'
import {Button} from '../ui/button.js'
import {Hint} from '../shared/Hint.js'

export function TooltipIconButton({Icon, className, disabled, label, onClick, testId, hint}: {Icon: ComponentType<{size?: number; 'aria-hidden'?: boolean; 'data-icon'?: string}>; className?: string; disabled?: boolean; label: string; onClick: () => void; testId?: string; hint?: string}): ReactNode {
	return (
		<Hint label={hint ?? label}>
			<Button type="button" variant="ghost" size="icon-sm" className={className} aria-label={label} data-testid={testId} disabled={disabled} focusableWhenDisabled onClick={onClick}>
				<Icon size={13} aria-hidden />
			</Button>
		</Hint>
	)
}
