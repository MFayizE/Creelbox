import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {useShallow} from 'zustand/react/shallow'
import {cn} from '@renderer/lib/utils.js'
import {useAppStore} from '../../store/useAppStore.js'

// The work column's foot: what the app is doing, without having to look at the
// queue.
//
// The prototype's strip also carries total throughput, the yt-dlp and FFmpeg
// versions and free disk space. None of those four are things the renderer can
// work out today: the renderer is sent queue snapshots, never the progress
// events that carry `speedBps`, and no channel reports binary versions or disk
// space at all. Each needs main-process plumbing that has nothing to do with
// layout, so they are a follow-up rather than a stub -- this strip shows only
// figures that are genuinely known, counted from the queue the
// renderer already holds.
export function StatusStrip({className}: {className?: string}): ReactNode {
	const {t} = useTranslation()
	const {running, queued, done, paused} = useAppStore(
		useShallow(state => {
			let running = 0
			let queued = 0
			let done = 0
			let paused = 0
			for (const item of state.queue) {
				if (item.status === 'running') running += 1
				else if (item.status === 'pending' || item.status === 'probing' || item.status === 'needs-choice') queued += 1
				else if (item.status === 'done') done += 1
				else if (item.status === 'paused-held' || item.status === 'paused-active') paused += 1
			}
			return {running, queued, done, paused}
		})
	)

	const idle = running === 0 && queued === 0 && paused === 0

	return (
		<footer className={cn('console-status flex shrink-0 items-center gap-4 border-t border-border px-4 py-1.5 text-xs', className)} data-testid="console-status-strip">
			<span className={cn('console-status-dot size-[7px] shrink-0 rounded-full', idle && 'console-status-dot-idle')} aria-hidden />
			<span data-testid="console-status-summary">{idle ? t('queue.statusStrip.idle') : t('queue.statusStrip.working', {running, queued})}</span>
			<div className="flex-1" aria-hidden />
			{paused > 0 ? <span className="tabular-nums">{t('queue.statusStrip.paused', {count: paused})}</span> : null}
			{done > 0 ? <span className="tabular-nums">{t('queue.statusStrip.done', {count: done})}</span> : null}
		</footer>
	)
}
