<div align="center">
  <img src="../../build/banners/eu-60ff2ec88d.jpg" alt="Itsatsi esteka bat edo, besterik gabe, nabigatu. Creelbox-ren URL pantaila eta nabigatzaile integratua, deskarga bat abian dela." width="1200" />

# Creelbox

YouTube-tik eta 2000 gune baino gehiagotatik deskargatzeko doako eta kode irekiko aplikazioa, nabigatzaile integratuarekin. Windows, macOS eta Linux-erako.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Instalatu Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Bertsioa](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Konpilazioa](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Lizentzia](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Hizkuntzak](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Irakurri hemen:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · **Euskara** · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/eu/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/eu/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Edukia

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Instalazioa eta lehen abioa](#install)
- [Pribatutasuna](#privacy)
- [Maiz egindako galderak](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Honekin eraikia](#under-the-hood)
- [Contributing](#contributing)
- [Erabilera-baldintzak](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/eu/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/eu/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/eu/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/eu/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/eu/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/eu/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/eu/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/eu/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/eu/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Instalazioa eta lehen abioa

**Eskakizunak:** Windows 10/11 · macOS 13+ (Intel edo Apple Silicon) · Linux (AppImage, Flatpak edo tar.gz).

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

Eraikinak x86_64 soilik dira. `curl` ez duzu? Ordeztu `curl -fsSL` hau `wget -qO-` honekin.

| Plataforma | Deskarga zuzena |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Kaleratzeko aktibo guztiak →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Windows-en lehen abioa</strong></summary>

Lehen abioan **«Windows protected your PC»** (Windows-ek zure PCa babestu du) edo **«Unknown publisher»** (argitaratzaile ezezaguna) ikus dezakezu. Hau `Creelbox-win-x64-Setup.exe` eta `Creelbox-win-x64-Portable.exe` fitxategiei aplikatzen zaie. Creelbox doakoa eta kode irekikoa da, eta Windows-eko eraikinak ez daude ordainpeko ziurtagiri batekin kode-sinatuta; horregatik markatzen ditu SmartScreen-ek. Horrek **ez** du automatikoki esan nahi Creelbox ez denik segurua. Jarraitzeko:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="SmartScreen-en «Windows protected your PC» elkarrizketa-koadroa, «More info» esteka nabarmenduta" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="SmartScreen elkarrizketa-koadroa «More info» zabaldu ondoren, «Run anyway» botoia erakutsiz" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>macOS-en lehen abioa</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Linux-en lehen abioa</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Pribatutasuna

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>Maiz egindako galderak

<details><summary><strong>Benetan doakoa da?</strong></summary><br/>Bai — GPLv3 lizentziarekin, ordainpeko mailarik gabe, eginbideak blokeatu gabe.</details>
<details><summary><strong>Zer bideo-kalitate deskarga ditzaket?</strong></summary><br/>YouTube-k zerbitzatzen duen edozein: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, eta audioa soilik. 60 fps-ko eta HDR korronteak dauden bezala mantentzen dira, eta urratsez urratseko deskargak AV1, VP9 edo H.264 aukeratzen uzten du bereizmen bakoitzean.</details>
<details><summary><strong>Audioa bakarrik atera dezaket MP3 gisa?</strong></summary><br/>Bai. Aukeratu *audioa soilik* formatu-menuan eta hautatu MP3, M4A/AAC, Opus edo WAV.</details>
<details><summary><strong>Nola deskargatu YouTube kontu bat behar duten bideoak?</strong></summary><br/>Hasi saioa behin Esploratu fitxan. Creelbox-k orduan zure kontuak ikus ditzakeen bideoak deskargatu ditzake: bideo pribatuak, adin-murrizketadunak kontuaren adina egiaztatuta badago, eta Ikusteko geroago eta Gustuko zerrendak. Saioa kontu batek konpon dezakeen moduan deskarga batek huts egiten duenean bakarrik erabiltzen du; gainerako guztia lehen bezala deskargatzen da. Hau da cookie-en ezarpenetan lehenik zerrendatutako eta Gomendatua markarekin dagoen **Esploratu fitxako saioa** aukera, eta Creelbox-k zuretzat aukeratzen du Esploratu fitxa lehen aldiz irekitzen duzunean. yt-dlp-ren wikiak dio [saioa hasita duen automatizazioak Google kontu bat markatu dezakeela](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), beraz bigarren mailako kontu bat aukera seguruagoa da.</details>
<details><summary><strong>Funtzionatzen jarraituko du YouTube-k zerbait aldatzen duenean?</strong></summary><br/>yt-dlp automatikoki eguneratzen da abioan, eta Creelbox-k konponketak azkar kaleratzen ditu YouTube-k zerbait aldatzen duenean. Deskarga batek saio-hasiera behar duenean, Creelbox-k zure Esploratu fitxako saioa erabiltzen du hor saioa hasi baduzu, eta fitxategi bateko edo zure nabigatzaileko cookie-ak erabilgarri daude cookie-en ezarpenetan.</details>
<details><summary><strong>Zer hizkuntzatan dago eskuragarri Creelbox?</strong></summary><br/>50 hizkuntza, kutxatik atera bezala: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox-k zure sistema eragilearen hizkuntza automatikoki detektatzen du lehen abioan eta edonoiz alda dezakezu tresna-barrako hizkuntza-hautatzailetik. Exekuzio-denborako hizkuntza JSON-a src/shared/i18n/locales/ karpetan dago, eta itzultzaileentzako PO katalogoak i18n/locales/ karpetan — ireki PR bat GitHub-en laguntzeko.</details>
<details><summary><strong>Beste ezer instalatu behar dut?</strong></summary><br/>Ez. yt-dlp, ffmpeg eta ffprobe automatikoki deskargatzen dira lehen abioan eta zure makinan gordetzen dira. Ondoren, ez da konfigurazio gehiagorik behar.</details>
<details><summary><strong>Erreprodukzio-zerrendak edo kanal osoak deskarga ditzaket?</strong></summary><br/>Bai — bietan. Itsatsi erreprodukzio-zerrenda baten URLa edo kanal baten URLa (adib. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); aukeratu zenbat sarrera aztertu, eta gero jarri ilaran zerrenda osoa edo aukeratu bideo zehatzak. Data-tarteko iragazkiak laster etorriko dira.</details>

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

## <a id="under-the-hood"></a>Honekin eraikia

<details>
<summary><strong>Teknologia-pila</strong></summary>

- **Electron** — plataforma anitzeko mahaigaineko oskola
- **React 19** + **TypeScript** — erabiltzaile-interfazea
- **Tailwind CSS v4** — estiloak
- **Zustand** — egoeraren kudeaketa
- **yt-dlp** + **ffmpeg** — deskarga- eta muxing-motorra (biak exekuzio-denboran eskuratzen dira: yt-dlp eguneratuta mantentzen da, ffmpeg/ffprobe behin instalatzen dira eta eguneratzeen artean gordetzen dira)
- **Vite** + **electron-vite** — eraikuntza-tresnak
- **Vitest** + **Playwright** — unitate- eta muturretik muturrerako probak

</details>

<details>
<summary><strong>Iturburutik eraiki</strong></summary>

### Aurrebaldintzak — plataforma guztiak

| Tresna  | Bertsioa | Instalazioa |
| ------- | ------- | ------- |
| Git     | edozein | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` edo `.node-version` |
| Bun     | 1.4.2  | `mise install` edo `package.json` `packageManager` |

Gomendioa: instalatu `mise`, eta gero exekutatu `mise install` checkout-ean. mise gabe, aktibatu eskuz Node.js `.node-version` fitxategitik eta Bun `package.json` fitxategitik `bun run bootstrap` exekutatu aurretik.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Baliteke Visual Studio Build Tools eta Python behar izatea berreraikuntza natiboetarako.

### macOS

```bash
brew install mise
xcode-select --install
```

Klonatu ondoren, exekutatu `mise trust && mise install` checkout-etik. Zure shell-ak jada `fnm`, `nvm` edo Homebrew-eko Bun erabiltzen badu, aktibatu mise `~/.zshrc` fitxategian, Creelbox-k Node.js 24.21.0 eta Bun 1.4.2 lor ditzan:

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

### Klonatu eta exekutatu

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recommended; skip if you manually activated the pinned tools
bun run bootstrap
bun run doctor
bun run dev            # Electron app against the Vite renderer
```

### Banatzeko pakete bat eraiki

```bash
bun run build        # typecheck + compile
bun run dist         # package for current OS
bun run dist:win     # package Windows targets when run on a supported host
```

> `bun run bootstrap` komandoak mendekotasunak instalatzen ditu, Electron aplikazioaren mendekotasunak berreraikitzen ditu, Electron egiaztatzen du, garapenerako ffmpeg/ffprobe txertatuak prestatzen ditu eta Playwright Chromium instalatzen du. Kaleratze-eraikinek yt-dlp, ffmpeg eta ffprobe kudeatzen dituzte exekuzio-denboran zure aplikazio-datuen karpetan; ez da horietako bat ere instalatzailearen barruan banatzen.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Erabilera-baldintzak

Creelbox erabilera pertsonal eta pribaturako tresna bat da soilik. Zu zara bakarrik zure deskargek YouTube-ren [Zerbitzu-baldintzak](https://www.youtube.com/t/terms) eta zure jurisdikzioko copyright-legeak betetzen dituztela ziurtatzeko erantzule. Ez erabili Creelbox erabiltzeko eskubiderik ez duzun edukia deskargatzeko, erreproduzitzeko edo banatzeko. Garatzaileak ez dira erantzule erabilera okerragatik.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Arreta handiz egina: <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Azken eguneratzea: 2026-12-14.</sub>

</div>
