import {createListSelectionState, listSelectionReducer, pruneSet, type ListSelectionAction, type ListSelectionState} from '../shared/listSelection.js'
import {loadQueueTablePreferences, sanitizeQueueTablePreferences, type QueueTablePreferences} from './queueTablePreferences.js'
import {EMPTY_QUEUE_FILTERS, type QueueSearchFilters} from './queueFiltering.js'

export interface QueueManagerState {
	filters: QueueSearchFilters
	selection: ListSelectionState
	expandedIds: Set<string>
	tablePreferences: QueueTablePreferences
}

export type QueueManagerAction =
	| {type: 'set-filters'; filters: Partial<QueueSearchFilters>}
	| {type: 'clear-filters'}
	| {type: 'selection'; action: ListSelectionAction}
	| {type: 'set-expanded'; ids: Set<string>}
	| {type: 'toggle-expanded'; itemId: string}
	| {type: 'set-table-preferences'; preferences: QueueTablePreferences}
	| {type: 'prune-ids'; liveIds: ReadonlySet<string>}

export function createQueueManagerState(): QueueManagerState {
	return {filters: EMPTY_QUEUE_FILTERS, selection: createListSelectionState(), expandedIds: new Set(), tablePreferences: loadQueueTablePreferences()}
}

export function queueManagerReducer(state: QueueManagerState, action: QueueManagerAction): QueueManagerState {
	if (action.type === 'set-filters') return {...state, filters: {...state.filters, ...action.filters}}
	if (action.type === 'clear-filters') return {...state, filters: EMPTY_QUEUE_FILTERS}
	if (action.type === 'selection') {
		const selection = listSelectionReducer(state.selection, action.action)
		return selection === state.selection ? state : {...state, selection}
	}
	if (action.type === 'set-expanded') return {...state, expandedIds: new Set(action.ids)}
	if (action.type === 'toggle-expanded') {
		const expandedIds = new Set(state.expandedIds)
		if (expandedIds.has(action.itemId)) expandedIds.delete(action.itemId)
		else expandedIds.add(action.itemId)
		return {...state, expandedIds}
	}
	if (action.type === 'set-table-preferences') return {...state, tablePreferences: sanitizeQueueTablePreferences(action.preferences)}
	if (action.type === 'prune-ids') {
		const selection = listSelectionReducer(state.selection, {type: 'prune', liveIds: action.liveIds})
		const expandedIds = pruneSet(state.expandedIds, action.liveIds).ids
		return selection === state.selection && expandedIds === state.expandedIds ? state : {...state, selection, expandedIds}
	}
	return state
}
