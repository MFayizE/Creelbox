// The shelf Explore opens on. Every entry is a plain https address the browser
// already accepts, so the dial names places rather than granting access to
// them: anything typed in the bar reaches the same sites.
export interface ExploreSpeedDialEntry {
	id: string
	name: string
	badge: string
	// The site's own brand colour, carried as data rather than as a class: it
	// identifies someone else, so it belongs to them and not to our palette.
	tone: string
	// The ink that reads on that colour.
	ink: string
	blurbKey: 'explore.home.dial.archive' | 'explore.home.dial.bandcamp' | 'explore.home.dial.dailymotion' | 'explore.home.dial.reddit' | 'explore.home.dial.soundcloud' | 'explore.home.dial.twitch' | 'explore.home.dial.vimeo' | 'explore.home.dial.youtube'
	url: string
}

export const EXPLORE_SPEED_DIAL: readonly ExploreSpeedDialEntry[] = [
	{id: 'youtube', name: 'YouTube', badge: 'YT', tone: '#FF0033', ink: '#ffffff', blurbKey: 'explore.home.dial.youtube', url: 'https://www.youtube.com/'},
	{id: 'vimeo', name: 'Vimeo', badge: 'VM', tone: '#1AB7EA', ink: '#ffffff', blurbKey: 'explore.home.dial.vimeo', url: 'https://vimeo.com/'},
	{id: 'twitch', name: 'Twitch', badge: 'TW', tone: '#9146FF', ink: '#ffffff', blurbKey: 'explore.home.dial.twitch', url: 'https://www.twitch.tv/'},
	{id: 'soundcloud', name: 'SoundCloud', badge: 'SC', tone: '#FF5500', ink: '#ffffff', blurbKey: 'explore.home.dial.soundcloud', url: 'https://soundcloud.com/'},
	{id: 'bandcamp', name: 'Bandcamp', badge: 'BC', tone: '#1DA0C3', ink: '#ffffff', blurbKey: 'explore.home.dial.bandcamp', url: 'https://bandcamp.com/'},
	{id: 'dailymotion', name: 'Dailymotion', badge: 'DM', tone: '#0066DC', ink: '#ffffff', blurbKey: 'explore.home.dial.dailymotion', url: 'https://www.dailymotion.com/'},
	{id: 'reddit', name: 'Reddit', badge: 'RD', tone: '#FF4500', ink: '#ffffff', blurbKey: 'explore.home.dial.reddit', url: 'https://www.reddit.com/'},
	{id: 'archive', name: 'Internet Archive', badge: 'IA', tone: '#2B2B2B', ink: '#ffffff', blurbKey: 'explore.home.dial.archive', url: 'https://archive.org/'}
]
