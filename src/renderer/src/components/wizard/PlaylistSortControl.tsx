import type {ReactNode} from 'react'
import {useTranslation} from 'react-i18next'
import {PLAYLIST_SORT_MODES, playlistSortModeSchema} from '@shared/schemas.js'
import type {PlaylistSortMode} from '@shared/types.js'
import {ToggleGroup, ToggleGroupItem} from '../ui/toggle-group.js'

interface PlaylistSortControlProps {
	value: PlaylistSortMode
	onChange: (mode: PlaylistSortMode) => void
	/** True once hydration has settled and at least one sortable row carries a timestamp. */
	canSortByUpload: boolean
	/** True when at least one non-container row carries a duration. */
	canSortByDuration?: boolean
	/** True while placeholder hydration is still filling timestamps in. */
	isFetching: boolean
	disabled?: boolean
	hideUploadModes?: boolean
}

const SORT_MODE_LABEL_KEYS = {api: 'wizard.playlist.sortApi', 'upload-asc': 'wizard.playlist.sortUploadAsc', 'upload-desc': 'wizard.playlist.sortUploadDesc', 'duration-asc': 'wizard.playlist.sortDurationAsc'} as const satisfies Record<PlaylistSortMode, string>

function isSortMode(value: string | undefined): value is PlaylistSortMode {
	return playlistSortModeSchema.safeParse(value).success
}

export function PlaylistSortControl({value, onChange, canSortByUpload, canSortByDuration = true, isFetching, disabled = false, hideUploadModes = false}: PlaylistSortControlProps): ReactNode {
	const {t} = useTranslation()
	const modes = hideUploadModes ? (['api', 'duration-asc'] as const) : PLAYLIST_SORT_MODES
	return (
		<div className="flex flex-wrap items-center justify-between gap-2">
			<div className="flex flex-wrap items-center gap-2">
				<span className="text-xs text-muted-foreground">{t('wizard.playlist.sortLabel')}</span>
				<ToggleGroup
					size="sm"
					variant="outline"
					value={[value]}
					onValueChange={vals => {
						if (isSortMode(vals[0])) onChange(vals[0])
					}}
					spacing={1}
					className="flex flex-wrap gap-1"
					aria-label={t('wizard.playlist.sortLabel')}
					data-testid="playlist-sort-control"
				>
					{modes.map(mode => {
						const uploadMode = mode === 'upload-asc' || mode === 'upload-desc'
						const durationMode = mode === 'duration-asc'
						const key = SORT_MODE_LABEL_KEYS[mode]
						return (
							<ToggleGroupItem key={mode} value={mode} shape="chip" className="h-7 px-2.5 text-xs" disabled={disabled || (uploadMode && !canSortByUpload) || (durationMode && !canSortByDuration)} data-testid={`playlist-sort-${mode}`}>
								{t(key)}
							</ToggleGroupItem>
						)
					})}
				</ToggleGroup>
				{isFetching ? <span className="text-xs text-muted-foreground">{t('wizard.playlist.sortFetchingDates')}</span> : null}
			</div>
			<span className="hidden text-deck-micro text-subtle-foreground sm:inline">{t('wizard.playlist.rowSelectionTip')}</span>
		</div>
	)
}
