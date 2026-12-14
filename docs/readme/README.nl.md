<div align="center">
  <img src="../../build/banners/nl-75f47634a3.jpg" alt="Plak een link of surf gewoon rond. Het URL-scherm en de ingebouwde browser van Creelbox, met een download die bezig is." width="1200" />

# Creelbox

Gratis open-source downloader voor YouTube en meer dan 2000 sites, met ingebouwde browser. Voor Windows, macOS en Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Creelbox installeren**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Release](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Build](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Licentie](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Talen](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Lees in:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · **Nederlands** · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nl/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nl/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Inhoud

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Installatie en eerste start](#install)
- [Privacy](#privacy)
- [Veelgestelde vragen](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Gebouwd met](#under-the-hood)
- [Contributing](#contributing)
- [Gebruiksvoorwaarden](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/nl/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/nl/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/nl/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nl/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nl/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nl/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nl/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/nl/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/nl/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Installatie en eerste start

**Vereisten:** Windows 10/11 · macOS 13+ (Intel of Apple Silicon) · Linux (AppImage, Flatpak of tar.gz).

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

Builds zijn alleen voor x86_64. Geen `curl`? Vervang `curl -fsSL` door `wget -qO-`.

| Platform | Directe download |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Alle releasebestanden →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Eerste start op Windows</strong></summary>

Bij de eerste start zie je mogelijk **„Windows heeft uw pc beveiligd”** of **„Onbekende uitgever”**. Dit geldt voor zowel `Creelbox-win-x64-Setup.exe` als `Creelbox-win-x64-Portable.exe`. Creelbox is gratis en open source en de Windows-builds zijn niet ondertekend met een betaald certificaat, daarom markeert SmartScreen ze. Het betekent **niet** automatisch dat Creelbox onveilig is. Om door te gaan:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="SmartScreen-dialoog „Windows heeft uw pc beveiligd” met de link „Meer info” gemarkeerd" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="SmartScreen-dialoog na het uitklappen van Meer info, met de knop „Toch uitvoeren”" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>Eerste start op macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Eerste start op Linux</strong></summary>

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

## <a id="questions"></a>Veelgestelde vragen

<details><summary><strong>Is het echt gratis?</strong></summary><br/>Ja — GPLv3-licentie, geen premiumabonnement, geen beperking van functies.</details>
<details><summary><strong>Welke videokwaliteiten kan ik downloaden?</strong></summary><br/>Alles wat YouTube aanbiedt: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, plus alleen audio. 60 fps- en HDR-streams blijven ongewijzigd behouden, en met de stapsgewijze download kies je AV1, VP9 of H.264 bij elke resolutie.</details>
<details><summary><strong>Kan ik alleen de audio als MP3 extraheren?</strong></summary><br/>Ja. Kies *alleen audio* in het formaatmenu en kies MP3, M4A/AAC, Opus of WAV.</details>
<details><summary><strong>Hoe download ik video’s waarvoor een YouTube-account nodig is?</strong></summary><br/>Meld je één keer aan op het tabblad Verkennen. Creelbox kan dan video’s downloaden die je account kan bekijken: je privévideo’s, video’s met leeftijdsbeperking als het account leeftijdsgeverifieerd is, en je lijsten Later bekijken en Leuk gevonden. Het gebruikt de aanmelding alleen wanneer een download mislukt op een manier die een account kan oplossen; al het andere downloadt zoals voorheen. Dit is de keuze **Aanmelding in Verkennen**, die in de cookie-instellingen als eerste staat en als Aanbevolen is gemarkeerd, en Creelbox kiest die voor je wanneer je Verkennen voor het eerst opent. De wiki van yt-dlp merkt op dat [geautomatiseerd aanmelden een Google-account kan markeren](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), dus een tweede account is de veiligere keuze.</details>
<details><summary><strong>Blijft het werken als YouTube iets verandert?</strong></summary><br/>yt-dlp wordt bij het opstarten automatisch bijgewerkt en Creelbox brengt snel oplossingen uit als YouTube iets verandert. Wanneer een download een aanmelding nodig heeft, gebruikt Creelbox je aanmelding in Verkennen als je daar bent aangemeld, en cookies uit een bestand of je browser zijn beschikbaar in de cookie-instellingen.</details>
<details><summary><strong>In welke talen is Creelbox beschikbaar?</strong></summary><br/>50 talen, kant-en-klaar: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox detecteert bij de eerste start automatisch de taal van je besturingssysteem en je kunt op elk moment wisselen via de taalkiezer in de werkbalk. De JSON-bestanden voor de runtime-taal staan in src/shared/i18n/locales/ en de PO-catalogi voor vertalers staan in i18n/locales/ — open een PR op GitHub om bij te dragen.</details>
<details><summary><strong>Moet ik nog iets anders installeren?</strong></summary><br/>Nee. yt-dlp, ffmpeg en ffprobe worden bij de eerste start automatisch gedownload en op je computer in de cache bewaard. Daarna is geen extra installatie nodig.</details>
<details><summary><strong>Kan ik afspeellijsten of hele kanalen downloaden?</strong></summary><br/>Ja — allebei. Plak een URL van een afspeellijst of kanaal (bijv. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); kies hoeveel items er gescand worden en zet daarna de hele lijst in de wachtrij of kies specifieke video’s. Filters op datumbereik komen binnenkort.</details>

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

## <a id="under-the-hood"></a>Gebouwd met

<details>
<summary><strong>Stack</strong></summary>

- **Electron** — platformonafhankelijke desktopschil
- **React 19** + **TypeScript** — gebruikersinterface
- **Tailwind CSS v4** — opmaak
- **Zustand** — statusbeheer
- **yt-dlp** + **ffmpeg** — download- en muxengine (beide tijdens runtime opgehaald: yt-dlp wordt actueel gehouden, ffmpeg/ffprobe worden eenmalig geïnstalleerd en blijven behouden bij updates)
- **Vite** + **electron-vite** — buildtools
- **Vitest** + **Playwright** — unit- en end-to-endtests

</details>

<details>
<summary><strong>Zelf bouwen uit de broncode</strong></summary>

### Vereisten — alle platforms

| Tool    | Versie | Installatie |
| ------- | ------- | ------- |
| Git     | elke     | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` of `.node-version` |
| Bun     | 1.4.2  | `mise install` of `package.json` `packageManager` |

Aanbevolen: installeer `mise` en voer daarna `mise install` uit in de checkout. Zonder mise activeer je Node.js uit `.node-version` en Bun uit `package.json` handmatig vóór `bun run bootstrap`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Voor native herbouwen zijn mogelijk Visual Studio Build Tools en Python nodig.

### macOS

```bash
brew install mise
xcode-select --install
```

Voer na het klonen `mise trust && mise install` uit in de checkout. Als je shell al `fnm`, `nvm` of een Bun van Homebrew gebruikt, activeer mise dan in `~/.zshrc` zodat Creelbox Node.js 24.21.0 en Bun 1.4.2 krijgt:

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

### Klonen en uitvoeren

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recommended; skip if you manually activated the pinned tools
bun run bootstrap
bun run doctor
bun run dev            # Electron app against the Vite renderer
```

### Een distribueerbare versie bouwen

```bash
bun run build        # typecheck + compile
bun run dist         # package for current OS
bun run dist:win     # package Windows targets when run on a supported host
```

> `bun run bootstrap` installeert afhankelijkheden, herbouwt de afhankelijkheden van de Electron-app, controleert Electron, bereidt ingebouwde ffmpeg/ffprobe voor op ontwikkeling en installeert Playwright Chromium. Releasebuilds beheren yt-dlp, ffmpeg en ffprobe tijdens runtime in de appgegevensmap; geen van die drie zit in het installatieprogramma.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Gebruiksvoorwaarden

Creelbox is een hulpmiddel voor uitsluitend persoonlijk, privégebruik. Je bent zelf volledig verantwoordelijk voor ervoor te zorgen dat je downloads voldoen aan de [Servicevoorwaarden](https://www.youtube.com/t/terms) van YouTube en de auteursrechtwetten van jouw rechtsgebied. Gebruik Creelbox niet om content te downloaden, te reproduceren of te verspreiden waarvoor je geen gebruiksrecht hebt. De ontwikkelaars zijn niet aansprakelijk voor misbruik.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Met zorg gemaakt door <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Laatst bijgewerkt: 2026-12-14.</sub>

</div>
