import {useEffect, useState, type ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Gauge} from 'lucide-react'
import {formatLimitRateLabel} from '@shared/limitRate.js'
import {selectTotalTransferBps} from '../../store/queueTransfers.js'
import {useAppStore} from '../../store/useAppStore.js'
import {Button} from '../ui/button.js'
import {Popover, PopoverContent, PopoverTrigger} from '../ui/popover.js'
import {LimitRatePicker} from '../shared/LimitRatePicker.js'

// Seven readings, half a second apart, as the design sheet draws them: a little
// over three seconds of history, which is enough to see a rate steady or fall.
const POINTS = 7
const SAMPLE_MS = 500

/** The rate in the app's own spelling, which is binary everywhere else. */
function rateLabel(bytesPerSecond: number): string {
	if (bytesPerSecond >= 1024 ** 3) return `${(bytesPerSecond / 1024 ** 3).toFixed(1)} GiB/s`
	if (bytesPerSecond >= 1024 ** 2) return `${(bytesPerSecond / 1024 ** 2).toFixed(1)} MiB/s`
	if (bytesPerSecond >= 1024) return `${(bytesPerSecond / 1024).toFixed(0)} KiB/s`
	return '0.0 MiB/s'
}

/** The line, drawn over whatever the tallest reading is so the shape always fills it. */
function points(history: readonly number[]): string {
	const peak = Math.max(1, ...history)
	return history.map((value, index) => `${index * 9},${Math.round(16 - (value / peak) * 13)}`).join(' ')
}

/**
 * What the whole queue is moving, and the cap it is moving under.
 *
 * Sampled on a timer rather than on every store event: the feed reports several
 * times a second, and a sparkline wants readings at an even spacing, not one per
 * payload.
 */
export function QueueTransferPill(): ReactNode {
	const {t} = useTranslation()
	const limitRate = useAppStore(state => state.settings?.common.limitRate)
	const setLimitRate = useAppStore(state => state.setLimitRate)
	const [history, setHistory] = useState<number[]>(() => Array.from({length: POINTS}, () => 0))

	useEffect(() => {
		const timer = window.setInterval(() => {
			setHistory(previous => [...previous.slice(1), selectTotalTransferBps(useAppStore.getState())])
		}, SAMPLE_MS)
		return () => window.clearInterval(timer)
	}, [])

	const current = history.at(-1) ?? 0
	const capped = limitRate?.trim() ? limitRate : undefined

	return (
		<span className="flex items-center gap-2.5 rounded-deck-control border border-border bg-card px-3 py-1" data-testid="queue-transfer-pill">
			<svg width="54" height="18" viewBox="0 0 54 18" aria-hidden className="block shrink-0">
				<polyline points={points(history)} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-primary" />
			</svg>
			<span className="min-w-[4.5rem] font-mono text-caption font-bold text-selected tabular-nums" data-testid="queue-transfer-rate">
				{rateLabel(current)}
			</span>
			<Popover>
				<PopoverTrigger
					render={
						<Button type="button" variant="ghost" size="xs" className="gap-1 text-caption" aria-label={t('wizard.url.limitRate.label')} data-testid="queue-speed-limit">
							<Gauge aria-hidden />
							{capped ? formatLimitRateLabel(capped) : t('wizard.url.limitRate.off')}
						</Button>
					}
				/>
				<PopoverContent align="end" sideOffset={8} className="w-64">
					<LimitRatePicker value={capped} onChange={value => void setLimitRate(value)} />
				</PopoverContent>
			</Popover>
		</span>
	)
}
