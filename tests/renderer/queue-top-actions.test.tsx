import {fireEvent, render, screen} from '@testing-library/react'
import {afterEach, beforeEach, describe, expect, it, vi} from 'vite-plus/test'
import {QueueTopActions} from '@renderer/components/queue/QueueTopActions.js'
import {useAppStore} from '@renderer/store/useAppStore.js'
import {i18next} from '@shared/i18n/index.js'
import en from '@shared/i18n/locales/en.json' with {type: 'json'}
import {makeItem} from '../shared/fixtures.js'

// What the Downloads screen offers from the top bar, beside its name and count.
describe('QueueTopActions', () => {
	// The store is one object for the whole run, so an action stubbed here is
	// stubbed for every suite after it: put the real one back.
	let realRetry: (itemId: string) => Promise<void>
	let realQuickDownload: ReturnType<typeof useAppStore.getState>['quickDownload']

	beforeEach(async () => {
		await i18next.init({lng: 'en', resources: {en: {translation: en}}})
		realRetry = useAppStore.getState().retryQueueItem
		realQuickDownload = useAppStore.getState().quickDownload
		useAppStore.setState({queue: [], schedulerPaused: false, queueInspectorOpen: true})
	})

	afterEach(() => {
		useAppStore.setState({queue: [], schedulerPaused: false, queueInspectorOpen: true, retryQueueItem: realRetry, quickDownload: realQuickDownload})
	})

	it('counts the queue-wide actions it shows when nothing has failed', () => {
		useAppStore.setState({queue: [makeItem({id: 'a', title: 'A video', status: 'running'})]})

		render(<QueueTopActions />)

		expect(screen.getByTestId('queue-pause-all')).toBeInTheDocument()
		expect(screen.getByTestId('queue-resume-all')).toBeInTheDocument()
		expect(screen.getByTestId('queue-add-url')).toBeInTheDocument()
		// Retry answers a problem; with nothing failed there is no problem to answer.
		expect(screen.queryByTestId('queue-retry-failed')).toBeNull()
	})

	it('offers to retry only what failed, and says how much that is', () => {
		useAppStore.setState({queue: [makeItem({id: 'a', title: 'A video', status: 'error'}), makeItem({id: 'b', title: 'B video', status: 'error'}), makeItem({id: 'c', title: 'C video', status: 'done'})]})
		const retryQueueItem = vi.fn(async (_itemId: string) => {})
		useAppStore.setState({retryQueueItem})

		render(<QueueTopActions />)
		const retry = screen.getByTestId('queue-retry-failed')
		expect(retry).toHaveTextContent('Retry Failed (2)')

		fireEvent.click(retry)
		expect(retryQueueItem.mock.calls.map(call => call[0])).toEqual(['a', 'b'])
	})

	it('does not offer to pause a queue that is already paused', () => {
		useAppStore.setState({queue: [makeItem({id: 'a', title: 'A video', status: 'pending'})], schedulerPaused: true})

		render(<QueueTopActions />)

		expect(screen.getByTestId('queue-pause-all')).toHaveAttribute('aria-disabled', 'true')
		expect(screen.getByTestId('queue-resume-all')).not.toHaveAttribute('aria-disabled', 'true')
	})

	it('turns the inspector off and on, and says which it is', () => {
		render(<QueueTopActions />)
		const toggle = screen.getByTestId('queue-inspector-toggle')
		expect(toggle).toHaveAttribute('aria-pressed', 'true')

		fireEvent.click(toggle)
		expect(useAppStore.getState().queueInspectorOpen).toBe(false)
		expect(screen.getByTestId('queue-inspector-toggle')).toHaveAttribute('aria-pressed', 'false')
	})

	// One link into the queue without leaving it. The URL screen is still where a
	// download is set up in full.
	it('queues a link from the quick add, and refuses what is not a link', () => {
		const quickDownload = vi.fn(async (_request: {url: string; entry: string}) => {})
		useAppStore.setState({quickDownload: quickDownload})

		render(<QueueTopActions />)
		fireEvent.click(screen.getByTestId('queue-add-url'))

		const field = screen.getByTestId('queue-quick-add-url')
		fireEvent.change(field, {target: {value: 'not a link'}})
		expect(screen.getByTestId('queue-quick-add-confirm')).toHaveAttribute('aria-disabled', 'true')

		fireEvent.change(field, {target: {value: 'https://www.youtube.com/watch?v=abc'}})
		fireEvent.click(screen.getByTestId('queue-quick-add-confirm'))

		expect(quickDownload).toHaveBeenCalledWith({url: 'https://www.youtube.com/watch?v=abc', entry: 'downloads'})
		expect(screen.queryByTestId('queue-quick-add')).toBeNull()
	})

	it('closes the quick add without queuing anything', () => {
		const quickDownload = vi.fn(async (_request: {url: string; entry: string}) => {})
		useAppStore.setState({quickDownload: quickDownload})

		render(<QueueTopActions />)
		fireEvent.click(screen.getByTestId('queue-add-url'))
		fireEvent.change(screen.getByTestId('queue-quick-add-url'), {target: {value: 'https://example.com/video'}})
		fireEvent.click(screen.getByTestId('queue-quick-add-cancel'))

		expect(quickDownload).not.toHaveBeenCalled()
		expect(screen.queryByTestId('queue-quick-add')).toBeNull()
	})
})
