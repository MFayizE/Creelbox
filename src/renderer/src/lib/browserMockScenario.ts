// The browser-mock scenario the page was opened with, read once from the query
// string. Only the mock sets it; in the real app it is always null.
//
// Shared because the shell and the download home each need it and each used to
// carry its own copy of this function.
export function browserMockScenarioId(): string | null {
	try {
		return new URLSearchParams(window.location.search).get('scenario')
	} catch {
		return null
	}
}
