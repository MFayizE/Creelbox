import type {ReactNode} from 'react'
import {FileAudio, Film, ListVideo} from 'lucide-react'
import type {QueueItem} from '@shared/types.js'

// The picture beside a row's title, and what stands in for it.
//
// A thumbnail is a URL on someone else's server: it can be missing, and it can
// simply fail. The row used to answer both with a shimmer, which says "still
// coming" forever for a picture that is never going to arrive -- a blank tile
// where the design sheet has a mark.
//
// The mark sits underneath and the picture covers it, so a failure needs no
// React state: an image that cannot be fetched hides itself and what was
// always behind it shows through. State here meant a second render for every
// row whose thumbnail failed, and the queue's virtualizer re-measures a row it
// re-renders -- with a screenful of them failing at once, that was enough to
// stall scrolling.
function iconFor(item: QueueItem): ReactNode {
	if (item.playlistGroupId !== undefined || item.probeMode !== undefined) return <ListVideo aria-hidden className="size-4" />
	if (/\b(?:m4a|mp3|opus|flac|wav|aac|ogg)\b/i.test(item.formatLabel)) return <FileAudio aria-hidden className="size-4" />
	return <Film aria-hidden className="size-4" />
}

// Hides the broken-image glyph without telling React, so nothing re-renders.
function hideOnError(event: {currentTarget: HTMLImageElement}): void {
	event.currentTarget.style.visibility = 'hidden'
}

export function QueueRowThumbnail({item}: {item: QueueItem}): ReactNode {
	return (
		<div className="relative grid h-9 w-12 shrink-0 place-items-center overflow-hidden rounded-md bg-secondary text-subtle-foreground" data-testid="queue-row-thumbnail" data-thumbnail={item.thumbnail ? 'image' : 'icon'}>
			{iconFor(item)}
			{item.thumbnail ? <img src={item.thumbnail} alt="" aria-hidden referrerPolicy="no-referrer" className="absolute inset-0 size-full object-cover" onError={hideOnError} /> : null}
		</div>
	)
}
