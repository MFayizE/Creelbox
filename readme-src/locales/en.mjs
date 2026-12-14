const TECH_CONTENT = `<details>
<summary><strong>Stack</strong></summary>

- **Electron** — cross-platform desktop shell
- **React 19** + **TypeScript** — UI
- **Tailwind CSS v4** — styling
- **Zustand** — state management
- **yt-dlp** + **ffmpeg** — download and mux engine (both fetched at runtime: yt-dlp kept up to date, ffmpeg/ffprobe installed once and kept across updates)
- **Vite** + **electron-vite** — build tooling
- **Vitest** + **Playwright** — unit and end-to-end tests

</details>

<details>
<summary><strong>Build from source</strong></summary>

### Prerequisites — all platforms

| Tool    | Version | Install |
| ------- | ------- | ------- |
| Git     | any     | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | \`mise install\` or \`.node-version\` |
| Bun     | 1.4.2  | \`mise install\` or \`package.json\` \`packageManager\` |

Recommended: install \`mise\`, then run \`mise install\` in the checkout. Without mise, manually activate Node.js from \`.node-version\` and Bun from \`package.json\` before \`bun run bootstrap\`.

### Windows

\`\`\`powershell
powershell -c "irm bun.sh/install.ps1 | iex"
\`\`\`

Visual Studio Build Tools and Python may be needed for native rebuilds.

### macOS

\`\`\`bash
brew install mise
xcode-select --install
\`\`\`

After cloning, run \`mise trust && mise install\` from the checkout. If your shell already uses \`fnm\`, \`nvm\`, or a Homebrew Bun, activate mise in \`~/.zshrc\` so Creelbox gets Node.js 24.21.0 and Bun 1.4.2:

\`\`\`bash
printf '\n# mise\nif command -v mise >/dev/null 2>&1; then\n  eval "$(mise activate zsh)"\nfi\n' >> ~/.zshrc
exec zsh
\`\`\`

### Linux (Ubuntu / Debian)

\`\`\`bash
curl -fsSL https://bun.sh/install | bash

# Build + Electron runtime deps
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# E2E tests only (Electron needs a display)
sudo apt install -y xvfb
\`\`\`

### Clone & run

\`\`\`bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recommended; skip if you manually activated the pinned tools
bun run bootstrap
bun run doctor
bun run dev            # Electron app against the Vite renderer
\`\`\`

### Build a distributable

\`\`\`bash
bun run build        # typecheck + compile
bun run dist         # package for current OS
bun run dist:win     # package Windows targets when run on a supported host
\`\`\`

> \`bun run bootstrap\` installs dependencies, rebuilds Electron app dependencies, verifies Electron, prepares embedded ffmpeg/ffprobe for development, and installs Playwright Chromium. Release builds manage yt-dlp, ffmpeg and ffprobe at runtime in your app data folder; none of them ship inside the installer.

</details>`;

