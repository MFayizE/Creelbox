import {useRef, useState, type KeyboardEvent, type ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {Globe, Lock, ShieldOff} from 'lucide-react'
import type {ExploreSearchEngine} from '@shared/schemas.js'
import {exploreSearchEngineName} from '@shared/sites/exploreSearch.js'
import {InputGroup, InputGroupAddon, InputGroupInput} from '../ui/input-group.js'
import {Hint} from '../shared/Hint.js'

interface ExploreAddressBarProps {
	// The page's address, shown whenever the user is not editing.
	url: string
	// Named in the placeholder: where plain text is searched.
	searchEngine: ExploreSearchEngine
	// Enter with text in the bar; resolves true when the view navigates.
	onSubmit: (text: string) => Promise<boolean>
	// The text changed, or Esc was pressed: whatever Enter last said is stale.
	onEdit: () => void
	// Optional inline control inside the pill's right edge (e.g. Sniffer pill).
	trailing?: ReactNode
}

// P2-R45: an omnibox: any link opens, plain text searches the chosen engine. Focus selects the whole address so a
// paste replaces it; Esc or leaving the bar puts the page's address back.
// Nothing is judged while the user types: only Enter (see onSubmit).
export function ExploreAddressBar({url, searchEngine, onSubmit, onEdit, trailing}: ExploreAddressBarProps): ReactNode {
	const {t} = useTranslation()
	const [draft, setDraft] = useState<string | null>(null)
	// The mouse-up that ends a focusing click would collapse the selection.
	const keepSelectionRef = useRef(false)

	function submit(input: HTMLInputElement): void {
		const text = draft ?? url
		if (text.trim() === '') {
			setDraft(null)
			return
		}
		void onSubmit(text).then(navigated => {
			if (!navigated) return
			setDraft(null)
			input.blur()
		})
	}

	function onKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
		keepSelectionRef.current = false
		if (event.key === 'Enter') {
			// Enter while an input method is composing confirms the candidate (CJK), not the address.
			if (event.nativeEvent.isComposing) return
			event.preventDefault()
			submit(event.currentTarget)
		} else if (event.key === 'Escape') {
			event.preventDefault()
			setDraft(null)
			onEdit()
			event.currentTarget.select()
		}
	}

	const scheme = schemeOf(url)
	const {Icon, key, tone} = SCHEME_MARK[scheme]

	return (
		// The address is a pill with its scheme on the lead edge: an unencrypted
		// page is worth noticing before typing into it, and "http" at the start of
		// a long address is not something anyone reads.
		<InputGroup className="explore-url-pill h-9 min-w-0 flex-1 overflow-hidden">
			<InputGroupAddon align="inline-start">
				<Hint label={t(key)}>
					<span className={tone} data-testid="explore-address-scheme" data-scheme={scheme}>
						<Icon aria-hidden className="size-3.5" />
						<span className="sr-only">{t(key)}</span>
					</span>
				</Hint>
			</InputGroupAddon>
			<InputGroupInput
				value={draft ?? url}
				placeholder={t('explore.toolbar.addressPlaceholder', {engine: exploreSearchEngineName(searchEngine)})}
				aria-label={t('explore.toolbar.addressAria')}
				dir="ltr"
				spellCheck={false}
				autoComplete="off"
				enterKeyHint="go"
				onFocus={event => {
					keepSelectionRef.current = true
					setDraft(url)
					event.currentTarget.select()
				}}
				onMouseUp={event => {
					if (!keepSelectionRef.current) return
					keepSelectionRef.current = false
					event.preventDefault()
				}}
				onBlur={() => {
					keepSelectionRef.current = false
					setDraft(null)
				}}
				onChange={event => {
					setDraft(event.target.value)
					onEdit()
				}}
				onKeyDown={onKeyDown}
				className="min-w-0 font-mono text-xs text-muted-foreground focus:text-foreground md:text-xs"
				data-testid="explore-address"
			/>
			{trailing ? (
				<InputGroupAddon align="inline-end" className="pe-1.5">
					{trailing}
				</InputGroupAddon>
			) : null}
		</InputGroup>
	)
}

type AddressScheme = 'secure' | 'insecure' | 'none'

const SCHEME_MARK = {secure: {Icon: Lock, key: 'explore.toolbar.scheme.secure', tone: 'text-subtle-foreground'}, insecure: {Icon: ShieldOff, key: 'explore.toolbar.scheme.insecure', tone: 'text-warning'}, none: {Icon: Globe, key: 'explore.toolbar.scheme.none', tone: 'text-subtle-foreground'}} as const satisfies Record<
	AddressScheme,
	{Icon: typeof Lock; key: string; tone: string}
>

// Only the two schemes a page can be served over are judged; anything else
// (about:, a blank bar) is neither safe nor unsafe to say so about.
function schemeOf(url: string): AddressScheme {
	if (url.startsWith('https://')) return 'secure'
	return url.startsWith('http://') ? 'insecure' : 'none'
}
