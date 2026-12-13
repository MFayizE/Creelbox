import {useState, type ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Copy, FolderOpen, RotateCcw} from 'lucide-react'
import type {QueueItem} from '@shared/types.js'
import type {QueueItemStatus} from '@shared/schemas.js'
import {Button} from '../ui/button.js'
import {Empty, EmptyDescription, EmptyHeader, EmptyTitle} from '../ui/empty.js'
import {ToggleGroup, ToggleGroupItem} from '../ui/toggle-group.js'
import {Inspector} from '../console/Inspector.js'
import {KeyValue, KeyValueList} from '../console/KeyValue.js'
import {StatePill, type StateTone} from '../console/StatePill.js'
import {useCopyFeedback} from '../shared/useCopyFeedback.js'
import {formatLocalizedError, useAppStore} from '../../store/useAppStore.js'
import {QueueInspectorLogs} from './QueueInspectorLogs.js'
import {QUEUE_STATUS_LABEL_KEYS} from './queueManagerActions.js'
import {humanSize} from '@shared/format.js'
import {requestedSubtitles} from '@shared/subtitleTracks.js'

const COPIED_MS = 1_600

// The nine statuses, read down to the four tones a pill can carry. The pill
// still says the status in words; the tone only sorts them apart at a glance.
const TONE: Record<QueueItemStatus, StateTone> = {probing: 'waiting', 'needs-choice': 'waiting', pending: 'waiting', running: 'running', 'paused-held': 'stopped', 'paused-active': 'stopped', done: 'done', error: 'stopped', cancelled: 'stopped'}

function hostOf(url: string): string | null {
	try {
		return new URL(url).host.replace(/^www\./, '')
	} catch {
		return null
	}
}

// The request names either language codes or picked tracks; both read out as
// a list of codes, and an empty list is honestly "off" rather than blank.
function subtitleSummary(item: QueueItem, none: string): string {
	if (item.job.kind === 'unresolved' || !('subtitles' in item.job) || !item.job.subtitles) return none
	const names = requestedSubtitles(item.job.subtitles.request)
	return names.length === 0 ? none : names.join(', ')
}

function sponsorBlockSummary(item: QueueItem, off: string): string | null {
	if (item.job.kind === 'unresolved' || !('sponsorBlock' in item.job) || !item.job.sponsorBlock) return null
	const block = item.job.sponsorBlock
	return block.mode === 'off' ? off : `${block.mode} · ${block.categories.length}`
}

