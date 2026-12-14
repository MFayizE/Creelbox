import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {ArrowRight, Compass, ShieldAlert, type LucideIcon} from 'lucide-react'
import {Alert, AlertDescription, AlertTitle} from '../ui/alert.js'
import {Button} from '../ui/button.js'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '../ui/card.js'
import {IconTile} from '../shared/IconTile.js'
import {ExplorePreview} from './ExplorePreview.js'

interface ExploreNoticeProps {
	// The active download profile, as the preview's Download split names it.
	ProfileIcon: LucideIcon
	onContinue: () => void
}

// First-run screen. Nothing loads in the Explore view until it is
// acknowledged; a picture of Explore above the text shows what is coming.
export function ExploreNotice({ProfileIcon, onContinue}: ExploreNoticeProps): ReactNode {
	const {t} = useTranslation()
	return (
		<div className="flex min-h-0 w-full flex-1 flex-col px-4 py-4 sm:px-6">
			<Card variant="glass" className="mx-auto my-auto w-full max-w-2xl gap-0 p-0 ring-1 ring-primary/20" data-testid="explore-notice">
				<div className="@container border-b border-border/70 bg-secondary/45 p-4 sm:p-5">
					<ExplorePreview ProfileIcon={ProfileIcon} />
				</div>
				<CardHeader className="px-5 pt-5 pb-0 sm:px-6 sm:pt-6">
					<div className="flex min-w-0 items-start gap-3.5">
						<IconTile tone="lit" className="mt-0.5">
							<Compass />
						</IconTile>
						<div className="min-w-0 flex-1">
							<CardTitle className="text-headline font-semibold">{t('explore.notice.title')}</CardTitle>
							<CardDescription className="mt-1.5 text-body leading-relaxed text-subtle-foreground">{t('explore.notice.body')}</CardDescription>
						</div>
					</div>
				</CardHeader>
				<CardContent className="flex flex-col gap-4 px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
					<Alert variant="warning">
						<ShieldAlert aria-hidden />
						<AlertTitle>{t('explore.notice.riskTitle')}</AlertTitle>
						<AlertDescription>{t('explore.notice.riskBody')}</AlertDescription>
					</Alert>
					<div className="flex items-center justify-end border-t border-border/60 pt-4">
						<Button type="button" variant="glow" size="lg" onClick={onContinue} data-testid="explore-notice-continue">
							{t('explore.notice.continue')}
							<ArrowRight aria-hidden data-icon="inline-end" className="rtl:rotate-180" />
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	)
}
