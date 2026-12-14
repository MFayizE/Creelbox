<div align="center">
  <img src="../../build/banners/nb-406619e54b.jpg" alt="Lim inn en lenke, eller bare surf. URL-skjermen og den innebygde nettleseren i Creelbox, med en nedlasting som pågår." width="1200" />

# Creelbox

Gratis nedlaster med åpen kildekode for YouTube og over 2000 nettsteder, med innebygd nettleser. For Windows, macOS og Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Installer Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Utgivelse](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Bygg](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Lisens](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Språk](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Les på:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · **Norsk bokmål** · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nb/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nb/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Innhold

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Installasjon og første oppstart](#install)
- [Personvern](#privacy)
- [Vanlige spørsmål](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Bygget med](#under-the-hood)
- [Contributing](#contributing)
- [Bruksvilkår](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/nb/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/nb/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/nb/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nb/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nb/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nb/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/nb/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/nb/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/nb/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Installasjon og første oppstart

**Systemkrav:** Windows 10/11 · macOS 13+ (Intel eller Apple Silicon) · Linux (AppImage, Flatpak eller tar.gz).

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

Byggene er bare for x86_64. Mangler du `curl`? Bytt `curl -fsSL` med `wget -qO-`.

| Plattform | Direkte nedlasting |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Alle utgivelsesfiler →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Første oppstart på Windows</strong></summary>

Ved første oppstart kan du se **«Windows har beskyttet PC-en»** eller **«Ukjent utgiver».** Dette gjelder både `Creelbox-win-x64-Setup.exe` og `Creelbox-win-x64-Portable.exe`. Creelbox er gratis og har åpen kildekode, og Windows-byggene er ikke kodesignert med et betalt sertifikat, og derfor flagger SmartScreen dem. Det betyr **ikke** automatisk at Creelbox er utrygt. Slik fortsetter du:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="SmartScreen-dialogen «Windows har beskyttet PC-en» med lenken «Mer informasjon» uthevet" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="SmartScreen-dialogen etter at Mer informasjon er utvidet, med knappen «Kjør likevel»" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>Første oppstart på macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Første oppstart på Linux</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Personvern

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>Vanlige spørsmål

<details><summary><strong>Er det virkelig gratis?</strong></summary><br/>Ja — lisensiert under GPLv3, uten betalt nivå og uten funksjonsbegrensninger.</details>
<details><summary><strong>Hvilke videokvaliteter kan jeg laste ned?</strong></summary><br/>Alt YouTube leverer: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, pluss bare lyd. Strømmer med 60 fps og HDR bevares som de er, og trinn-for-trinn-nedlastingen lar deg velge AV1, VP9 eller H.264 i hver oppløsning.</details>
<details><summary><strong>Kan jeg hente ut bare lyden som MP3?</strong></summary><br/>Ja. Velg *bare lyd* i formatmenyen og velg MP3, M4A/AAC, Opus eller WAV.</details>
<details><summary><strong>Hvordan laster jeg ned videoer som krever en YouTube-konto?</strong></summary><br/>Logg på én gang i fanen Utforsk. Creelbox kan da laste ned videoer kontoen din kan se: de private videoene dine, videoer med aldersgrense hvis kontoen er aldersverifisert, og listene dine Se senere og Likte videoer. Den bruker påloggingen bare når en nedlasting feiler på en måte en konto kan rette opp; alt annet lastes ned som før. Dette er valget **Utforsk-pålogging**, oppført først og merket Anbefalt i innstillingene for informasjonskapsler, og Creelbox velger det for deg første gang du åpner Utforsk. Wikien til yt-dlp påpeker at [automatisering med pålogging kan føre til at en Google-konto flagges](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), så en sekundær konto er det tryggere valget.</details>
<details><summary><strong>Vil det fortsette å fungere når YouTube endrer noe?</strong></summary><br/>yt-dlp oppdateres automatisk ved oppstart, og Creelbox leverer rettelser raskt når YouTube endrer noe. Når en nedlasting krever pålogging, bruker Creelbox Utforsk-påloggingen din hvis du har logget på der, og informasjonskapsler fra en fil eller nettleseren din er tilgjengelige i innstillingene for informasjonskapsler.</details>
<details><summary><strong>Hvilke språk er Creelbox tilgjengelig på?</strong></summary><br/>50 språk, rett ut av boksen: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox oppdager språket i operativsystemet ditt automatisk ved første oppstart, og du kan bytte når som helst fra språkvelgeren i verktøylinjen. JSON-filene for språk under kjøring ligger i src/shared/i18n/locales/, og PO-katalogene for oversettere ligger i i18n/locales/ — åpne en PR på GitHub for å bidra.</details>
<details><summary><strong>Må jeg installere noe annet?</strong></summary><br/>Nei. yt-dlp, ffmpeg og ffprobe lastes ned automatisk ved første oppstart og bufres på maskinen din. Etter det trengs ikke noe ekstra oppsett.</details>
<details><summary><strong>Kan jeg laste ned spillelister eller hele kanaler?</strong></summary><br/>Ja — begge deler. Lim inn en spilleliste-URL eller en kanal-URL (f.eks. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); velg hvor mange oppføringer som skal skannes, og legg deretter hele listen i køen eller velg bestemte videoer. Filtre for datoområde kommer snart.</details>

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

## <a id="under-the-hood"></a>Bygget med

<details>
<summary><strong>Teknologi</strong></summary>

- **Electron** — plattformuavhengig skrivebordsskall
- **React 19** + **TypeScript** — brukergrensesnitt
- **Tailwind CSS v4** — stiling
- **Zustand** — tilstandshåndtering
- **yt-dlp** + **ffmpeg** — nedlastings- og muxing-motor (begge hentes under kjøring: yt-dlp holdes oppdatert, ffmpeg/ffprobe installeres én gang og beholdes på tvers av oppdateringer)
- **Vite** + **electron-vite** — byggeverktøy
- **Vitest** + **Playwright** — enhetstester og ende-til-ende-tester

</details>

<details>
<summary><strong>Bygg fra kildekode</strong></summary>

### Forutsetninger – alle plattformer

| Verktøy | Versjon | Installasjon |
| ------- | ------- | ------- |
| Git     | alle    | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` eller `.node-version` |
| Bun     | 1.4.2  | `mise install` eller `package.json` `packageManager` |

Anbefalt: installer `mise`, og kjør deretter `mise install` i det utsjekkede prosjektet. Uten mise må du aktivere Node.js fra `.node-version` og Bun fra `package.json` manuelt før `bun run bootstrap`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Visual Studio Build Tools og Python kan være nødvendig for native ombygginger.

### macOS

```bash
brew install mise
xcode-select --install
```

Etter kloning kjører du `mise trust && mise install` fra det utsjekkede prosjektet. Hvis skallet ditt allerede bruker `fnm`, `nvm` eller en Bun fra Homebrew, aktiverer du mise i `~/.zshrc` slik at Creelbox får Node.js 24.21.0 og Bun 1.4.2:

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

### Klon og kjør

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recommended; skip if you manually activated the pinned tools
bun run bootstrap
bun run doctor
bun run dev            # Electron app against the Vite renderer
```

### Bygg en distribuerbar pakke

```bash
bun run build        # typecheck + compile
bun run dist         # package for current OS
bun run dist:win     # package Windows targets when run on a supported host
```

> `bun run bootstrap` installerer avhengigheter, bygger Electron-appens avhengigheter på nytt, verifiserer Electron, klargjør innebygd ffmpeg/ffprobe for utvikling og installerer Playwright Chromium. Utgivelsesbygg håndterer yt-dlp, ffmpeg og ffprobe under kjøring i appdatamappen din; ingen av dem følger med i installasjonsprogrammet.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Bruksvilkår

Creelbox er et verktøy kun for personlig, privat bruk. Du er alene ansvarlig for at nedlastingene dine overholder YouTubes [bruksvilkår](https://www.youtube.com/t/terms) og opphavsrettslovene i din jurisdiksjon. Ikke bruk Creelbox til å laste ned, gjengi eller distribuere innhold du ikke har rett til å bruke. Utviklerne er ikke ansvarlige for misbruk.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Laget med omtanke av <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Sist oppdatert: 2026-12-14.</sub>

</div>
