import {describe, expect, it} from 'vite-plus/test'
import {selectItemTransfer, selectTotalTransferBps, type QueueTransferState} from '@renderer/store/queueTransfers.js'

const state: QueueTransferState = {queueTransfers: {a: {speedBps: 1_048_576, etaSeconds: 30}, b: {speedBps: 2_097_152}}}

describe('queue transfer selectors', () => {
	it('a reporting row gives its bytes per second and seconds remaining', () => {
		expect(selectItemTransfer(state, 'a')).toEqual({speedBps: 1_048_576, etaSeconds: 30})
	})

	it('a row with no ETA still gives its rate', () => {
		expect(selectItemTransfer(state, 'b')).toEqual({speedBps: 2_097_152})
	})

	it('a row that is not reporting gives null, never a stale number', () => {
		expect(selectItemTransfer(state, 'gone')).toBeNull()
	})

	it('the total is the sum of the rows reporting', () => {
		expect(selectTotalTransferBps(state)).toBe(3_145_728)
	})

	it('the total is 0 when nothing is transferring', () => {
		expect(selectTotalTransferBps({queueTransfers: {}})).toBe(0)
	})
})
