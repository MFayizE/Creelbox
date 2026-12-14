import {cleanUrl} from '@shared/cleanUrl.js'
import {classifyPastedText} from '@shared/clipboardLinks.js'

/**
 * Normalizes tracking parameters across pasted single or multi-line links
 * while leaving plain lines and separators intact.
 */
export function cleanDeckPasteText(raw: string): string {
	const kind = classifyPastedText(raw).kind
	if (kind === 'bulk') {
		return raw
			.split(/(\r?\n)/)
			.map((part, index) =>
				index % 2 === 1
					? part
					: part
							.split(/(\s+|,+)/)
							.map(token => (/^https?:\/\//i.test(token) ? cleanUrl(token) : token))
							.join('')
			)
			.join('')
	}
	return cleanUrl(raw)
}

/**
 * Drops a resolved URL from the composer field even if its raw line kept
 * tracking parameters or surrounding whitespace.
 */
export function dropUrlFromBatchText(wizardUrl: string, targetUrl: string): string {
	return wizardUrl
		.split('\n')
		.filter(line => {
			const trimmed = line.trim()
			if (!trimmed) return false
			return trimmed !== targetUrl && cleanUrl(trimmed) !== targetUrl
		})
		.join('\n')
}
