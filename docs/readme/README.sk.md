<div align="center">
  <img src="../../build/banners/sk-35c3f6edf3.jpg" alt="Vložte odkaz alebo len prehliadajte web. Obrazovka URL a vstavaný prehliadač aplikácie Creelbox s prebiehajúcim sťahovaním." width="1200" />

# Creelbox

Bezplatný nástroj s otvoreným zdrojovým kódom na sťahovanie z YouTube a viac než 2000 webov, so vstavaným prehliadačom. Pre Windows, macOS a Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Nainštalujte Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Vydanie](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Zostava](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Licencia](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Jazyky](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Čítajte v jazyku:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · **Slovenčina** · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sk/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sk/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Obsah

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Inštalácia a prvé spustenie](#install)
- [Súkromie](#privacy)
- [Časté otázky](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Vytvorené pomocou](#under-the-hood)
- [Contributing](#contributing)
- [Podmienky používania](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/sk/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/sk/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/sk/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sk/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sk/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sk/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sk/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/sk/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/sk/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Inštalácia a prvé spustenie

**Požiadavky:** Windows 10/11 · macOS 13+ (Intel alebo Apple Silicon) · Linux (AppImage, Flatpak alebo tar.gz).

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

Zostavy sú iba pre x86_64. Nemáte `curl`? Nahraďte `curl -fsSL` príkazom `wget -qO-`.

| Platforma | Priame stiahnutie |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Všetky súbory vydania →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Prvé spustenie vo Windows</strong></summary>

Pri prvom spustení sa môže zobraziť **„Systém Windows ochránil váš počítač“** alebo **„Neznámy vydavateľ“**. Týka sa to súborov `Creelbox-win-x64-Setup.exe` aj `Creelbox-win-x64-Portable.exe`. Creelbox je bezplatný a s otvoreným zdrojovým kódom a zostavy pre Windows nie sú podpísané platným certifikátom na podpisovanie kódu, preto ich SmartScreen označuje. Neznamená to automaticky, že Creelbox nie je bezpečný. Postup:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="Dialóg SmartScreen „Systém Windows ochránil váš počítač“ so zvýrazneným odkazom „Ďalšie informácie“" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="Dialóg SmartScreen po rozbalení Ďalších informácií s tlačidlom „Aj tak spustiť“" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>Prvé spustenie v macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Prvé spustenie v Linuxe</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Súkromie

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>Časté otázky

<details><summary><strong>Je to naozaj zadarmo?</strong></summary><br/>Áno — licencia GPLv3, bez platenej verzie, bez obmedzovania funkcií.</details>
<details><summary><strong>Aké kvality videa môžem sťahovať?</strong></summary><br/>Čokoľvek, čo YouTube poskytuje: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, ako aj iba zvuk. Streamy 60 fps a HDR sa zachovajú bez zmeny a sťahovanie krok za krokom vám umožní vybrať AV1, VP9 alebo H.264 pri každom rozlíšení.</details>
<details><summary><strong>Môžem extrahovať iba zvuk ako MP3?</strong></summary><br/>Áno. V ponuke formátov vyberte *iba zvuk* a zvoľte MP3, M4A/AAC, Opus alebo WAV.</details>
<details><summary><strong>Ako stiahnem videá, ktoré vyžadujú účet YouTube?</strong></summary><br/>Raz sa prihláste na karte Preskúmať. Creelbox potom dokáže stiahnuť videá, ktoré váš účet dokáže prehrať: súkromné videá, videá s vekovým obmedzením, ak je vek účtu overený, a vaše zoznamy Pozrieť neskôr a Páči sa mi. Prihlásenie použije iba vtedy, keď sťahovanie zlyhá spôsobom, ktorý účet dokáže vyriešiť; všetko ostatné sa sťahuje ako predtým. Ide o voľbu **Prihlásenie z Preskúmať**, ktorá je v nastaveniach súborov cookie uvedená prvá a označená ako Odporúčané, a Creelbox ju vyberie za vás pri prvom otvorení Preskúmať. Wiki yt-dlp upozorňuje, že [automatizácia s prihlásením môže účet Google označiť](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), takže bezpečnejšou voľbou je vedľajší účet.</details>
<details><summary><strong>Bude to naďalej fungovať, keď YouTube niečo zmení?</strong></summary><br/>yt-dlp sa pri spustení aktualizuje automaticky a Creelbox rýchlo vydáva opravy, keď YouTube niečo zmení. Keď sťahovanie vyžaduje prihlásenie, Creelbox použije vaše prihlásenie z Preskúmať, ak ste sa tam prihlásili, a súbory cookie zo súboru alebo z vášho prehliadača sú k dispozícii v nastaveniach súborov cookie.</details>
<details><summary><strong>V akých jazykoch je Creelbox dostupný?</strong></summary><br/>50 jazykov hneď po inštalácii: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox pri prvom spustení automaticky rozpozná jazyk vášho operačného systému a môžete ho kedykoľvek prepnúť vo výbere jazyka na paneli nástrojov. Runtime JSON súbory jazykov sú v src/shared/i18n/locales/ a katalógy PO pre prekladateľov v i18n/locales/ — prispejte otvorením PR na GitHube.</details>
<details><summary><strong>Musím nainštalovať ešte niečo?</strong></summary><br/>Nie. yt-dlp, ffmpeg a ffprobe sa pri prvom spustení automaticky stiahnu a uložia do vyrovnávacej pamäte na vašom počítači. Potom už nie je potrebné žiadne ďalšie nastavovanie.</details>
<details><summary><strong>Môžem sťahovať zoznamy skladieb alebo celé kanály?</strong></summary><br/>Áno — oboje. Vložte adresu URL zoznamu skladieb alebo kanála (napr. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); vyberte, koľko položiek sa má prehľadať, a potom zaraďte do radu celý zoznam alebo vyberte konkrétne videá. Filtre podľa rozsahu dátumov budú čoskoro.</details>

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

## <a id="under-the-hood"></a>Vytvorené pomocou

<details>
<summary><strong>Technologický stack</strong></summary>

- **Electron** — multiplatformový desktopový obal
- **React 19** + **TypeScript** — používateľské rozhranie
- **Tailwind CSS v4** — štýlovanie
- **Zustand** — správa stavu
- **yt-dlp** + **ffmpeg** — nástroj na sťahovanie a multiplexovanie (oba sa preberajú za behu: yt-dlp sa udržiava aktuálny, ffmpeg/ffprobe sa nainštalujú raz a zostávajú aj po aktualizáciách)
- **Vite** + **electron-vite** — nástroje na zostavenie
- **Vitest** + **Playwright** — jednotkové a end-to-end testy

</details>

<details>
<summary><strong>Zostavenie zo zdrojového kódu</strong></summary>

### Požiadavky — všetky platformy

| Nástroj | Verzia  | Inštalácia |
| ------- | ------- | ------- |
| Git     | ľubovoľná | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` alebo `.node-version` |
| Bun     | 1.4.2  | `mise install` alebo `package.json` `packageManager` |

Odporúčané: nainštalujte `mise` a v klonovanom repozitári spustite `mise install`. Bez nástroja mise ručne aktivujte Node.js z `.node-version` a Bun z `package.json` pred spustením `bun run bootstrap`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Pre natívne prebudovanie môžu byť potrebné Visual Studio Build Tools a Python.

### macOS

```bash
brew install mise
xcode-select --install
```

Po klonovaní spustite v repozitári `mise trust && mise install`. Ak váš shell už používa `fnm`, `nvm` alebo Bun z Homebrew, aktivujte mise v `~/.zshrc`, aby Creelbox dostal Node.js 24.21.0 a Bun 1.4.2:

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

### Klonovanie a spustenie

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recommended; skip if you manually activated the pinned tools
bun run bootstrap
bun run doctor
bun run dev            # Electron app against the Vite renderer
```

### Zostavenie distribučného balíka

```bash
bun run build        # typecheck + compile
bun run dist         # package for current OS
bun run dist:win     # package Windows targets when run on a supported host
```

> `bun run bootstrap` nainštaluje závislosti, prebuduje závislosti aplikácie Electron, overí Electron, pripraví vstavané ffmpeg/ffprobe na vývoj a nainštaluje Playwright Chromium. Vydané zostavy spravujú yt-dlp, ffmpeg a ffprobe za behu vo vašom priečinku s údajmi aplikácie; žiadny z nich nie je súčasťou inštalátora.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Podmienky používania

Creelbox je nástroj iba na osobné, súkromné použitie. Ste výhradne zodpovední za to, aby vaše sťahovania spĺňali [Podmienky služby](https://www.youtube.com/t/terms) YouTube a autorské zákony vašej jurisdikcie. Nepoužívajte Creelbox na sťahovanie, reprodukciu ani šírenie obsahu, na ktorý nemáte právo. Vývojári nezodpovedajú za žiadne zneužitie.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Vytvorené s láskou od <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Posledná aktualizácia: 2026-12-14.</sub>

</div>
