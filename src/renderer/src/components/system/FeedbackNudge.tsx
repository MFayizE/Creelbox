import type {ReactNode} from 'react'
import {cn} from '@renderer/lib/utils.js'
import {SpeechBubble} from '../shared/SpeechBubble.js'

interface Props {
	visible: boolean
	message: string
}

// The nudge now points out of the rail at Settings, where the feedback button
// went when the control footer was retired. That is why it leaves sideways with
// a start tail rather than upwards from a footer button, and why it needs
// `w-max`: absolutely positioned, its containing block is the 56px rail, so it
// would otherwise wrap into a column one word wide.
export function FeedbackNudge({visible, message}: Props): ReactNode {
	if (!visible) return null

	return (
		<div className="pointer-events-none absolute start-full top-1/2 z-30 ms-2 flex -translate-y-1/2" data-testid="feedback-nudge">
			<div className={cn('nudge-in', 'pointer-events-auto w-max max-w-[min(20rem,calc(100vw-5rem))]')}>
				<SpeechBubble tail="start">{message}</SpeechBubble>
			</div>
		</div>
	)
}
