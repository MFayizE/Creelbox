import {render, type RenderResult} from '@testing-library/react'
import {AppShell} from '@renderer/components/layout/AppShell.js'
import {DownloadProfilesHome} from '@renderer/components/wizard/DownloadProfilesHome.js'

// The home screen as the app actually composes it: inside the shell that owns
// the navigation rail and the status strip. Rendering the home on its own would
// leave the rail out, and the rail is what these tests click.
export function renderHome(): RenderResult {
	return render(
		<AppShell>
			<DownloadProfilesHome />
		</AppShell>
	)
}
