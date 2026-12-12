import {render, screen} from '@testing-library/react'
import {describe, expect, it} from 'vite-plus/test'
import {Download} from 'lucide-react'
import {StatePill} from '@renderer/components/console/StatePill.js'
import {KeyValue, KeyValueList} from '@renderer/components/console/KeyValue.js'
import {Inspector} from '@renderer/components/console/Inspector.js'

// The Console surfaces the queue repeats. Each is tested for the thing that
// would otherwise be rewritten slightly differently on every screen.
describe('StatePill', () => {
	it('says its reading in words, not only in colour', () => {
		render(
			<StatePill tone="stopped" icon={Download} testId="pill">
				Needs cookies
			</StatePill>
		)

		const pill = screen.getByTestId('pill')
		expect(pill).toHaveTextContent('Needs cookies')
		expect(pill).toHaveAttribute('data-state-tone', 'stopped')
	})
})

describe('KeyValue', () => {
	it('renders a definition list, and says so when a value is missing', () => {
		render(
			<KeyValueList testId="kvs">
				<KeyValue label="Source" value="youtube.com" testId="kv-source" />
				<KeyValue label="Remaining" placeholder="Not known" testId="kv-remaining" />
			</KeyValueList>
		)

		expect(screen.getByTestId('kvs').tagName).toBe('DL')
		expect(screen.getByTestId('kv-source')).toHaveTextContent('youtube.com')
		expect(screen.getByTestId('kv-remaining')).toHaveTextContent('Not known')
	})
})

describe('Inspector', () => {
	it('is a named landmark, and keeps its actions outside the scrolling body', () => {
		render(
			<Inspector label="Download details" heading="Sintel" subheading="Blender · 14:48" footer={<button type="button">Open</button>} testId="side">
				<p>Body</p>
			</Inspector>
		)

		const side = screen.getByRole('complementary', {name: 'Download details'})
		expect(side).toHaveAttribute('data-testid', 'side')
		expect(screen.getByRole('heading', {name: 'Sintel'})).toBeInTheDocument()
		// The footer is a sibling of the scrolling body, not inside it.
		expect(side.querySelector('footer')?.contains(screen.getByText('Body'))).toBe(false)
	})
})