// What the selected row actually is. Everything here comes from the queue
// snapshot the renderer already holds — nothing is invented, and a fact the
// snapshot does not carry says so rather than showing a plausible blank.
export function QueueInspector({item, onRemove}: {item: QueueItem | null; onRemove?: (item: QueueItem) => void}): ReactNode {
	const {t} = useTranslation()
	const [tab, setTab] = useState<'details' | 'files' | 'logs'>('details')
	const openItemFolder = useAppStore(state => state.openItemFolder)
	const retryQueueItem = useAppStore(state => state.retryQueueItem)
	const {copied, markCopied} = useCopyFeedback(COPIED_MS)

	if (!item) {
		return (
			<Inspector label={t('queue.inspector.label')} heading={t('queue.inspector.emptyTitle')} testId="queue-inspector">
				<Empty data-testid="queue-inspector-empty">
					<EmptyHeader>
						<EmptyTitle>{t('queue.inspector.emptyTitle')}</EmptyTitle>
						<EmptyDescription>{t('queue.inspector.emptyDescription')}</EmptyDescription>
					</EmptyHeader>
				</Empty>
			</Inspector>
		)
	}

	const host = hostOf(item.url)
	const files = item.artifacts.filter(artifact => !artifact.internal)
	const sponsorBlock = sponsorBlockSummary(item, t('queue.inspector.off'))

	return (
		<Inspector
			label={t('queue.inspector.label')}
			heading={item.title}
			subheading={[host, item.formatLabel].filter(Boolean).join(' · ') || undefined}
			testId="queue-inspector"
			footer={
				<>
					{/* A failed download leads with the answer to it; anything else
					    leads with where it was saved. */}
					{item.status === 'error' ? (
						<Button type="button" variant="glow" size="sm" className="flex-1" onClick={() => void retryQueueItem(item.id)} data-testid="queue-inspector-retry">
							<RotateCcw aria-hidden />
							{t('queue.item.retry')}
						</Button>
					) : (
						<Button type="button" variant="outline" size="sm" className="flex-1" onClick={() => void openItemFolder(item.id)} data-testid="queue-inspector-open">
							<FolderOpen aria-hidden />
							{t('queue.inspector.openFolder')}
						</Button>
					)}
					<Button
						type="button"
						variant="outline"
						size="sm"
						className="flex-1"
						onClick={() => {
							void navigator.clipboard.writeText(item.url)
							markCopied(true)
						}}
						data-testid="queue-inspector-copy"
					>
						<Copy aria-hidden />
						{copied ? t('queue.inspector.copied') : t('queue.inspector.copyLink')}
					</Button>
					{onRemove ? (
						<Button type="button" variant="outline" size="sm" onClick={() => onRemove(item)} data-testid="queue-inspector-remove">
							{t('queue.inspector.remove')}
						</Button>
					) : null}
				</>
			}
		>
			<ToggleGroup
				value={[tab]}
				onValueChange={next => {
					const picked = next[0]
					if (picked === 'details' || picked === 'files' || picked === 'logs') setTab(picked)
				}}
				className="mb-3.5 w-full"
				data-testid="queue-inspector-tabs"
			>
				<ToggleGroupItem value="details" className="flex-1" data-testid="queue-inspector-tab-details">
					{t('queue.inspector.details')}
				</ToggleGroupItem>
				<ToggleGroupItem value="files" className="flex-1" data-testid="queue-inspector-tab-files">
					{t('queue.inspector.files', {count: files.length})}
				</ToggleGroupItem>
				<ToggleGroupItem value="logs" className="flex-1" data-testid="queue-inspector-tab-logs">
					{t('queue.inspector.logs')}
				</ToggleGroupItem>
			</ToggleGroup>

			{/* What went wrong, said once and at the top, where it is read before
			    the ten rows of detail under it. The row already carries the same
			    message in one line; this is the room to say it whole. */}
			{tab === 'logs' ? <QueueInspectorLogs key={item.id} item={item} /> : null}

			{tab === 'details' && item.status === 'error' ? (
				<div className="mb-3.5 flex flex-col gap-2 rounded-deck-control border border-destructive/35 bg-destructive/12 p-3" data-testid="queue-inspector-error">
					<p className="m-0 text-caption font-bold text-destructive uppercase">{t('queue.inspector.errorTitle')}</p>
					<p className="m-0 text-sm leading-snug text-foreground">{formatLocalizedError(item.error) || t('queue.item.defaultError')}</p>
					<span className="flex flex-wrap items-center gap-2">
						<Button type="button" variant="glow" size="sm" onClick={() => void retryQueueItem(item.id)} data-testid="queue-inspector-error-retry">
							<RotateCcw aria-hidden />
							{t('queue.inspector.retryNow')}
						</Button>
						<Button type="button" variant="outline" size="sm" onClick={() => setTab('logs')} data-testid="queue-inspector-inspect-logs">
							{t('queue.inspector.inspectLogs')}
						</Button>
					</span>
				</div>
			) : null}

			{tab === 'details' ? (
				<KeyValueList testId="queue-inspector-details">
					<KeyValue
						label={t('queue.inspector.state')}
						value={
							<StatePill tone={TONE[item.status]} testId="queue-inspector-state">
								{t(QUEUE_STATUS_LABEL_KEYS[item.status])}
							</StatePill>
						}
					/>
					<KeyValue label={t('queue.inspector.source')} value={host} placeholder={t('queue.inspector.unknown')} testId="queue-inspector-source" />
					<KeyValue label={t('queue.inspector.format')} value={item.formatLabel} placeholder={t('queue.inspector.notSet')} />
					<KeyValue label={t('queue.inspector.progress')} value={item.status === 'running' ? `${Math.round(item.progressPercent)}%` : item.progressDetail} placeholder="—" />
					<KeyValue label={t('queue.inspector.subtitles')} value={subtitleSummary(item, t('queue.inspector.off'))} />
					<KeyValue label={t('queue.inspector.sponsorBlock')} value={sponsorBlock} placeholder={t('queue.inspector.notSet')} />
					<KeyValue label={t('queue.inspector.savingTo')} value={<span className="break-all">{item.outputDir}</span>} />
					<KeyValue label={t('queue.inspector.added')} value={item.addedAt ? new Date(item.addedAt).toLocaleString() : null} placeholder="—" />
					<KeyValue label={t('queue.inspector.finished')} value={item.finishedAt ? new Date(item.finishedAt).toLocaleString() : null} placeholder="—" />
				</KeyValueList>
			) : (
				<KeyValueList testId="queue-inspector-files">
					{files.length === 0 ? (
						<p className="m-0 text-sm text-subtle-foreground" data-testid="queue-inspector-no-files">
							{t('queue.inspector.noFiles')}
						</p>
					) : (
						files.map(artifact => <KeyValue key={artifact.id} label={<span className="break-all">{artifact.fileName}</span>} value={artifact.missing ? t('queue.inspector.missing') : artifact.sizeBytes === undefined ? null : humanSize(artifact.sizeBytes)} placeholder="—" />)
					)}
				</KeyValueList>
			)}
		</Inspector>
	)
}
