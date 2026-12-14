<div align="center">
  <img src="../../build/banners/lv-f9b862451c.jpg" alt="Ielīmējiet saiti vai vienkārši pārlūkojiet. Creelbox URL ekrāns un iebūvētais pārlūks ar notiekošu lejupielādi." width="1200" />

# Creelbox

Bezmaksas atvērtā koda lejupielādētājs YouTube un vairāk nekā 2000 vietnēm ar iebūvētu pārlūku. Operētājsistēmām Windows, macOS un Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Instalēt Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Laidiens](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Būvējums](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Licence](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Valodas](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Lasīt valodā:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · **Latviešu** · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lv/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lv/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Saturs

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Instalēšana un pirmā palaišana](#install)
- [Privātums](#privacy)
- [BUJ](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Izveidots ar](#under-the-hood)
- [Contributing](#contributing)
- [Lietošanas noteikumi](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/lv/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/lv/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/lv/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lv/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lv/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lv/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lv/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/lv/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/lv/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Instalēšana un pirmā palaišana

**Prasības:** Windows 10/11 · macOS 13+ (Intel vai Apple Silicon) · Linux (AppImage, Flatpak vai tar.gz).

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

Būvējumi ir tikai x86_64. Nav `curl`? Nomainiet `curl -fsSL` ar `wget -qO-`.

| Platforma | Tiešā lejupielāde |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Visi laidiena resursi →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Windows pirmā palaišana</strong></summary>

Pirmajā palaišanas reizē var parādīties **„Windows aizsargāja jūsu datoru”** (Windows protected your PC) vai **„Nezināms izdevējs”** (Unknown publisher). Tas attiecas gan uz `Creelbox-win-x64-Setup.exe`, gan uz `Creelbox-win-x64-Portable.exe`. Creelbox ir bezmaksas un atvērtā koda, un Windows būvējumi nav parakstīti ar maksas sertifikātu, tāpēc SmartScreen tos atzīmē. Tas **nenozīmē** automātiski, ka Creelbox ir nedrošs. Lai turpinātu:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="SmartScreen dialoglodziņš „Windows aizsargāja jūsu datoru” ar izcelto saiti „Papildinformācija”" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="SmartScreen dialoglodziņš pēc papildinformācijas izvēršanas, kurā redzama poga „Tik un tā palaist”" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>macOS pirmā palaišana</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Linux pirmā palaišana</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Privātums

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>BUJ

<details><summary><strong>Vai tas tiešām ir bezmaksas?</strong></summary><br/>Jā — licencēts ar GPLv3, bez maksas līmeņa, bez funkciju ierobežošanas.</details>
<details><summary><strong>Kādas video kvalitātes varu lejupielādēt?</strong></summary><br/>Jebko, ko piedāvā YouTube: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, kā arī tikai audio. 60 kadru/s un HDR straumes tiek saglabātas nemainītas, un soli pa solim lejupielāde ļauj katrā izšķirtspējā izvēlēties AV1, VP9 vai H.264.</details>
<details><summary><strong>Vai varu izvilkt tikai audio kā MP3?</strong></summary><br/>Jā. Formātu izvēlnē izvēlieties *tikai audio* un izvēlieties MP3, M4A/AAC, Opus vai WAV.</details>
<details><summary><strong>Kā lejupielādēt videoklipus, kuriem nepieciešams YouTube konts?</strong></summary><br/>Pierakstieties vienreiz cilnē Izpēte. Pēc tam Creelbox var lejupielādēt videoklipus, ko jūsu konts var skatīties: jūsu privātos videoklipus, vecuma ierobežotus videoklipus, ja konts ir ar apstiprinātu vecumu, kā arī jūsu sarakstus Skatīties vēlāk un Patīk. Tas izmanto pierakstīšanos tikai tad, ja lejupielāde neizdodas tādā veidā, ko konts var novērst; viss pārējais tiek lejupielādēts kā iepriekš. Šī ir izvēle **Pierakstīšanās sadaļā Izpēte**, kas sīkfailu iestatījumos ir uzskaitīta pirmā un atzīmēta kā Ieteicams, un Creelbox to izvēlas jūsu vietā, kad pirmo reizi atverat Izpēti. yt-dlp wiki norāda, ka [automatizācija ar pierakstīšanos var radīt Google konta atzīmēšanu](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), tāpēc papildu konts ir drošāka izvēle.</details>
<details><summary><strong>Vai tas turpinās darboties, kad YouTube kaut ko maina?</strong></summary><br/>yt-dlp tiek automātiski atjaunināts startēšanas brīdī, un Creelbox ātri izlaiž labojumus, kad YouTube kaut ko maina. Kad lejupielādei nepieciešama pierakstīšanās, Creelbox izmanto jūsu pierakstīšanos sadaļā Izpēte, ja tur esat pierakstījies, un sīkfaili no faila vai jūsu pārlūka ir pieejami sīkfailu iestatījumos.</details>
<details><summary><strong>Kādās valodās Creelbox ir pieejams?</strong></summary><br/>Gatavas lietošanai valodas (50): Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox pirmajā palaišanas reizē automātiski nosaka jūsu operētājsistēmas valodu, un jebkurā laikā varat pārslēgties ar valodas izvēlni rīkjoslā. Izpildlaika locale JSON atrodas src/shared/i18n/locales/, bet tulkotājiem paredzētie PO katalogi — i18n/locales/ — atveriet PR vietnē GitHub, lai palīdzētu.</details>
<details><summary><strong>Vai man jāinstalē kaut kas cits?</strong></summary><br/>Nē. yt-dlp, ffmpeg un ffprobe tiek automātiski lejupielādēti pirmajā palaišanas reizē un kešoti jūsu ierīcē. Pēc tam papildu iestatīšana nav nepieciešama.</details>
<details><summary><strong>Vai varu lejupielādēt atskaņošanas sarakstus vai veselus kanālus?</strong></summary><br/>Jā — abus. Ielīmējiet atskaņošanas saraksta URL vai kanāla URL (piem., `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); izvēlieties, cik ierakstu pārbaudīt, tad pievienojiet rindai visu sarakstu vai izvēlieties konkrētus video. Datumu diapazona filtri drīzumā.</details>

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

## <a id="under-the-hood"></a>Izveidots ar

<details>
<summary><strong>Tehnoloģijas</strong></summary>

- **Electron** — starpplatformu darbvirsmas čaula
- **React 19** + **TypeScript** — lietotāja saskarne
- **Tailwind CSS v4** — stili
- **Zustand** — stāvokļa pārvaldība
- **yt-dlp** + **ffmpeg** — lejupielādes un apvienošanas dzinējs (abi tiek lejupielādēti darbības laikā: yt-dlp tiek atjaunināts, bet ffmpeg/ffprobe tiek instalēti vienreiz un saglabāti pēc atjauninājumiem)
- **Vite** + **electron-vite** — būvēšanas rīki
- **Vitest** + **Playwright** — vienību un pilnās ķēdes testi

</details>

<details>
<summary><strong>Būvēšana no pirmkoda</strong></summary>

### Priekšnosacījumi — visas platformas

| Rīks    | Versija | Instalēšana |
| ------- | ------- | ------- |
| Git     | jebkura | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` vai `.node-version` |
| Bun     | 1.4.2  | `mise install` vai `package.json` `packageManager` |

Ieteicams: instalējiet `mise`, pēc tam repozitorijā izpildiet `mise install`. Bez mise pirms `bun run bootstrap` manuāli aktivizējiet Node.js no `.node-version` un Bun no `package.json`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Natīvajai pārbūvei var būt nepieciešami Visual Studio Build Tools un Python.

### macOS

```bash
brew install mise
xcode-select --install
```

Pēc klonēšanas repozitorijā izpildiet `mise trust && mise install`. Ja jūsu čaula jau izmanto `fnm`, `nvm` vai Bun no Homebrew, aktivizējiet mise failā `~/.zshrc`, lai Creelbox izmantotu Node.js 24.21.0 un Bun 1.4.2:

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

# Būvēšanas un Electron izpildlaika atkarības
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# Tikai E2E testiem (Electron nepieciešams displejs)
sudo apt install -y xvfb
```

### Klonēt un palaist

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # ieteicams; izlaidiet, ja piesietos rīkus aktivizējāt manuāli
bun run bootstrap
bun run doctor
bun run dev            # Electron lietotne ar Vite renderētāju
```

### Izveidot izplatāmo pakotni

```bash
bun run build        # tipu pārbaude + kompilēšana
bun run dist         # pakotne pašreizējai OS
bun run dist:win     # Windows mērķi, ja palaists atbalstītā resursdatorā
```

> `bun run bootstrap` instalē atkarības, pārbūvē Electron lietotnes atkarības, pārbauda Electron, sagatavo iegulto ffmpeg/ffprobe izstrādei un instalē Playwright Chromium. Izlaiduma būvējumi pārvalda yt-dlp, ffmpeg un ffprobe darbības laikā jūsu lietotnes datu mapē; neviens no tiem netiek piegādāts instalētāja iekšpusē.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Lietošanas noteikumi

Creelbox ir rīks tikai personīgai, privātai lietošanai. Jūs esat vienīgi atbildīgs par to, lai jūsu lejupielādes atbilstu YouTube [pakalpojumu sniegšanas noteikumiem](https://www.youtube.com/t/terms) un jūsu jurisdikcijas autortiesību likumiem. Neizmantojiet Creelbox, lai lejupielādētu, reproducētu vai izplatītu saturu, ko jums nav tiesību izmantot. Izstrādātāji nav atbildīgi par ļaunprātīgu izmantošanu.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Izveidots ar rūpību: <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Pēdējo reizi atjaunināts: 2026-12-14.</sub>

</div>
