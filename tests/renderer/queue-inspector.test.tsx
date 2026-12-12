import {render, screen, fireEvent} from '@testing-library/react'
import {beforeEach, describe, expect, it} from 'vite-plus/test'
import {QueueInspector} from '@renderer/components/queue/QueueInspector.js'
import {useAppStore} from '@renderer/store/useAppStore.js'
import {makeItem} from '../shared/fixtures.js'

// The inspector reports the selected row from the queue snapshot the renderer
// already holds. A fact the snapshot does not carry says so rather than
// showing a plausible blank.
describe('Queue inspector', () => {
	beforeEach(() => {
		useAppStore.setState({queue: []})
	})

	it('asks for a selection when there is none', () => {
		render(<QueueInspector item={null} />)

		expect(screen.getByTestId('queue-inspector-empty')).toBeInTheDocument()
	})

	it('names the row, its source and its state', () => {
		render(<QueueInspector item={makeItem({id: 'a', title: 'Sintel', url: 'https://www.youtube.com/watch?v=x', status: 'running', progressPercent: 34})} />)

		expect(screen.getByRole('heading', {name: 'Sintel'})).toBeInTheDocument()
		expect(screen.getByTestId('queue-inspector-source')).toHaveTextContent('youtube.com')
		expect(screen.getByTestId('queue-inspector-state')).toHaveAttribute('data-state-tone', 'running')
	})

	it('lists the files a finished row made', () => {
		const item = makeItem({id: 'b', title: 'Spring', status: 'done'})
		render(<QueueInspector item={{...item, artifacts: [{id: 'f1', kind: 'media', path: '/out/Spring.mp4', fileName: 'Spring.mp4', sizeBytes: 1024 * 1024, discoveredAt: '2026-01-01T00:00:00.000Z'}]}} />)

		fireEvent.click(screen.getByTestId('queue-inspector-tab-files'))

		expect(screen.getByTestId('queue-inspector-files')).toHaveTextContent('Spring.mp4')
	})

	it('says a row has no files rather than showing an empty list', () => {
		render(<QueueInspector item={makeItem({id: 'c', title: 'Waiting one', status: 'pending'})} />)

		fireEvent.click(screen.getByTestId('queue-inspector-tab-files'))

		expect(screen.getByTestId('queue-inspector-no-files')).toBeInTheDocument()
	})
})
