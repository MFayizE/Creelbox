<div align="center">
  <img src="../../build/banners/et-cde0c29700.jpg" alt="Kleepige link või lihtsalt sirvige. Creelbox URL-i vaade ja sisseehitatud brauser koos poolelioleva allalaadimisega." width="1200" />

# Creelbox

Tasuta avatud lähtekoodiga allalaadija YouTube’i ja enam kui 2000 saidi jaoks, sisseehitatud brauseriga. Windowsile, macOS-ile ja Linuxile.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Paigaldage Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Väljalase](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Ehitus](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Litsents](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Keeled](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Loe keeles:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · **Eesti** · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/et/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/et/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Sisukord

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Installimine ja esmakäivitus](#install)
- [Privaatsus](#privacy)
- [KKK](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Ehitatud tehnoloogiatega](#under-the-hood)
- [Contributing](#contributing)
- [Kasutustingimused](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/et/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/et/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/et/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/et/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/et/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/et/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/et/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/et/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/et/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Installimine ja esmakäivitus

**Nõuded:** Windows 10/11 · macOS 13+ (Intel või Apple Silicon) · Linux (AppImage, Flatpak või tar.gz).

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

Ehitused on ainult x86_64. Pole `curl`-i? Asendage `curl -fsSL` käsuga `wget -qO-`.

| Platvorm | Otseallalaadimine |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Kõik väljalaskefailid →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Windowsi esmakäivitus</strong></summary>

Esmakäivitusel võite näha teadet **„Windows kaitses teie arvutit“** või **„Tundmatu väljaandja“.** See kehtib nii `Creelbox-win-x64-Setup.exe` kui ka `Creelbox-win-x64-Portable.exe` kohta. Creelbox on tasuta ja avatud lähtekoodiga ning Windowsi ehitused pole tasulise sertifikaadiga koodiallkirjastatud, mistõttu SmartScreen neid märgistab. See **ei tähenda** automaatselt, et Creelbox on ohtlik. Jätkamiseks:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="SmartScreeni dialoog „Windows kaitses teie arvutit“ esiletõstetud lingiga „Lisateave“" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="SmartScreeni dialoog pärast valiku „Lisateave“ laiendamist, kus on näha nupp „Käivita ikkagi“" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>macOS-i esmakäivitus</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Linuxi esmakäivitus</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Privaatsus

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>KKK

<details><summary><strong>Kas see on tõesti tasuta?</strong></summary><br/>Jah — GPLv3 litsents, ei mingit tasulist versiooni, ei mingeid funktsioonipiiranguid.</details>
<details><summary><strong>Millise kvaliteediga videoid saan alla laadida?</strong></summary><br/>Kõike, mida YouTube pakub: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, pluss ainult heli. 60 fps ja HDR-vood säilitatakse muutmata kujul ning samm-sammuline allalaadimine laseb valida AV1, VP9 või H.264 igal eraldusvõimel.</details>
<details><summary><strong>Kas ma saan eraldada ainult heli MP3-na?</strong></summary><br/>Jah. Valige vormingumenüüs *ainult heli* ja valige MP3, M4A/AAC, Opus või WAV.</details>
<details><summary><strong>Kuidas laadida alla videoid, mis nõuavad YouTube’i kontot?</strong></summary><br/>Logige vahekaardil Avasta korra sisse. Creelbox saab siis alla laadida videoid, mida Teie konto saab vaadata: Teie privaatseid videoid, vanusepiiranguga videoid, kui konto on vanuse kinnitanud, ning Teie loendeid Vaata hiljem ja Meeldinud videod. See kasutab sisselogimist ainult siis, kui allalaadimine ebaõnnestub viisil, mida konto saab parandada; kõik muu laaditakse alla nagu varem. See on valik **Avasta sisselogimine**, mis on küpsiste sätetes esimesena loetletud ja märgitud kui Soovitatav ning mille Creelbox valib Teie eest, kui Avasta esimest korda avate. yt-dlp wiki märgib, et [sisselogitud automatiseerimine võib Google’i konto märgistada](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), seega on teisene konto turvalisem valik.</details>
<details><summary><strong>Kas see töötab edasi, kui YouTube midagi muudab?</strong></summary><br/>yt-dlp uuendatakse käivitamisel automaatselt ja Creelbox avaldab parandusi kiiresti, kui YouTube midagi muudab. Kui allalaadimine nõuab sisselogimist, kasutab Creelbox Teie Avasta sisselogimist, kui olete seal sisse loginud, ning küpsiste sätetes on saadaval küpsised failist või Teie brauserist.</details>
<details><summary><strong>Millistes keeltes Creelbox saadaval on?</strong></summary><br/>50 keelt kohe karbist: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox tuvastab esmakäivitusel teie operatsioonisüsteemi keele automaatselt ja saate igal ajal tööriistaribal keelevalijast vahetada. Käitusaja lokaadi JSON asub kaustas src/shared/i18n/locales/ ja tõlkijatele mõeldud PO-kataloogid kaustas i18n/locales/ — panustamiseks avage GitHubis PR.</details>
<details><summary><strong>Kas pean midagi muud installima?</strong></summary><br/>Ei. yt-dlp, ffmpeg ja ffprobe laaditakse esmakäivitusel automaatselt alla ja salvestatakse teie masinas vahemällu. Pärast seda pole lisaseadistust vaja.</details>
<details><summary><strong>Kas ma saan alla laadida esitusloendeid või terveid kanaleid?</strong></summary><br/>Jah — mõlemat. Kleepige esitusloendi URL või kanali URL (nt `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); valige, mitu kirjet skannida, seejärel pange kogu loend järjekorda või valige konkreetsed videod. Kuupäevavahemiku filtrid tulevad varsti.</details>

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

## <a id="under-the-hood"></a>Ehitatud tehnoloogiatega

<details>
<summary><strong>Tehnoloogiapinu</strong></summary>

- **Electron** — platvormideülene töölauaraamistik
- **React 19** + **TypeScript** — kasutajaliides
- **Tailwind CSS v4** — stiilid
- **Zustand** — olekuhaldus
- **yt-dlp** + **ffmpeg** — allalaadimis- ja muksimismootor (mõlemad tuuakse käitusajal: yt-dlp hoitakse ajakohasena, ffmpeg/ffprobe installitakse üks kord ja säilivad uuenduste vahel)
- **Vite** + **electron-vite** — ehitustööriistad
- **Vitest** + **Playwright** — ühik- ja otspunktitestid

</details>

<details>
<summary><strong>Ehitamine lähtekoodist</strong></summary>

### Eeltingimused — kõik platvormid

| Tööriist | Versioon | Installimine |
| ------- | ------- | ------- |
| Git     | mis tahes | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` või `.node-version` |
| Bun     | 1.4.2  | `mise install` või `package.json` `packageManager` |

Soovitus: installige `mise` ja käivitage kloonitud kaustas `mise install`. Ilma miseta aktiveerige enne käsku `bun run bootstrap` käsitsi Node.js failist `.node-version` ja Bun failist `package.json`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Natiivseks ümberehitamiseks võivad olla vajalikud Visual Studio Build Tools ja Python.

### macOS

```bash
brew install mise
xcode-select --install
```

Pärast kloonimist käivitage kloonitud kaustas `mise trust && mise install`. Kui teie kest juba kasutab `fnm`, `nvm` või Homebrew Bunit, aktiveerige mise failis `~/.zshrc`, et Creelbox saaks Node.js 24.21.0 ja Bun 1.4.2:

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

### Kloonimine ja käivitamine

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recommended; skip if you manually activated the pinned tools
bun run bootstrap
bun run doctor
bun run dev            # Electron app against the Vite renderer
```

### Levitatava paketi ehitamine

```bash
bun run build        # typecheck + compile
bun run dist         # package for current OS
bun run dist:win     # package Windows targets when run on a supported host
```

> `bun run bootstrap` installib sõltuvused, ehitab Electroni rakenduse sõltuvused ümber, kontrollib Electroni, valmistab arenduseks ette manustatud ffmpeg/ffprobe ja installib Playwrighti Chromiumi. Väljalaskeversioonid haldavad yt-dlp-d, ffmpegi ja ffprobe’i käitusajal teie rakenduse andmekaustas; ükski neist ei tule installeri sees kaasa.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Kasutustingimused

Creelbox on tööriist ainult isiklikuks, privaatseks kasutamiseks. Vastutate üksnes selle eest, et teie allalaadimised vastaksid YouTube’i [teenusetingimustele](https://www.youtube.com/t/terms) ja teie jurisdiktsiooni autoriõiguse seadustele. Ärge kasutage Creelboxt sisu allalaadimiseks, reprodutseerimiseks ega levitamiseks, mille kasutamise õigust teil pole. Arendajad ei vastuta kuritarvitamise eest.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Tehtud hoolega, autor <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Viimati uuendatud: 2026-12-14.</sub>

</div>
