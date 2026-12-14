import {type ReactNode} from 'react'
import {useShallow} from 'zustand/react/shallow'
import {useTranslation} from 'react-i18next'
import {Check} from 'lucide-react'
import {useAppStore} from '../../store/useAppStore.js'
import {ToggleGroup, ToggleGroupItem} from '../ui/toggle-group.js'
import {Button} from '../ui/button.js'
import {SPONSORBLOCK_CATEGORIES, SPONSORBLOCK_MODES} from '@shared/schemas.js'
import type {SponsorBlockMode} from '@shared/types.js'
import {SectionLabel} from '../shared/SectionLabel.js'
import {SPONSOR_BLOCK_MODE_LABEL_KEYS} from '@renderer/lib/outputLabels.js'
import {cn} from '@renderer/lib/utils.js'

const SB_MODE_HINT_KEYS = {off: 'wizard.sponsorblock.modeHint.off', mark: 'wizard.sponsorblock.modeHint.mark', remove: 'wizard.sponsorblock.modeHint.remove'} as const satisfies Record<SponsorBlockMode, string>

function isSponsorBlockMode(value: string | undefined): value is SponsorBlockMode {
	return value !== undefined && (SPONSORBLOCK_MODES as readonly string[]).includes(value)
}

// The SponsorBlock controls: rendered inside SponsorBlock & Output step for both
// single-video and batch runs when the extractor/media supports SponsorBlock.
export function SponsorBlockFields(): ReactNode {
	const {t} = useTranslation()
	const {wizardSponsorBlockMode, wizardSponsorBlockCategories, setSponsorBlockMode, toggleSponsorBlockCategory} = useAppStore(
		useShallow(state => ({wizardSponsorBlockMode: state.wizardSponsorBlockMode, wizardSponsorBlockCategories: state.wizardSponsorBlockCategories, setSponsorBlockMode: state.setSponsorBlockMode, toggleSponsorBlockCategory: state.toggleSponsorBlockCategory}))
	)

	const showCategories = wizardSponsorBlockMode !== 'off'

	return (
		<div className="flex flex-col gap-3">
			<ToggleGroup
				value={[wizardSponsorBlockMode]}
				onValueChange={values => {
					const next = values[0]
					if (isSponsorBlockMode(next)) setSponsorBlockMode(next)
				}}
				aria-label={t('wizard.sponsorblock.modeHeading')}
				spacing={1}
				className="grid w-full grid-cols-1 gap-1.5 rounded-xl border border-border bg-secondary p-1 sm:grid-cols-3"
			>
				{SPONSORBLOCK_MODES.map(mode => (
					<ToggleGroupItem key={mode} value={mode} className="h-9 flex-1 rounded-lg border border-transparent font-bold text-muted-foreground hover:text-foreground data-pressed:border-accent-border data-pressed:bg-card data-pressed:text-selected-foreground data-pressed:shadow-xs">
						{t(SPONSOR_BLOCK_MODE_LABEL_KEYS[mode])}
					</ToggleGroupItem>
				))}
			</ToggleGroup>

			<p className="m-0 text-xs leading-relaxed text-muted-foreground">{t(SB_MODE_HINT_KEYS[wizardSponsorBlockMode])}</p>

			{showCategories ? (
				<div className="flex flex-col gap-2 pt-1" data-testid="sb-categories">
					<SectionLabel>{t('wizard.sponsorblock.categoriesHeading')}</SectionLabel>
					<div className="flex flex-wrap gap-1.5">
						{SPONSORBLOCK_CATEGORIES.map(cat => {
							const isChecked = wizardSponsorBlockCategories.includes(cat)
							return (
								<Button
									key={cat}
									type="button"
									size="xs"
									variant="outline"
									aria-pressed={isChecked}
									onClick={() => toggleSponsorBlockCategory(cat)}
									data-testid={`sb-cat-${cat}`}
									className={cn('h-7.5 gap-1.5 rounded-full px-3 text-xs font-semibold', isChecked ? 'border-accent-border bg-accent text-selected-foreground hover:bg-accent/85' : 'border-border bg-secondary text-muted-foreground hover:text-foreground')}
								>
									{isChecked ? <Check className="size-3 stroke-[2.5]" aria-hidden /> : null}
									<span>{t(`wizard.sponsorblock.cat.${cat}`)}</span>
								</Button>
							)
						})}
					</div>
				</div>
			) : null}
		</div>
	)
}
