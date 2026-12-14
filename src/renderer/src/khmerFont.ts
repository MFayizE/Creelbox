let loaded = false

/**
 * Loads Noto Sans Khmer font weights only when Khmer (`km`) is active, saving
 * ~700 KB of unused font payload for all other locales.
 */
export async function loadKhmerFontIfNeeded(lang: string): Promise<void> {
	if (lang !== 'km' || loaded) return
	loaded = true
	await Promise.all([import('@fontsource/noto-sans-khmer/400.css'), import('@fontsource/noto-sans-khmer/500.css'), import('@fontsource/noto-sans-khmer/600.css'), import('@fontsource/noto-sans-khmer/700.css')])
}
