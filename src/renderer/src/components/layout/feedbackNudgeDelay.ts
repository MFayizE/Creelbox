// How long the app waits before asking what you think of it. Browser-mock and
// the tests inject their own delay through `window.__NUDGE_DELAY_MS`, which is
// why this is a function rather than a constant read at the call site.
const DEFAULT_FEEDBACK_NUDGE_DELAY_MS = 45_000

export function resolveFeedbackNudgeDelay(injectedDelay: number | undefined): number {
	return typeof injectedDelay === 'number' && Number.isFinite(injectedDelay) && injectedDelay >= 0 ? injectedDelay : DEFAULT_FEEDBACK_NUDGE_DELAY_MS
}
