import {render, screen} from '@testing-library/react'
import {beforeEach, describe, expect, it} from 'vite-plus/test'
import {WizardPanel} from '@renderer/components/layout/WizardPanel.js'
import {useAppStore} from '@renderer/store/useAppStore.js'

// The wizard is three columns: the steps you are walking, the step itself, and
// what the run will do. The steps used to be an indicator that could only be
// read; they are a nav now, and `goToStep` is what keeps it honest -- it
// refuses anything ahead of where you are.
describe('Console wizard', () => {
	beforeEach(() => {
		useAppStore.setState({wizardStep: 'formats', wizardMode: 'single', wizardTitle: 'Sintel', wizardUrl: 'https://www.youtube.com/watch?v=x'})
	})

	it('walks the steps down the side, not across the top', () => {
		render(<WizardPanel />)

		expect(screen.getByTestId('wizard-steps')).toBeInTheDocument()
		expect(screen.queryByTestId('step-indicator')).not.toBeInTheDocument()
	})

	it('offers a way back to a step already passed, and none to one ahead', () => {
		render(<WizardPanel />)

		const nav = screen.getByTestId('wizard-steps')
		const items = [...nav.querySelectorAll<HTMLButtonElement>('[data-section-nav-item]')]
		expect(items.length).toBeGreaterThan(1)
		// Everything from the current step onward is unreachable; the step's own
		// controls move you forward, never the nav.
		const current = items.findIndex(item => item.getAttribute('aria-current') === 'step')
		expect(current).toBeGreaterThanOrEqual(0)
		for (const [index, item] of items.entries()) expect(item.disabled).toBe(index >= current)
	})

	it('says what the run will do, and what is still undecided', () => {
		render(<WizardPanel />)

		expect(screen.getByTestId('wizard-summary')).toBeInTheDocument()
		expect(screen.getByTestId('wizard-summary-subtitles')).toHaveTextContent('Not set')
	})
})
