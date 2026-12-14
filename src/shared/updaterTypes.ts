import type {UpdateAvailablePayload} from './types.js'

export interface UpdateProgressPayload {
	percent: number
	bytesPerSecond: number
	transferred: number
	total: number
}

export type UpdateCheckStatus = {kind: 'idle'} | {kind: 'checking'} | {kind: 'upToDate'; checkedAt: number} | {kind: 'available'; info: UpdateAvailablePayload} | {kind: 'error'; message: string}
