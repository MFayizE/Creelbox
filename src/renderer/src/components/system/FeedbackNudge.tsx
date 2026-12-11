import type {ReactNode} from 'react'
import {cn} from '@renderer/lib/utils.js'
import {SpeechBubble} from '../shared/SpeechBubble.js'

interface Props {
	visible: boolean
	message: string
}

export function FeedbackNudge({visible, message}: Props): ReactNode {
	if (!visible) return null

	return (
		<div className="pointer-events-none absolute bottom-full end-0 mb-2" data-testid="feedback-nudge">
			<div className={cn('nudge-in', 'pointer-events-auto')}>
				<SpeechBubble tail="bottom" className="whitespace-nowrap">
					{message}
				</SpeechBubble>
			</div>
		</div>
	)
}
