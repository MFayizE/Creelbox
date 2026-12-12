import {useState, type ReactNode} from 'react'
import {FileAudio, Film, ListVideo} from 'lucide-react'
import type {QueueItem} from '@shared/types.js'

// The picture beside a row's title, and what stands in for it.
//
// A thumbnail is a URL on someone else's server: it can be missing, it can be
// slow, and it can simply fail. The row used to answer all three with a
// shimmer, which says "still coming" forever for a picture that is never going
// to arrive -- a blank grey square where the prototype has a mark. A failure
// and an absence both land on the icon now, and the shimmer is kept for the
// one case it is honest about: a row whose probe has not reported yet.
function iconFor(item: QueueItem): ReactNode {
	if (item.playlistGroupId !== undefined || item.probeMode !== undefined) return <ListVideo aria-hidden className="size-4" />
	if (/\b(?:m4a|mp3|opus|flac|wav|aac|ogg)\b/i.test(item.formatLabel)) return <FileAudio aria-hidden className="size-4" />
	return <Film aria-hidden className="size-4" />
}

export function QueueRowThumbnail({item}: {item: QueueItem}): ReactNode {
	const [failed, setFailed] = useState(false)
	const src = failed ? '' : item.thumbnail
	const waiting = !item.thumbnail && item.status === 'probing'
	// `onError` only catches a failure that happens after React attaches the
	// handler. A cached failure -- a row scrolled back into view, or a host that
	// is already known to be unreachable -- has failed before then, and the row
	// would keep the browser's own broken-image glyph forever. A decoded image
	// has a natural width; one that failed does not.
	const checkDecoded = (image: HTMLImageElement | null): void => {
		if (image?.complete && image.naturalWidth === 0) setFailed(true)
	}
	return (
		<div className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-md bg-secondary text-subtle-foreground" data-testid="queue-row-thumbnail" data-thumbnail={src ? 'image' : waiting ? 'waiting' : 'icon'}>
			{src ? <img ref={checkDecoded} src={src} alt="" aria-hidden referrerPolicy="no-referrer" className="size-full object-cover" onError={() => setFailed(true)} /> : waiting ? <div className="thumb-shimmer size-full" aria-hidden /> : iconFor(item)}
		</div>
	)
}
