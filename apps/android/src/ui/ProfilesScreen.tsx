import {memo, useState, type ReactNode} from 'react'
import {Check, Pin, X} from 'lucide-react'
import {ProfileIcon, type AndroidProfileSummary} from './PullScreen.js'

type ProfileFilter = 'all' | 'video' | 'audio'

interface ProfilesScreenProps {
	profiles: readonly AndroidProfileSummary[]
	activeProfileId: string
	pinnedIds: readonly string[]
	onActivate: (profileId: string) => void
	onTogglePin: (profileId: string) => void
}

export const ProfilesScreen = memo(function ProfilesScreen({profiles, activeProfileId, pinnedIds, onActivate, onTogglePin}: ProfilesScreenProps): ReactNode {
	const [filter, setFilter] = useState<ProfileFilter>('all')

	const filtered = profiles.filter(p => {
		if (filter === 'video') return p.icon !== 'audio' && p.icon !== 'subtitles'
		if (filter === 'audio') return p.icon === 'audio' || p.icon === 'subtitles'
		return true
	})

	return (
		<div className="cb-inner">
			<div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
				<div className="cb-sec-row">
					<span>Pinned to Pull ({pinnedIds.length}/5)</span>
				</div>
				<div className="cb-chips">
					{pinnedIds.length > 0 ? (
						pinnedIds.map((id, idx) => {
							const p = profiles.find(pr => pr.id === id)
							if (!p) return null
							return (
								<button key={p.id} type="button" className="cb-chip active" onClick={() => onTogglePin(p.id)} aria-label={`Unpin ${p.name}`}>
									<span>
										{idx + 1}. {p.name}
									</span>
									<X size={14} aria-hidden />
								</button>
							)
						})
					) : (
						<span style={{fontSize: '13px', color: 'var(--fg-2)'}}>No pinned profiles. Tap Pin on any profile below.</span>
					)}
				</div>
			</div>

			<div className="cb-chips">
				{(
					[
						['all', 'All'],
						['video', 'Video'],
						['audio', 'Audio & Subs']
					] as const
				).map(([key, label]) => (
					<button key={key} type="button" className={`cb-chip${filter === key ? ' active' : ''}`} onClick={() => setFilter(key)}>
						{label}
					</button>
				))}
			</div>

			<div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
				{filtered.map(p => {
					const isActive = p.id === activeProfileId
					const isPinned = pinnedIds.includes(p.id)
					return (
						<div key={p.id} className="cb-card" style={isActive ? {borderColor: 'var(--accent)', background: 'var(--acc-soft)'} : undefined}>
							<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px'}}>
								<div style={{display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0}}>
									<span className="cb-set-cat-ic">
										<ProfileIcon icon={p.icon} size={20} />
									</span>
									<div style={{minWidth: 0}}>
										<div style={{fontSize: '15px', fontWeight: 700}}>{p.name}</div>
										<div style={{fontSize: '12.5px', color: 'var(--fg-2)', marginTop: '2px'}}>
											{p.tier} · {p.codec}
										</div>
									</div>
								</div>
								<button type="button" className={`cb-ic-btn${isPinned ? ' on' : ''}`} aria-label={isPinned ? `Unpin ${p.name}` : `Pin ${p.name}`} onClick={() => onTogglePin(p.id)}>
									<Pin size={18} aria-hidden />
								</button>
							</div>
							<div style={{display: 'flex', gap: '8px'}}>
								<button type="button" className={isActive ? 'cb-btn-cta cb-btn-sm' : 'cb-btn-tonal cb-btn-sm'} style={{flex: 1}} onClick={() => onActivate(p.id)}>
									{isActive ? <Check size={16} aria-hidden /> : null}
									<span>{isActive ? 'Active Profile' : 'Use Profile'}</span>
								</button>
							</div>
						</div>
					)
				})}
			</div>
		</div>
	)
})
