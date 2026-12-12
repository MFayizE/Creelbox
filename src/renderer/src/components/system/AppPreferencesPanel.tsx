import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {useShallow} from 'zustand/react/shallow'
import {Info, MessageCircle, Share2} from 'lucide-react'
import {ZOOM_MAX, ZOOM_MIN, ZOOM_STEP} from '@shared/schemas.js'
import {Button} from '../ui/button.js'
import {ButtonGroup} from '../ui/button-group.js'
import {Field, FieldContent, FieldDescription, FieldTitle} from '../ui/field.js'
import {useAppStore} from '../../store/useAppStore.js'
import {isFeedbackConfigured} from './feedbackForms.js'
import {LanguagePicker} from './LanguagePicker.js'
import {ThemeToggle} from './ThemeToggle.js'

// Where the control footer went.
//
// The Console has no footer row -- its bottom edge is the status strip, which
// reports rather than controls. These six lived in that row because there was
// nowhere else to put them; Settings is where they belong, and the rail keeps
// the one that is worth a click from anywhere (theme).
//
// The three-way theme control is still here in full. The rail's button cycles
// the same setting, so neither place can show a state the other cannot reach.
export function AppearanceFields(): ReactNode {
	const {t} = useTranslation()
	const {uiZoom, setUiZoom} = useAppStore(useShallow(state => ({uiZoom: state.uiZoom, setUiZoom: state.setUiZoom})))

	return (
		<>
			<Field orientation="horizontal" data-testid="setting-theme">
				<FieldContent>
					<FieldTitle>{t('settings.appearance.theme')}</FieldTitle>
					<FieldDescription>{t('settings.appearance.themeDesc')}</FieldDescription>
				</FieldContent>
				<ThemeToggle />
			</Field>

			<Field orientation="horizontal" data-testid="setting-zoom">
				<FieldContent>
					<FieldTitle>{t('settings.appearance.zoom')}</FieldTitle>
					<FieldDescription>{t('settings.appearance.zoomDesc')}</FieldDescription>
				</FieldContent>
				<div className="flex items-center gap-2">
					<ButtonGroup>
						<Button type="button" variant="outline" size="icon-xs" aria-label={t('app.zoomOut')} onClick={() => setUiZoom(uiZoom - ZOOM_STEP)} disabled={uiZoom <= ZOOM_MIN}>
							−
						</Button>
						<Button type="button" variant="outline" size="icon-xs" aria-label={t('app.zoomIn')} onClick={() => setUiZoom(uiZoom + ZOOM_STEP)} disabled={uiZoom >= ZOOM_MAX}>
							+
						</Button>
					</ButtonGroup>
					<span className="w-10 text-end text-sm text-muted-foreground tabular-nums">{Math.round(uiZoom * 100)}%</span>
				</div>
			</Field>

			<Field orientation="horizontal" data-testid="setting-language">
				<FieldContent>
					<FieldTitle>{t('settings.appearance.language')}</FieldTitle>
					<FieldDescription>{t('settings.appearance.languageDesc')}</FieldDescription>
				</FieldContent>
				<LanguagePicker />
			</Field>
		</>
	)
}

// What the app is and how to say something about it. Its own section: the
// prototype files About apart from the look of the window, and these three
// buttons are the only things in the app that belong there.
export function AboutActionsFields(): ReactNode {
	const {t} = useTranslation()
	const {setAboutDialogOpen, openShareDialog, setFeedbackDialogOpen, language} = useAppStore(useShallow(state => ({setAboutDialogOpen: state.setAboutDialogOpen, openShareDialog: state.openShareDialog, setFeedbackDialogOpen: state.setFeedbackDialogOpen, language: state.language})))
	return (
		<>
			<Field orientation="horizontal" data-testid="setting-app-actions">
				<FieldContent>
					<FieldTitle>{t('settings.appearance.aboutTitle')}</FieldTitle>
					<FieldDescription>{t('settings.appearance.aboutDesc')}</FieldDescription>
				</FieldContent>
				<div className="flex flex-wrap items-center gap-2">
					<Button type="button" variant="outline" size="sm" onClick={() => setAboutDialogOpen(true)} data-testid="btn-about">
						<Info data-icon="inline-start" aria-hidden />
						{t('about.button')}
					</Button>
					<Button type="button" variant="outline" size="sm" onClick={() => openShareDialog()} data-testid="btn-share">
						<Share2 data-icon="inline-start" aria-hidden />
						{t('share.footerLabel')}
					</Button>
					{isFeedbackConfigured(language) ? (
						<Button type="button" variant="outline" size="sm" onClick={() => setFeedbackDialogOpen(true)} data-testid="btn-feedback">
							<MessageCircle data-icon="inline-start" aria-hidden />
							{t('app.feedback')}
						</Button>
					) : null}
				</div>
			</Field>
		</>
	)
}
