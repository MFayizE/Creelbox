import {render, screen} from '@testing-library/react'
import {beforeEach, describe, expect, it} from 'vite-plus/test'
import {StatusStrip} from '@renderer/components/layout/StatusStrip.js'
import {useAppStore} from '@renderer/store/useAppStore.js'
import {makeItem} from '../shared/fixtures.js'

// The strip reports only what the renderer actually knows. Throughput, the
// tool versions and free disk space are not in the queue snapshot, so they are
// not here either -- a plausible-looking number would be worse than none.
describe('Console status strip', () => {
	beforeEach(() => {
		useAppStore.setState({queue: []})
	})

	it('says the app is at rest when nothing is queued', () => {
		render(<StatusStrip />)

		expect(screen.getByTestId('console-status-summary')).toHaveTextContent('Nothing downloading')
	})

	it('counts what is running and what is waiting', () => {
		useAppStore.setState({queue: [makeItem({id: 'a', title: 'A', status: 'running'}), makeItem({id: 'b', title: 'B', status: 'running'}), makeItem({id: 'c', title: 'C', status: 'pending'})]})

		render(<StatusStrip />)

		expect(screen.getByTestId('console-status-summary')).toHaveTextContent('2 downloading · 1 waiting')
	})

	it('reports paused and finished work alongside the summary', () => {
		useAppStore.setState({queue: [makeItem({id: 'a', title: 'A', status: 'paused-held'}), makeItem({id: 'b', title: 'B', status: 'done'}), makeItem({id: 'c', title: 'C', status: 'done'})]})

		render(<StatusStrip />)

		const strip = screen.getByTestId('console-status-strip')
		expect(strip).toHaveTextContent('1 paused')
		expect(strip).toHaveTextContent('2 finished')
	})
})
