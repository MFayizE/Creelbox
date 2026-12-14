const MAX_YTDLP_STDOUT_CHARS = 32 * 1024 * 1024
const MAX_YTDLP_STDERR_CHARS = 2 * 1024 * 1024

function appendBoundedHead(current: string, addition: string, maxChars: number): string {
	if (addition.length === 0 || current.length >= maxChars) return current
	const remaining = maxChars - current.length
	return addition.length <= remaining ? current + addition : current + addition.slice(0, remaining)
}

function appendBoundedTail(current: string, addition: string, maxChars: number): string {
	if (addition.length === 0) return current
	const next = current + addition
	return next.length <= maxChars ? next : next.slice(next.length - maxChars)
}

/** Appends yt-dlp stdout (head-bounded for JSON integrity) and stderr (tail-bounded for error extraction). */
export function appendOutputStreams(state: {stdout: string; stderr: string}, outText: string, errText: string): void {
	state.stdout = appendBoundedHead(state.stdout, outText, MAX_YTDLP_STDOUT_CHARS)
	state.stderr = appendBoundedTail(state.stderr, errText, MAX_YTDLP_STDERR_CHARS)
}
