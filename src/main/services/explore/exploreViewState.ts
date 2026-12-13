import type {ExploreViewState} from '@shared/types.js'

// Google's sign-in hosts put the account's own identifiers in the query, so an
// address from one is shown without it.
const SIGN_IN_HOST = /^accounts\./

export const NO_PAGE: ExploreViewState = {url: '', title: '', canGoBack: false, canGoForward: false, loading: false, signedIn: false, error: null, adBlock: 'off', adBlockCount: 0}

export function displayUrl(raw: string): string {
	if (raw === '') return ''
	try {
		const url = new URL(raw)
		return SIGN_IN_HOST.test(url.hostname) ? `${url.origin}${url.pathname}` : raw
	} catch {
		return ''
	}
}

export function hostOf(raw: string): string {
	try {
		return new URL(raw).hostname
	} catch {
		return ''
	}
}

/**
 * Whether two readings of the view say the same thing.
 *
 * The shield's tally is deliberately left out. It moves with every request a
 * page makes, and counting it here would send an update for each one; it rides
 * along with the next real change instead, which on any page is the moment it
 * finishes loading — when someone might actually read it.
 */
export function sameState(a: ExploreViewState, b: ExploreViewState): boolean {
	return a.url === b.url && a.title === b.title && a.canGoBack === b.canGoBack && a.canGoForward === b.canGoForward && a.loading === b.loading && a.signedIn === b.signedIn && a.error === b.error && a.adBlock === b.adBlock
}
