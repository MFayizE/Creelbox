export type CopiedLinkAction = {kind: 'none'} | {kind: 'fill'; url: string} | {kind: 'replace'; url: string; previous: string}

export interface CopiedLinkContext {
	downloadTabActive: boolean
	bulkOpen: boolean
	formatsLoading: boolean
}

// One rule: on the idle Download tab, a copied link goes into the URL field.
// Anything in flight (a probe, the bulk dialog) or another tab makes it wait;
// the latest copied link is taken afterwards.
export function canApplyCopiedLink({bulkOpen, downloadTabActive, formatsLoading}: CopiedLinkContext): boolean {
	return downloadTabActive && !bulkOpen && !formatsLoading
}

// A field with something in it is not overwritten: the link is handed back as
// a replacement for the deck to offer, with `previous` naming what it would
// displace.
export function resolveCopiedLink(link: string, currentUrl: string): CopiedLinkAction {
	const current = currentUrl.trim()
	if (current === link) return {kind: 'none'}
	return current ? {kind: 'replace', url: link, previous: currentUrl} : {kind: 'fill', url: link}
}
