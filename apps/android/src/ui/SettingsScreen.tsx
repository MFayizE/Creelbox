import {memo, useState, type ReactNode} from 'react'
import {ArrowLeft, ChevronRight, Cookie, Download, FolderOpen, Palette, RefreshCw, Shield, Smartphone} from 'lucide-react'
import type {UpdateCheckStatus} from '@shared/updaterTypes.js'
import {CreelboxEngine} from '../bridge/androidEnginePlugin.js'

type SettingsSection = null | 'appearance' | 'storage' | 'cookies' | 'updates'

interface SettingsScreenProps {
	themeMode: 'system' | 'light' | 'dark'
	onThemeModeChange: (mode: 'system' | 'light' | 'dark') => void
	saveFolderLabel: string
	onChooseSaveFolder: () => Promise<void>
	wifiOnly: boolean
	onToggleWifiOnly: (next: boolean) => void
	cookiesFilePath: string | null
	onChooseCookieFile: () => Promise<void>
	onClearCookieFile: () => void
	onSignOutExplore: () => Promise<void>
	ytDlpVersion: string
	onToast: (msg: string) => void
	onClose: () => void
}

function SwitchRow({label, description, checked, onChange}: {label: string; description: string; checked: boolean; onChange: (next: boolean) => void}): ReactNode {
	return (
		<div className="cb-set-item">
			<div style={{minWidth: 0, flex: 1}}>
				<div style={{fontSize: '14.5px', fontWeight: 700}}>{label}</div>
				<div style={{fontSize: '12.5px', color: 'var(--fg-2)', marginTop: '2px', lineHeight: 1.4}}>{description}</div>
			</div>
			<button type="button" role="switch" aria-checked={checked} aria-label={label} className={`cb-sw${checked ? ' on' : ''}`} onClick={() => onChange(!checked)}>
				<span className="cb-sw-track">
					<span className="cb-sw-thumb" />
				</span>
			</button>
		</div>
	)
}

