<div align="center">
  <img src="../../build/banners/om-14f2853594.jpg" alt="Geessituu maxxansi, yookaan salphaatti daawwadhu. Iskiriinii URL fi ilaalaa keessaa Creelbox, buufanni adeemaa jiru waliin." width="1200" />

# Creelbox

Buufataa bilisaa fi madda banaa kan YouTube fi marsariitiiwwan 2000 ol, biraawzara keessaa qabu. Windows, macOS fi Linux irratti hojjeta.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Creelbox fe'i**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Baasii](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Ijaarsaa](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Hayyama](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Afaanonni](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Afaan:** **Afaan Oromoo** · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/om/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/om/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Qabiyyee

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Fe'iitii yeroo jalqabaa banuu](#install)
- [Icciitii](#privacy)
- [Gaaffilee Deddeebii](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Waan itti Ijaare](#under-the-hood)
- [Contributing](#contributing)
- [Hayyama fayyadamuu](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/om/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/om/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/om/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/om/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/om/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/om/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/om/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/om/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/om/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Fe'iitii yeroo jalqabaa banuu

**Ulaagaalee:** Windows 10/11 · macOS 13+ (Intel ykn Apple Silicon) · Linux (AppImage, Flatpak ykn tar.gz).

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

Gosti x86_64 qofa. `curl` hin qabduu? `curl -fsSL` bakka `wget -qO-` fayyadami.

| Platform | Format |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Baasii haaraa fudhachuu →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Windows yeroo jalqabaa eegaluu</strong></summary>

Jalqaba banuu irratti **"Windows protected your PC"** ykn **"Unknown publisher"** arguu dandeessa. Kun `Creelbox-win-x64-Setup.exe` fi `Creelbox-win-x64-Portable.exe` lameeniifuu hojjeta. Creelbox bilisaa fi madda banaa dha, ijaarsonni Windows mallattoo kafaltii hin qabne waliin hin mallatteffamne, kanaafuu SmartScreen mallattoo isaanirratti kaa'a. Kun Creelbox nageenya hin qabu **jechuuf** of-hordofaan miti. Itti fufuuf:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="SmartScreen "Windows protected your PC" dialog with the "More info" link highlighted" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="SmartScreen dialog after expanding More info, showing the "Run anyway" button" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>macOS yeroo jalqabaa eegaluu</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Linux yeroo jalqabaa eegaluu</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Icciitii

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>Gaaffilee Deddeebii

<details><summary><strong>Dhuguma bilisaa dha?</strong></summary><br/>Eeyyee — hayyama GPLv3, sadarkaa kafaltii hin jiru, amaloota dhorkamuun hin jiru.</details>
<details><summary><strong>Qulqullina viidiyoo maal buusuu danda'a?</strong></summary><br/>YouTube tajaajiluu danda'u: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, sagalee qofas. 60 fps fi HDR streams akka jiranitti eegamu, buufanni tarkaanfii tarkaanfiinis ifa bal'ina tokkoon tokkoon irratti AV1, VP9 ykn H.264 akka filattu si dandeessisa.</details>
<details><summary><strong>Sagalee qofaa MP3 akka ta'uun baasuu danda'aa?</strong></summary><br/>Eeyyee. Menu format keessaa *audio qofa* filadhu, booda MP3, M4A/AAC, Opus yookaan WAV filadhu.</details>
<details><summary><strong>Viidiyoowwan akkaawuntii YouTube barbaadan akkamitti buufadha?</strong></summary><br/>Tabii Daawwannaa keessatti altokko seeni. Yeroo sana Creelboxn viidiyoowwan akkaawuntiin kee ilaaluu danda'u buufachuu danda'a: viidiyoowwan dhuunfaa kee, viidiyoowwan umuriin daangeffaman yoo akkaawuntiin umuriin isaa mirkanaa'e, akkasumas tarreewwan Booda Ilaali fi Jaallatamte kee. Seensa sana yeroo buufannaan karaa akkaawuntiin sirreessuu danda'uun hin milkoofnetti qofa fayyadama; kan hafe hundi akka duraan buufama. Kun filannoo **Seensa Daawwannaa** dha, qindoomina kuukkii keessatti jalqabaatti tarreeffamee Kan Gorfamu jedhamee mallatteeffame, Creelboxn immoo yeroo jalqabaaf Daawwannaa banattu siif filata. Wiki yt-dlp [automatic akkaawuntii seenaan irratti hundaa'e akkaawuntii Google mallatteessisuu danda'a](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies) jedha; kanaaf akkaawuntiin lammaffaan filannoo nageenya caalu dha.</details>
<details><summary><strong>YouTube waan tokko jijjiirte itti fufaa hojeta?</strong></summary><br/>yt-dlp yeroo eegaluu irratti ofumaan haaromfama, fi Creelbox yeroo YouTube waan tokko jijjiirtu ariitiidhaan sirreessa erga. Buufannaan seensa yoo barbaade, Creelbox yoo Daawwannaa keessatti seentee jirta seensa Daawwannaa kee fayyadama, kuukkiin faayila ykn biraawzara irraa immoo qindoomina kuukkii keessatti ni argama.</details>
<details><summary><strong>Creelbox afaan meeqa keessatti argamu?</strong></summary><br/>Afaanota 50 battalumatti ni argatta: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox yeroo jalqaba banamu afaan sirna hojii kee ofumaan adda baasa, akkasumas filataa afaanii toolbar keessa jiru irraa yeroo kamiyyuu jijjiiruu dandeessa. Runtime locale JSON src/shared/i18n/locales/ keessa jira, katalogiin PO hiiktotaaf ammoo i18n/locales/ keessa jira — gumaachuuf GitHub irratti PR bani.</details>
<details><summary><strong>Waan biraa fayyadu barbaachisaa?</strong></summary><br/>Lakki. yt-dlp, ffmpeg fi ffprobe jalqaba banuu irratti ofumaan buufamanii meeshaa kee irratti kuufamu. Sana booda qindaaʼinni dabalataa hin barbaachisu.</details>
<details><summary><strong>Playlist ykn chaanaalii guutuu buusuu danda'aa?</strong></summary><br/>Eeyyee — lamaan isaaniiyyuu. URL playlist ykn channel maxxansi (fkn. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); galfata meeqa akka sakatta’u filadhu, ergasii tarree guutuu queue godhi ykn viidiyoo addaa filadhu. Filtraroonni guyyaa gara fuulduraatti dhufu.</details>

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

## <a id="under-the-hood"></a>Waan itti Ijaare

<details>
<summary><strong>Stack</strong></summary>

- **Electron** — shell desktop wantoota hundaaf kan hojetu
- **React 19** + **TypeScript** — UI
- **Tailwind CSS v4** — kallattii
- **Zustand** — bulchiinsa haala
- **yt-dlp** + **ffmpeg** — injinii buusuu fi walitti makuu (lamaan isaanii runtime irratti fudhatamu: yt-dlp haaraa ta'ee tursiifama, ffmpeg/ffprobe altokko qofa fe'amee fooyya'iinsa booda illee turu)
- **Vite** + **electron-vite** — meeshaalee ijaarsaa
- **Vitest** + **Playwright** — qormaata unit fi end-to-end

</details>

<details>
<summary><strong>Madda irraa ijaari</strong></summary>

### Wantoota barbaachisaa — platformoota hundaaf

| Meeshaa | Verzhiyoonii | Fayyadu |
| ------- | ------- | ------- |
| Git     | kamiyyuu | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` yookaan `.node-version` |
| Bun     | 1.4.2  | `mise install` yookaan `package.json` `packageManager` |

Kan gorfamu: `mise` fe'i, sana booda checkout keessatti `mise install` hojjedhu. Mise malee, `bun run bootstrap` dura Node.js `.node-version` irraa fi Bun `package.json` irraa harkaan hojiirra oolchi.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Native rebuilds'f Visual Studio Build Tools fi Python barbaachuu danda'u.

### macOS

```bash
brew install mise
xcode-select --install
```

Erga clone gootee booda checkout keessatti `mise trust && mise install` hojjedhu. Yoo shell kee duraan `fnm`, `nvm`, ykn Homebrew Bun fayyadama ta'e, Creelbox Node.js 24.21.0 fi Bun 1.4.2 akka fayyadamuuf `~/.zshrc` keessatti mise kakaasi:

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

# Build fi Electron runtime deps
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# E2E tests only (Electron needs a display)
sudo apt install -y xvfb
```

### Clone fi itti fayyadami

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # kan gorfamu; pinned tools harkaan hojiirra oolchan yoo ta'e dhiisi
bun run bootstrap
bun run doctor
bun run dev            # Electron app Vite renderer waliin
```

### Faayila rabsuu ijaari

```bash
bun run build        # typecheck + compile
bun run dist         # OS ammaa kanaaf qindeessi
bun run dist:win     # supported host irratti Windows targets package godhi
```

> `bun run bootstrap` dependencies fe'a, Electron app dependencies rebuild godha, Electron mirkaneessa, development'f embedded ffmpeg/ffprobe qopheessa, Playwright Chromium fe'a. Release builds yt-dlp, ffmpeg fi ffprobe runtime irratti app data folder keessatti manage godhu; tokkoon isaanii iyyuu installer keessa hin jiru.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Hayyama fayyadamuu

Creelbox meeshaa fayyadama dhuunfaa, dhoksaa qofaaf. Buufannoonni kee Dambii Tajaajilaaf YouTube [Terms of Service](https://www.youtube.com/t/terms) fi seeraa mirga-qopheessaa naannoo keetii wajjin walsimuu mirkaneessuu qofaaf itti gaafatamaa taata. Creelbox fayyadamuudhaan mirgaa hin qabne qabiyyee buusuu, haaromsu, ykn raabsuu hin godhin. Guddiftoonni misooma dogoggoraa kamiifis itti gaafatamu hin qaban.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Qalbii fi qormaata <a href="https://github.com/MFayizE">@MFayizE</a> tiin hojjetame

<sub>Yeroo dhumaa haaromfame: 2026-12-14.</sub>

</div>
