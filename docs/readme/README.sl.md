<div align="center">
  <img src="../../build/banners/sl-aee3cf5da8.jpg" alt="Prilepite povezavo ali preprosto brskajte. Zaslon za URL in vgrajeni brskalnik programa Creelbox s prenosom v teku." width="1200" />

# Creelbox

Brezplačen odprtokodni program za prenos z YouTuba in več kot 2000 spletnih mest, z vgrajenim brskalnikom. Za Windows, macOS in Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Namestite Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Izdaja](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Gradnja](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Licenca](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Jeziki](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Beri v jeziku:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · **Slovenščina** · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sl/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sl/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Kazalo

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Namestitev in prvi zagon](#install)
- [Zasebnost](#privacy)
- [Pogosta vprašanja](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Izdelano z](#under-the-hood)
- [Contributing](#contributing)
- [Pogoji uporabe](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/sl/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/sl/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/sl/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sl/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sl/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sl/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sl/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/sl/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/sl/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Namestitev in prvi zagon

**Zahteve:** Windows 10/11 · macOS 13+ (Intel ali Apple Silicon) · Linux (AppImage, Flatpak ali tar.gz).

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

Gradnje so samo za x86_64. Nimate `curl`? Zamenjajte `curl -fsSL` z `wget -qO-`.

| Platforma | Neposredni prenos |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Vse datoteke izdaje →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Prvi zagon v sistemu Windows</strong></summary>

Ob prvem zagonu boste morda videli **„Windows je zaščitil vaš računalnik“** ali **„Neznani založnik“.** To velja za `Creelbox-win-x64-Setup.exe` in `Creelbox-win-x64-Portable.exe`. Creelbox je brezplačen in odprtokoden, gradnje za Windows pa niso podpisane s plačljivim potrdilom, zato jih SmartScreen označi. To **ne** pomeni samodejno, da Creelbox ni varen. Za nadaljevanje:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="Pogovorno okno SmartScreen „Windows je zaščitil vaš računalnik“ z označeno povezavo „Več informacij“" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="Pogovorno okno SmartScreen po razširitvi Več informacij, ki prikazuje gumb „Vseeno zaženi“" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>Prvi zagon v macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Prvi zagon v Linuxu</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Zasebnost

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>Pogosta vprašanja

<details><summary><strong>Je res brezplačen?</strong></summary><br/>Da — licenca GPLv3, brez plačljive različice, brez zaklepanja funkcij.</details>
<details><summary><strong>Kakšne kakovosti videoposnetkov lahko prenesem?</strong></summary><br/>Vse, kar ponuja YouTube: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, poleg tega samo zvok. Toki 60 sličic/s in HDR so ohranjeni nespremenjeni, postopni prenos pa omogoča izbiro AV1, VP9 ali H.264 pri vsaki ločljivosti.</details>
<details><summary><strong>Ali lahko izvlečem samo zvok kot MP3?</strong></summary><br/>Da. V meniju formatov izberite *samo zvok* in izberite MP3, M4A/AAC, Opus ali WAV.</details>
<details><summary><strong>Kako prenesem videoposnetke, ki zahtevajo račun YouTube?</strong></summary><br/>Enkrat se prijavite na zavihku Razišči. Creelbox nato lahko prenese videoposnetke, ki jih lahko gleda vaš račun: vaše zasebne videoposnetke, starostno omejene videoposnetke, če je račun starostno preverjen, ter vaša seznama Ogled pozneje in Všečkano. Prijavo uporabi samo, kadar prenos spodleti na način, ki ga lahko odpravi račun; vse ostalo se prenaša kot prej. To je izbira **Prijava v Razišči**, navedena prva in označena kot Priporočeno v nastavitvah piškotkov, Creelbox pa jo izbere namesto vas, ko prvič odprete Razišči. Wiki za yt-dlp navaja, da [avtomatizacija s prijavo lahko označi račun Google](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), zato je sekundarni račun varnejša izbira.</details>
<details><summary><strong>Ali bo še vedno deloval, ko YouTube kaj spremeni?</strong></summary><br/>yt-dlp se ob zagonu samodejno posodobi, Creelbox pa ob spremembah na YouTubu hitro izda popravke. Kadar prenos zahteva prijavo, Creelbox uporabi vašo prijavo v Razišči, če ste se tam prijavili, v nastavitvah piškotkov pa so na voljo tudi piškotki iz datoteke ali brskalnika.</details>
<details><summary><strong>V katerih jezikih je na voljo Creelbox?</strong></summary><br/>50 jezikov, takoj po namestitvi: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox ob prvem zagonu samodejno zazna jezik vašega operacijskega sistema, preklopite pa lahko kadar koli z izbirnika jezika v orodni vrstici. JSON jezikov za izvajanje je v src/shared/i18n/locales/, katalogi PO za prevajalce pa v i18n/locales/ — odprite PR na GitHubu in prispevajte.</details>
<details><summary><strong>Ali moram namestiti še kaj drugega?</strong></summary><br/>Ne. yt-dlp, ffmpeg in ffprobe se samodejno prenesejo ob prvem zagonu in shranijo v predpomnilnik na vašem računalniku. Po tem dodatna nastavitev ni potrebna.</details>
<details><summary><strong>Ali lahko prenesem sezname predvajanja ali cele kanale?</strong></summary><br/>Da — oboje. Prilepite URL seznama predvajanja ali URL kanala (npr. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); izberite, koliko vnosov naj se pregleda, nato dodajte v vrsto celoten seznam ali izberite določene videoposnetke. Filtri po časovnem obdobju prihajajo kmalu.</details>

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

## <a id="under-the-hood"></a>Izdelano z

<details>
<summary><strong>Tehnologije</strong></summary>

- **Electron** — medplatformsko namizno ogrodje
- **React 19** + **TypeScript** — uporabniški vmesnik
- **Tailwind CSS v4** — slogi
- **Zustand** — upravljanje stanja
- **yt-dlp** + **ffmpeg** — mehanizem za prenos in multipleksiranje (oba se pridobita med delovanjem: yt-dlp se redno posodablja, ffmpeg/ffprobe pa se namestita enkrat in ostaneta ohranjena med posodobitvami)
- **Vite** + **electron-vite** — orodja za gradnjo
- **Vitest** + **Playwright** — enotni in celoviti testi

</details>

<details>
<summary><strong>Gradnja iz izvorne kode</strong></summary>

### Predpogoji — vse platforme

| Orodje  | Različica | Namestitev |
| ------- | --------- | ---------- |
| Git     | katera koli | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` ali `.node-version` |
| Bun     | 1.4.2  | `mise install` ali `packageManager` v `package.json` |

Priporočeno: namestite `mise` in zaženite `mise install` v kopiji repozitorija. Brez programa mise pred `bun run bootstrap` ročno aktivirajte Node.js iz `.node-version` in Bun iz `package.json`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Za izvirne ponovne gradnje bosta morda potrebna Visual Studio Build Tools in Python.

### macOS

```bash
brew install mise
xcode-select --install
```

Po kloniranju v kopiji repozitorija zaženite `mise trust && mise install`. Če vaša lupina že uporablja `fnm`, `nvm` ali Bun iz Homebrew, v `~/.zshrc` aktivirajte mise, da Creelbox dobi Node.js 24.21.0 in Bun 1.4.2:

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

### Kloniranje in zagon

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recommended; skip if you manually activated the pinned tools
bun run bootstrap
bun run doctor
bun run dev            # Electron app against the Vite renderer
```

### Gradnja distribucijskega paketa

```bash
bun run build        # typecheck + compile
bun run dist         # package for current OS
bun run dist:win     # package Windows targets when run on a supported host
```

> `bun run bootstrap` namesti odvisnosti, znova zgradi odvisnosti aplikacije Electron, preveri Electron, pripravi vdelana ffmpeg/ffprobe za razvoj in namesti Playwright Chromium. Izdajne gradnje yt-dlp, ffmpeg in ffprobe upravljajo med delovanjem v mapi s podatki aplikacije; nobeden od njih ni vsebovan v namestitvenem programu.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Pogoji uporabe

Creelbox je orodje samo za osebno, zasebno uporabo. Izključno vi ste odgovorni, da so vaši prenosi skladni z YouTubovimi [Pogoji uporabe](https://www.youtube.com/t/terms) in zakoni o avtorskih pravicah vaše jurisdikcije. Creelbox ne uporabljajte za prenos, razmnoževanje ali razširjanje vsebine, ki je nimate pravice uporabljati. Razvijalci ne odgovarjajo za nobeno zlorabo.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Narejeno s skrbjo, <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Zadnja posodobitev: 2026-12-14.</sub>

</div>
