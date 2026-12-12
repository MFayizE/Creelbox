// @vitest-environment jsdom
import {fireEvent, render, screen} from '@testing-library/react'
import {describe, expect, it, vi} from 'vite-plus/test'
import {VideoColumn} from '@renderer/components/wizard/format/VideoColumn.js'
import {selectView} from '@renderer/store/formatSelectionView.js'
import type {FormatOption} from '@shared/types.js'

const video = (formatId: string, height: number, videoCodec: string, extra: Partial<FormatOption> = {}): FormatOption => ({
	formatId,
	label: formatId,
	ext: 'mp4',
	resolution: `${Math.round((height * 16) / 9)}x${height}`,
	width: Math.round((height * 16) / 9),
	height,
	videoCodec,
	fps: 30,
	isVideoOnly: true,
	isAudioOnly: false,
	...extra
})

const AUDIO: FormatOption = {formatId: '140', label: 'm4a', ext: 'm4a', resolution: 'audio only', abr: 128, isVideoOnly: false, isAudioOnly: true}

function renderVideo(formats: FormatOption[], selected: string): ReturnType<typeof vi.fn> {
	const onSelect = vi.fn()
	const view = selectView({selectedVideoFormatId: selected, audioSelection: {kind: 'native', formatId: '140'}, lastConvertBitrate: 192, mediaKind: 'video', wizardFormats: formats})
	render(<VideoColumn view={view.video} selectedVideoFormatId={selected} onSelect={onSelect} onFilter={vi.fn()} />)
	return onSelect
}

const headers = (): string[] => screen.getAllByRole('columnheader').map(cell => cell.textContent ?? '')

describe('Format table', () => {
	it('gives every fact its own column instead of one chip', () => {
		renderVideo([video('137', 1080, 'avc1.640028', {tbr: 4500, filesize: 100_000_000}), video('248', 720, 'vp9'), AUDIO], '137')

		expect(headers()).toEqual(['Choose a stream', 'Resolution', 'Codec', 'FPS', 'Size', 'Bitrate', 'Notes'])
		const first = screen.getAllByRole('radio')[0].closest('tr')
		expect(first).toHaveTextContent('1080p')
		expect(first).toHaveTextContent('H.264')
		expect(first).toHaveTextContent('30')
	})

	it('spends no column on a range every stream shares', () => {
		renderVideo([video('137', 1080, 'avc1.640028'), video('248', 720, 'vp9'), AUDIO], '137')
		expect(headers()).not.toContain('Range')
	})

	it('names the range when streams differ in it', () => {
		renderVideo([video('337', 2160, 'vp9', {dynamicRange: 'HDR'}), video('137', 1080, 'avc1.640028'), AUDIO], '137')
		expect(headers()).toContain('Range')
	})

	it('picks a stream from anywhere in its row, not the radio alone', () => {
		const onSelect = renderVideo([video('137', 1080, 'avc1.640028'), video('248', 720, 'vp9'), AUDIO], '137')

		const other = screen.getAllByRole('radio')[1].closest('tr')
		expect(other).not.toBeNull()
		fireEvent.click(other as HTMLElement)
		expect(onSelect).toHaveBeenCalledWith('248')
	})

	it('marks the chosen row, and only it', () => {
		renderVideo([video('137', 1080, 'avc1.640028'), video('248', 720, 'vp9'), AUDIO], '248')

		const rows = screen.getAllByRole('radio').map(radio => radio.closest('tr'))
		expect(rows.map(row => row?.getAttribute('data-state'))).toEqual([null, 'selected'])
	})
})
