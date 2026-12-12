import type {ReactNode} from 'react'
import {cn} from '@renderer/lib/utils.js'
import monogramPrimary from '@renderer/assets/brand/monogram-primary.svg'
import monogramReversed from '@renderer/assets/brand/monogram-reversed.svg'
import wordmarkPrimary from '@renderer/assets/brand/wordmark-primary.svg'
import wordmarkReversed from '@renderer/assets/brand/wordmark-reversed.svg'

// The brand marks come in a pair, and which one is right is decided by what is
// behind them, not by taste: the guidelines put the reversed mark on the ink
// and primary greens and the primary mark on white and the mint surfaces.
//
// Both are drawn and one is hidden, rather than swapping a `src` off the theme
// store, so the right mark is already painted on the first frame. A `src` that
// changes after mount shows the wrong mark for a frame on every cold start,
// and on a cold start that frame is the splash screen.
export type BrandMarkKind = 'monogram' | 'wordmark'

const ART: Record<BrandMarkKind, {light: string; dark: string}> = {monogram: {light: monogramPrimary, dark: monogramReversed}, wordmark: {light: wordmarkPrimary, dark: wordmarkReversed}}

export interface BrandMarkProps {
	kind?: BrandMarkKind
	// Sizes the box; both copies fill it, so the mark keeps its size either way.
	className?: string
	// Leave it out beside a name that is already said -- the rail's case.
	label?: string
	testId?: string
}

export function BrandMark({kind = 'monogram', className, label, testId}: BrandMarkProps): ReactNode {
	const art = ART[kind]
	const copy = 'block size-full object-contain'
	return (
		<span className={cn('block shrink-0', className)} data-testid={testId} data-brand-mark={kind} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
			<img src={art.light} alt="" className={cn(copy, 'dark:hidden')} data-brand-tone="light" />
			<img src={art.dark} alt="" className={cn(copy, 'hidden dark:block')} data-brand-tone="dark" />
		</span>
	)
}
