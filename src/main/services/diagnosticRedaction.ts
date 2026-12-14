import {redactText} from 'yt-dlp-bridge/redaction'

// yt-dlp's switch for unredacted debug logs must never reach a log that leaves the machine.
const ALWAYS_REDACT = {}

// Scrubs what a log must not carry once it leaves the machine: the account name
// inside user folder paths and credential-like values. yt-dlp-bridge's redactText
// owns the yt-dlp secrets (PoT and visitor values, bearer and cookie headers,
// signed-URL sig/signature/expire); the rest are app-side names. Shared by the
// feedback upload and the diagnostics file so both publish the same thing.
function redactSegment(segment: string): string {
	return redactText(
		segment
			.replace(/\/home\/[^/\s"']+/g, '/home/<user>')
			.replace(/\/Users\/[^/\s"']+/g, '/Users/<user>')
			// Windows paths are case-insensitive and appear single- or JSON double-escaped.
			.replace(/([A-Z]:(?:\\\\|\\)Users(?:\\\\|\\))[^\\\r\n"']+/gi, '$1<user>')
			// Scrub embedded proxy/media URL credentials (`scheme://user:pass@host`) cleanly inside segments.
			.replace(/([a-z][a-z0-9+.-]*:\/\/)[^/@\s"':]+:[^/@\s"']*@/gi, '$1<redacted>@')
			.replace(/([?&](?:access_)?token=)[^&\s"']+/gi, '$1<redacted>')
			.replace(/([?&](?:api_)?key=)[^&\s"']+/gi, '$1<redacted>')
			.replace(/([?&](?:password|passwd|secret|session|auth|cookie)=)[^&\s"']+/gi, '$1<redacted>')
			// googlevideo carries the PoT token and a second signature as `pot` and `lsig`.
			.replace(/([?&](?:pot|lsig)=)[^&\s"']+/gi, '$1<redacted>'),
		'<redacted>',
		ALWAYS_REDACT
	)
}

export function redactDiagnosticLog(value: string): string {
	// Redact quote-delimited segments separately so trailing quotes in JSON logs are never consumed.
	return value
		.split(/((?:\\)?["'])/)
		.map((part, index) => (index % 2 === 0 ? redactSegment(part) : part))
		.join('')
}
