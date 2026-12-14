<div align="center">
  <img src="build/banners/en-b786b69685.jpg" alt="Creelbox: the URL screen with a link ready to download, beside the built-in browser." width="1200" />

# Creelbox

A desktop downloader for YouTube and 2000+ other sites, with a browser built in. Free, open source, and yours to keep. Windows, macOS and Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Install Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Release](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Build](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![License](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Languages](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Read in:** [Afaan Oromoo](docs/readme/README.om.md) · [Bahasa Indonesia](docs/readme/README.id.md) · [Català](docs/readme/README.ca.md) · [Čeština](docs/readme/README.cs.md) · [Dansk](docs/readme/README.da.md) · [Deutsch](docs/readme/README.de.md) · [Eesti](docs/readme/README.et.md) · **English** · [Español](docs/readme/README.es.md) · [Euskara](docs/readme/README.eu.md) · [Français](docs/readme/README.fr.md) · [Galego](docs/readme/README.gl.md) · [Hrvatski](docs/readme/README.hr.md) · [Italiano](docs/readme/README.it.md) · [Kiswahili](docs/readme/README.sw.md) · [Latviešu](docs/readme/README.lv.md) · [Lietuvių](docs/readme/README.lt.md) · [Magyar](docs/readme/README.hu.md) · [Nederlands](docs/readme/README.nl.md) · [Norsk bokmål](docs/readme/README.nb.md) · [O'zbekcha](docs/readme/README.uz.md) · [Polski](docs/readme/README.pl.md) · [Português](docs/readme/README.pt.md) · [Română](docs/readme/README.ro.md) · [Slovenčina](docs/readme/README.sk.md) · [Slovenščina](docs/readme/README.sl.md) · [Suomi](docs/readme/README.fi.md) · [Svenska](docs/readme/README.sv.md) · [Tiếng Việt](docs/readme/README.vi.md) · [Türkçe](docs/readme/README.tr.md) · [አማርኛ](docs/readme/README.am.md) · [עברית](docs/readme/README.he.md) · [العربية](docs/readme/README.ar.md) · [اردو](docs/readme/README.ur.md) · [پښتو](docs/readme/README.ps.md) · [فارسی](docs/readme/README.fa.md) · [বাংলা](docs/readme/README.bn.md) · [हिन्दी](docs/readme/README.hi.md) · [ไทย](docs/readme/README.th.md) · [မြန်မာဘာသာ](docs/readme/README.my.md) · [ខ្មែរ](docs/readme/README.km.md) · [Ελληνικά](docs/readme/README.el.md) · [Български](docs/readme/README.bg.md) · [Русский](docs/readme/README.ru.md) · [Српски](docs/readme/README.sr.md) · [Українська](docs/readme/README.uk.md) · [中文](docs/readme/README.zh.md) · [日本語](docs/readme/README.ja.md) · [한국어](docs/readme/README.ko.md) · [繁體中文](docs/readme/README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Contents

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Install](#install)
- [Privacy](#privacy)
- [Questions](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Under the hood](#under-the-hood)
- [Contributing](#contributing)
- [Terms of use](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="build/screenshots/en/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="build/screenshots/en/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="build/screenshots/en/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
  </tr>
</table>

## <a id="what-it-can-fetch"></a>What it can fetch

### Picture and sound

- Up to **8K (4320p)**, through 4K UHD, 1440p, 1080p, 720p and below
- **60 fps and HDR10** kept as they are, never flattened
- **AV1, VP9 and H.264** — pick the codec, or let a profile prefer one
- **Surround and Dolby** audio tracks where a site offers them
- **Several audio languages** on one video, chosen per download
- **Audio only**, kept as-is or converted to MP3, M4A, Opus, WAV or FLAC

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="build/screenshots/en/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="build/screenshots/en/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Install

**Requirements:** Windows 10/11 · macOS 13+ (Intel or Apple Silicon) · Linux (AppImage, Flatpak or tar.gz).

**Windows** — the installer or the portable build, from [the latest release](https://github.com/MFayizE/Creelbox/releases/latest).

**macOS**

```bash
brew install --cask MFayizE/creelbox/creelbox
```

**Linux**

```bash
# AppImage
curl -fsSL https://raw.githubusercontent.com/MFayizE/Creelbox/main/scripts/install.sh | sh -s -- --appimage

# Flatpak
curl -fsSL https://raw.githubusercontent.com/MFayizE/Creelbox/main/scripts/install.sh | sh -s -- --flatpak
```

The installer script picks the right build for your machine and puts it on your PATH.

| Platform | Download |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Get the latest release**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Windows: first launch</strong></summary>

Creelbox is not code-signed yet, so Windows SmartScreen will warn you the first time. Choose **More info**, then **Run anyway**. The checksums published with each release let you verify the file before you run it.

<div align="center">
  <img src="build/win-smartscreen-more-info.png" width="46%" alt="Windows SmartScreen, with More info highlighted" />
  <img src="build/win-smartscreen-run-anyway.png" width="46%" alt="Windows SmartScreen, with Run anyway highlighted" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>macOS: first launch</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Linux: first launch</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Privacy

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>Questions

<details><summary><strong>Do I need to install yt-dlp or FFmpeg myself?</strong></summary><br/>No. Creelbox fetches both on first run and keeps yt-dlp current on its own. FFmpeg is installed once and kept across updates.</details>
<details><summary><strong>Why a browser inside a downloader?</strong></summary><br/>Because some videos only exist for an account that can see them, and because finding a video is easier than copying its address. Signing in inside Explore means Creelbox can fetch your own private videos, Watch Later and Liked lists without you exporting a cookie file.</details>
<details><summary><strong>Is a second account a good idea?</strong></summary><br/>For YouTube, yes. Heavy downloading from one account can draw attention to it. Creelbox suggests a secondary account on first use for that reason, and the choice is yours.</details>
<details><summary><strong>Will it break when a site changes?</strong></summary><br/>Sometimes, briefly. yt-dlp is what adapts, and Creelbox keeps it up to date automatically, so most breakages fix themselves without an app update.</details>
<details><summary><strong>Can I take just the audio?</strong></summary><br/>Yes — kept exactly as the site serves it, or converted to MP3, M4A, Opus, WAV or FLAC, with the cover art and tags written in.</details>
<details><summary><strong>What about whole playlists and channels?</strong></summary><br/>Both. Take all of it, the first N items, or tick the ones you want, and give individual items their own profile where it matters.</details>
<details><summary><strong>How many languages does the app speak?</strong></summary><br/>The interface is translated into 50 languages and follows your system by default.</details>
<details><summary><strong>Is this legal?</strong></summary><br/>Downloading something you have the right to have is. Downloading something you do not is not, and no tool changes that. See the terms below.</details>

## <a id="when-something-goes-wrong"></a>When something goes wrong

Each failed row says what happened in its own words, and the panel beside it holds the log. If you need the app's own log — for an issue report, say — run it from a terminal:

```powershell
# Windows (portable) — PowerShell, from the folder holding the exe
.\Creelbox-win-x64-Portable.exe --enable-logging --v=1
```

```bash
# macOS
/Applications/Creelbox.app/Contents/MacOS/Creelbox --enable-logging --v=1

# Linux (AppImage)
./Creelbox-linux-x64.AppImage --enable-logging --v=1
```

Settings also has a **Save diagnostics** button, which writes a single file with the versions and the recent log, ready to attach.

## <a id="under-the-hood"></a>Under the hood

<details>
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
| Node.js | 24.21.0 | `mise install` or `.node-version` |
| Bun     | 1.4.2  | `mise install` or `package.json` `packageManager` |

Recommended: install `mise`, then run `mise install` in the checkout. Without mise, manually activate Node.js from `.node-version` and Bun from `package.json` before `bun run bootstrap`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Visual Studio Build Tools and Python may be needed for native rebuilds.

### macOS

```bash
brew install mise
xcode-select --install
```

After cloning, run `mise trust && mise install` from the checkout. If your shell already uses `fnm`, `nvm`, or a Homebrew Bun, activate mise in `~/.zshrc` so Creelbox gets Node.js 24.21.0 and Bun 1.4.2:

```bash
printf '
# mise
if command -v mise >/dev/null 2>&1; then
  eval "$(mise activate zsh)"
fi
' >> ~/.zshrc
exec zsh
```

### Linux (Ubuntu / Debian)

```bash
curl -fsSL https://bun.sh/install | bash

# Build + Electron runtime deps
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# E2E tests only (Electron needs a display)
sudo apt install -y xvfb
```

### Clone & run

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recommended; skip if you manually activated the pinned tools
bun run bootstrap
bun run doctor
bun run dev            # Electron app against the Vite renderer
```

### Build a distributable

```bash
bun run build        # typecheck + compile
bun run dist         # package for current OS
bun run dist:win     # package Windows targets when run on a supported host
```

> `bun run bootstrap` installs dependencies, rebuilds Electron app dependencies, verifies Electron, prepares embedded ffmpeg/ffprobe for development, and installs Playwright Chromium. Release builds manage yt-dlp, ffmpeg and ffprobe at runtime in your app data folder; none of them ship inside the installer.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Terms of use

Creelbox is a tool for personal use. What you download with it, and whether you have the right to, is yours to answer — including under the terms of the sites you use and the copyright law where you live. Do not use it to copy or redistribute work you have no right to. The authors accept no liability for misuse.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Built by <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Last updated: 2026-12-14.</sub>

</div>