export const SettingsScreen = memo(function SettingsScreen({themeMode, onThemeModeChange, saveFolderLabel, onChooseSaveFolder, wifiOnly, onToggleWifiOnly, cookiesFilePath, onChooseCookieFile, onClearCookieFile, onSignOutExplore, ytDlpVersion, onToast, onClose}: SettingsScreenProps): ReactNode {
	const [section, setSection] = useState<SettingsSection>(null)
	const [updateStatus, setUpdateStatus] = useState<UpdateCheckStatus>({kind: 'idle'})
	const [updatingEngine, setUpdatingEngine] = useState(false)
	const [savingDiag, setSavingDiag] = useState(false)

	const title = section === 'appearance' ? 'Appearance' : section === 'storage' ? 'Downloads & Storage' : section === 'cookies' ? 'Explore & Cookies' : section === 'updates' ? 'Updates & Diagnostics' : 'Settings'

	async function handleCheckAppUpdate(): Promise<void> {
		setUpdateStatus({kind: 'checking'})
		const next = await window.appApi.updater.check()
		setUpdateStatus(next)
	}

	async function handleInstallAppUpdate(): Promise<void> {
		const res = await window.appApi.updater.install()
		if (!res.ok) {
			onToast(res.error)
		}
	}

	async function handleUpdateYtDlp(): Promise<void> {
		setUpdatingEngine(true)
		try {
			const res = await CreelboxEngine.updateYtDlp()
			if (res.ok) {
				onToast(res.updated ? `Updated yt-dlp to ${res.version ?? 'latest'}` : `yt-dlp is already up to date (${res.version ?? ytDlpVersion})`)
			} else {
				onToast(res.message ?? 'Could not update yt-dlp')
			}
		} catch {
			onToast('Could not reach PyPI to update yt-dlp')
		} finally {
			setUpdatingEngine(false)
		}
	}

	async function handleSaveDiagnostics(): Promise<void> {
		setSavingDiag(true)
		try {
			const res = await window.appApi.logs.saveDiagnostics()
			if (res.ok) {
				onToast(`Diagnostics saved to ${res.data.path}`)
			} else {
				onToast(res.error.message)
			}
		} finally {
			setSavingDiag(false)
		}
	}

	return (
		<div className="cb-settings-overlay" role="region" aria-label="Settings">
			<header className="cb-topbar">
				<div className="cb-tb-left">
					<button
						type="button"
						className="cb-ic-btn"
						aria-label={section ? 'Back to Settings' : 'Close Settings'}
						onClick={() => {
							if (section) setSection(null)
							else onClose()
						}}
					>
						<ArrowLeft size={20} aria-hidden />
					</button>
					<span className="cb-tb-title">{title}</span>
				</div>
			</header>

			<div className="cb-body">
				<div className="cb-inner">
					{section === null ? (
						<div style={{display: 'flex', flexDirection: 'column'}}>
							<button type="button" className="cb-set-cat-row" onClick={() => setSection('storage')}>
								<span className="cb-set-cat-ic">
									<Download size={20} aria-hidden />
								</span>
								<div style={{flex: 1, minWidth: 0}}>
									<div style={{fontSize: '15px', fontWeight: 700}}>Downloads &amp; Storage</div>
									<div style={{fontSize: '12.5px', color: 'var(--fg-2)'}}>Save folder ({saveFolderLabel}), Wi-Fi only</div>
								</div>
								<ChevronRight size={18} style={{color: 'var(--fg-3)'}} aria-hidden />
							</button>

							<button type="button" className="cb-set-cat-row" onClick={() => setSection('cookies')}>
								<span className="cb-set-cat-ic">
									<Cookie size={20} aria-hidden />
								</span>
								<div style={{flex: 1, minWidth: 0}}>
									<div style={{fontSize: '15px', fontWeight: 700}}>Explore &amp; Cookies</div>
									<div style={{fontSize: '12.5px', color: 'var(--fg-2)'}}>{cookiesFilePath ? 'Custom cookies.txt active' : 'Import Desktop cookies or sign out'}</div>
								</div>
								<ChevronRight size={18} style={{color: 'var(--fg-3)'}} aria-hidden />
							</button>

							<button type="button" className="cb-set-cat-row" onClick={() => setSection('appearance')}>
								<span className="cb-set-cat-ic">
									<Palette size={20} aria-hidden />
								</span>
								<div style={{flex: 1, minWidth: 0}}>
									<div style={{fontSize: '15px', fontWeight: 700}}>Appearance</div>
									<div style={{fontSize: '12.5px', color: 'var(--fg-2)'}}>Theme ({themeMode})</div>
								</div>
								<ChevronRight size={18} style={{color: 'var(--fg-3)'}} aria-hidden />
							</button>

							<button type="button" className="cb-set-cat-row" onClick={() => setSection('updates')}>
								<span className="cb-set-cat-ic">
									<Smartphone size={20} aria-hidden />
								</span>
								<div style={{flex: 1, minWidth: 0}}>
									<div style={{fontSize: '15px', fontWeight: 700}}>Updates &amp; Diagnostics</div>
									<div style={{fontSize: '12.5px', color: 'var(--fg-2)'}}>
										Creelbox v{window.appVersion} · yt-dlp {ytDlpVersion}
									</div>
								</div>
								<ChevronRight size={18} style={{color: 'var(--fg-3)'}} aria-hidden />
							</button>
						</div>
					) : null}

					{section === 'storage' ? (
						<>
							<div className="cb-card">
								<strong style={{fontSize: '14.5px'}}>Save folder</strong>
								<div className="cb-mono" style={{fontSize: '12.5px', color: 'var(--acc-fg)', wordBreak: 'break-all'}}>
									{saveFolderLabel}
								</div>
								<div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
									<button type="button" className="cb-btn-tonal cb-btn-sm" onClick={() => void onChooseSaveFolder()}>
										<FolderOpen size={16} aria-hidden />
										<span>Choose folder (SAF)</span>
									</button>
									<button type="button" className="cb-btn-tonal cb-btn-sm" onClick={() => void window.appApi.shell.openFolder()}>
										<span>Open Downloads</span>
									</button>
								</div>
							</div>

							<div className="cb-card" style={{gap: 0, padding: '4px 16px'}}>
								<SwitchRow label="Download on Wi-Fi only" description="Pause downloads on metered 4G/5G cellular data and resume automatically on Wi-Fi." checked={wifiOnly} onChange={onToggleWifiOnly} />
							</div>
						</>
					) : null}

					{section === 'cookies' ? (
						<>
							<div className="cb-banner">
								<strong>Google blocks sign-in in built-in browsers</strong>
								<span>Sites like Vimeo and SoundCloud sign in normally in Explore. For private or age-restricted YouTube videos, import a Netscape cookies.txt exported from desktop.</span>
							</div>

							<div className="cb-card">
								<strong style={{fontSize: '14.5px'}}>Cookies file (cookies.txt)</strong>
								<div className="cb-mono" style={{fontSize: '12px', color: cookiesFilePath ? 'var(--acc-fg)' : 'var(--fg-2)', wordBreak: 'break-all'}}>
									{cookiesFilePath ?? 'No cookies file selected'}
								</div>
								<div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
									<button type="button" className="cb-btn-cta cb-btn-sm" onClick={() => void onChooseCookieFile()}>
										Import cookies.txt
									</button>
									{cookiesFilePath ? (
										<button type="button" className="cb-btn-tonal cb-btn-sm danger" onClick={onClearCookieFile}>
											Clear
										</button>
									) : null}
								</div>
							</div>

							<div className="cb-card">
								<strong style={{fontSize: '14.5px'}}>Explore browsing data</strong>
								<div style={{fontSize: '13px', color: 'var(--fg-2)'}}>Clears all site cookies stored in the built-in Explore browser.</div>
								<button type="button" className="cb-btn-tonal cb-btn-sm danger" style={{alignSelf: 'flex-start'}} onClick={() => void onSignOutExplore()}>
									<Shield size={16} aria-hidden />
									<span>Sign out of Explore</span>
								</button>
							</div>
						</>
					) : null}

					{section === 'appearance' ? (
						<div className="cb-card">
							<strong style={{fontSize: '14.5px'}}>Theme</strong>
							<div className="cb-seg-group" role="group" aria-label="Theme">
								{(
									[
										['system', 'System'],
										['light', 'Light'],
										['dark', 'Dark']
									] as const
								).map(([mode, label]) => (
									<button key={mode} type="button" className={`cb-seg-btn${themeMode === mode ? ' active' : ''}`} onClick={() => onThemeModeChange(mode)}>
										{label}
									</button>
								))}
							</div>
						</div>
					) : null}

					{section === 'updates' ? (
						<>
							<div className="cb-card">
								<strong style={{fontSize: '14.5px'}}>Creelbox Android v{window.appVersion}</strong>
								<div style={{fontSize: '13px', color: 'var(--fg-2)'}}>
									{updateStatus.kind === 'checking'
										? 'Checking GitHub Releases…'
										: updateStatus.kind === 'upToDate'
											? 'You are on the latest release.'
											: updateStatus.kind === 'available'
												? `v${updateStatus.info.version} is available.`
												: updateStatus.kind === 'error'
													? updateStatus.message
													: 'Checks GitHub Releases for an ABI-matched APK.'}
								</div>
								<div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
									<button type="button" className="cb-btn-tonal cb-btn-sm" onClick={() => void handleCheckAppUpdate()}>
										<RefreshCw size={15} aria-hidden />
										<span>Check for updates</span>
									</button>
									{updateStatus.kind === 'available' ? (
										<button type="button" className="cb-btn-cta cb-btn-sm" onClick={() => void handleInstallAppUpdate()}>
											Install v{updateStatus.info.version}
										</button>
									) : null}
								</div>
							</div>

							<div className="cb-card">
								<strong style={{fontSize: '14.5px'}}>Download engine (yt-dlp {ytDlpVersion})</strong>
								<div style={{fontSize: '13px', color: 'var(--fg-2)'}}>Updates the pure-Python yt-dlp extractor overlay directly from PyPI without reinstalling the APK.</div>
								<button type="button" className="cb-btn-tonal cb-btn-sm" style={{alignSelf: 'flex-start'}} disabled={updatingEngine} onClick={() => void handleUpdateYtDlp()}>
									<RefreshCw size={15} aria-hidden />
									<span>{updatingEngine ? 'Updating yt-dlp…' : 'Update yt-dlp now'}</span>
								</button>
							</div>

							<div className="cb-card">
								<strong style={{fontSize: '14.5px'}}>Diagnostics log</strong>
								<div style={{fontSize: '13px', color: 'var(--fg-2)'}}>Saves device specs and recent Creelbox logs to Downloads/Creelbox.</div>
								<button type="button" className="cb-btn-tonal cb-btn-sm" style={{alignSelf: 'flex-start'}} disabled={savingDiag} onClick={() => void handleSaveDiagnostics()}>
									<span>{savingDiag ? 'Saving…' : 'Save diagnostics'}</span>
								</button>
							</div>
						</>
					) : null}
				</div>
			</div>
		</div>
	)
})