export const en = {
  icon_alt: "Creelbox icon",
  hero_image_alt: "Creelbox: the URL screen with a link ready to download, beside the built-in browser.",
  hero_banner_line1: "Paste a link,",
  hero_banner_line2: "or just browse.",

  title: "A desktop downloader for YouTube and 2000+ other sites, with a browser built in. Free, open source, and yours to keep. Windows, macOS and Linux.",
  tagline: "No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.",

  read_in_label: "Read in:",
  badge_release_alt: "Release",
  badge_build_alt: "Build",
  badge_license_alt: "License",
  badge_i18n_alt: "Languages",
  cta_latest: "\u2193 Install Creelbox",
  cta_source: "Build from source",
  last_updated: "Last updated: {{LAST_UPDATED}}.",
  toc_heading: "Contents",

  start_h2: "Three ways to start a download",
  start_paste_h3: "Paste a link",
  start_paste: "Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead.",
  start_browse_h3: "Browse to it",
  start_browse: "Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead.",
  start_hotkey_h3: "Use the hotkey",
  start_hotkey: "A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading.",

  screens_h2: "The four screens",
  screen_url_h3: "URL",
  screen_url: "Where a link becomes a download. Paste one and Creelbox reads what is actually there \u2014 a single video, a playlist, a channel, a live stream \u2014 and offers the choices that fit it. Several links at once are fine: each gets its own row.",
  screen_explore_h3: "Explore",
  screen_explore: "A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.",
  screen_downloads_h3: "Downloads",
  screen_downloads: "Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.",
  screen_profiles_h3: "Profiles",
  screen_profiles: "A profile is a saved answer to \"how should this be downloaded\" \u2014 format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.",

  can_h2: "What it can fetch",
  can_quality_h3: "Picture and sound",
  can_quality_1: "Up to **8K (4320p)**, through 4K UHD, 1440p, 1080p, 720p and below",
  can_quality_2: "**60 fps and HDR10** kept as they are, never flattened",
  can_quality_3: "**AV1, VP9 and H.264** \u2014 pick the codec, or let a profile prefer one",
  can_quality_4: "**Surround and Dolby** audio tracks where a site offers them",
  can_quality_5: "**Several audio languages** on one video, chosen per download",
  can_quality_6: "**Audio only**, kept as-is or converted to MP3, M4A, Opus, WAV or FLAC",
  can_pick_h3: "Choosing what to take",
  can_pick_1: "**Part of a video** \u2014 drag a range, or pick chapters, with an exact cut when you need the frame",
  can_pick_2: "**Playlists and channels** \u2014 all of it, the first N, or the ones you tick",
  can_pick_3: "**Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else",
  can_pick_4: "**SponsorBlock** segments marked as chapters or cut out",
  can_pick_5: "**Thumbnails, chapters and metadata** written into the file",
  can_where_h3: "Where it goes",
  can_where_1: "A folder per profile, or one for everything",
  can_where_2: "Filenames from a template \u2014 title, uploader, date, resolution, index",
  can_where_3: "Playlists kept as folders, with an `.m3u` beside them",
  can_where_4: "Several downloads at once, with a speed cap if you want one",

  sites_h2: "Sites",
  sites_line: "YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too \u2014 over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.",

  dl_h2: "Install",
  dl_requirements: "**Requirements:** Windows 10/11 \u00b7 macOS 13+ (Intel or Apple Silicon) \u00b7 Linux (AppImage, Flatpak or tar.gz).",
  dl_oneline_note: "The installer script picks the right build for your machine and puts it on your PATH.",
  dl_platform_col: "Platform",
  dl_format_col: "Download",
  dl_grab: "Get the latest release",
  dl_win_first_h3: "Windows: first launch",
  dl_win_smartscreen_intro: "Creelbox is not code-signed yet, so Windows SmartScreen will warn you the first time. Choose **More info**, then **Run anyway**. The checksums published with each release let you verify the file before you run it.",
  dl_macos_first_h3: "macOS: first launch",
  dl_macos_first: "The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click \u2192 Open**, or clear the quarantine flag:",
  dl_linux_first_h3: "Linux: first launch",
  dl_linux_first: "The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.",
  shot_smartscreen_more_alt: "Windows SmartScreen, with More info highlighted",
  shot_smartscreen_run_alt: "Windows SmartScreen, with Run anyway highlighted",

  privacy_h2: "Privacy",
  privacy_1: "**Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.",
  privacy_2: "**Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.",
  privacy_3: "**Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.",
  privacy_4: "**Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.",

  faq_h2: "Questions",
  faq_q1: "Do I need to install yt-dlp or FFmpeg myself?",
  faq_a1: "No. Creelbox fetches both on first run and keeps yt-dlp current on its own. FFmpeg is installed once and kept across updates.",
  faq_q2: "Why a browser inside a downloader?",
  faq_a2: "Because some videos only exist for an account that can see them, and because finding a video is easier than copying its address. Signing in inside Explore means Creelbox can fetch your own private videos, Watch Later and Liked lists without you exporting a cookie file.",
  faq_q3: "Is a second account a good idea?",
  faq_a3: "For YouTube, yes. Heavy downloading from one account can draw attention to it. Creelbox suggests a secondary account on first use for that reason, and the choice is yours.",
  faq_q4: "Will it break when a site changes?",
  faq_a4: "Sometimes, briefly. yt-dlp is what adapts, and Creelbox keeps it up to date automatically, so most breakages fix themselves without an app update.",
  faq_q5: "Can I take just the audio?",
  faq_a5: "Yes \u2014 kept exactly as the site serves it, or converted to MP3, M4A, Opus, WAV or FLAC, with the cover art and tags written in.",
  faq_q6: "What about whole playlists and channels?",
  faq_a6: "Both. Take all of it, the first N items, or tick the ones you want, and give individual items their own profile where it matters.",
  faq_q7: "How many languages does the app speak?",
  faq_a7: "The interface is translated into {{LANG_COUNT}} languages and follows your system by default.",
  faq_q8: "Is this legal?",
  faq_a8: "Downloading something you have the right to have is. Downloading something you do not is not, and no tool changes that. See the terms below.",

  trouble_h2: "When something goes wrong",
  trouble_intro: "Each failed row says what happened in its own words, and the panel beside it holds the log. If you need the app's own log \u2014 for an issue report, say \u2014 run it from a terminal:",
  trouble_logs_note: "Settings also has a **Save diagnostics** button, which writes a single file with the versions and the recent log, ready to attach.",

  tech_h2: "Under the hood",
  tech_content: TECH_CONTENT,

  contrib_h2: "Contributing",
  contrib_line: "Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules \u2014 conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.",

  tos_h2: "Terms of use",
  tos_note: "Creelbox is a tool for personal use. What you download with it, and whether you have the right to, is yours to answer \u2014 including under the terms of the sites you use and the copyright law where you live. Do not use it to copy or redistribute work you have no right to. The authors accept no liability for misuse.",

  license_h2: "Licence",
  license_note: "Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).",
  footer_credit: 'GPLv3 \u00b7 Built by <a href="https://github.com/MFayizE">@MFayizE</a>',
};
