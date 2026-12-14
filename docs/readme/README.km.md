<div align="center">
  <img src="../../build/banners/km-874db2722f.jpg" alt="បិទភ្ជាប់តំណ ឬគ្រាន់តែរុករក។ អេក្រង់អាសយដ្ឋាន URL និងកម្មវិធីរុករកភ្ជាប់មកជាមួយរបស់ Creelbox ខណៈដែលការទាញយកកំពុងដំណើរការ។" width="1200" />

# Creelbox

កម្មវិធីទាញយកឥតគិតថ្លៃ និងកូដចំហសម្រាប់ YouTube និងគេហទំព័រជាង 2000 ដែលមានកម្មវិធីរុករកភ្ជាប់មកជាមួយ។ សម្រាប់ Windows, macOS និង Linux។

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ ដំឡើង Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![ការចេញផ្សាយ](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Build](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![អាជ្ញាប័ណ្ណ](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![ភាសា](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**អានជា៖** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · **ខ្មែរ** · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/km/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/km/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## មាតិកា

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [ដំឡើង និងបើកលើកដំបូង](#install)
- [ឯកជនភាព](#privacy)
- [សំណួរញឹកញាប់](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [បង្កើតឡើងដោយ](#under-the-hood)
- [Contributing](#contributing)
- [លក្ខខណ្ឌប្រើប្រាស់](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/km/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/km/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/km/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/km/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/km/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/km/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/km/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/km/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/km/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>ដំឡើង និងបើកលើកដំបូង

**តម្រូវការ៖** Windows 10/11 · macOS 13+ (Intel ឬ Apple Silicon) · Linux (AppImage, Flatpak ឬ tar.gz)។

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

Build មានតែ x86_64 ប៉ុណ្ណោះ។ គ្មាន `curl`? ប្តូរ `curl -fsSL` ទៅ `wget -qO-`។

| វេទិកា | ទាញយកផ្ទាល់ |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**ឯកសារចេញផ្សាយទាំងអស់ →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>ការបើកលើកដំបូងលើ Windows</strong></summary>

នៅពេលបើកលើកដំបូង អ្នកអាចឃើញ **"Windows protected your PC"** ឬ **"Unknown publisher."** វាអនុវត្តចំពោះទាំង `Creelbox-win-x64-Setup.exe` និង `Creelbox-win-x64-Portable.exe`។ Creelbox ឥតគិតថ្លៃ និងកូដចំហ ហើយ build Windows មិនត្រូវបានចុះហត្ថលេខាកូដជាមួយវិញ្ញាបនបត្របង់ប្រាក់ទេ នោះហើយជាមូលហេតុដែល SmartScreen សម្គាល់ពួកវា។ វា **មិនមែន** មានន័យដោយស្វ័យប្រវត្តិថា Creelbox មិនមានសុវត្ថិភាពនោះទេ។ ដើម្បីបន្ត៖

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="ប្រអប់ SmartScreen "Windows protected your PC" ជាមួយតំណ "More info" ដែលបានបន្លិច" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="ប្រអប់ SmartScreen បន្ទាប់ពីពង្រីក More info បង្ហាញប៊ូតុង "Run anyway"" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>ការបើកលើកដំបូងលើ macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>ការបើកលើកដំបូងលើ Linux</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>ឯកជនភាព

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>សំណួរញឹកញាប់

<details><summary><strong>តើវាពិតជាឥតគិតថ្លៃមែនទេ?</strong></summary><br/>បាទ/ចាស — អាជ្ញាប័ណ្ណ GPLv3 គ្មានកម្រិតពិសេសបង់ប្រាក់ គ្មានការរឹតបន្តឹងមុខងារ។</details>
<details><summary><strong>តើខ្ញុំអាចទាញយកវីដេអូគុណភាពអ្វីខ្លះ?</strong></summary><br/>អ្វីដែល YouTube ផ្តល់៖ 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p បូកនឹងតែសំឡេង។ ស្ទ្រីម 60 fps និង HDR ត្រូវបានរក្សាដដែល ហើយការទាញយកជាជំហានៗអនុញ្ញាតឱ្យអ្នកជ្រើស AV1, VP9 ឬ H.264 នៅគុណភាពបង្ហាញនីមួយៗ។</details>
<details><summary><strong>តើខ្ញុំអាចដកតែសំឡេងជា MP3 បានទេ?</strong></summary><br/>បាទ/ចាស។ ជ្រើសរើស *តែសំឡេង* ក្នុងម៉ឺនុយទម្រង់ ហើយជ្រើសរើស MP3, M4A/AAC, Opus ឬ WAV។</details>
<details><summary><strong>តើខ្ញុំទាញយកវីដេអូដែលត្រូវការគណនី YouTube យ៉ាងដូចម្តេច?</strong></summary><br/>ចូលគណនីម្តងក្នុងផ្ទាំង រកមើល។ បន្ទាប់មក Creelbox អាចទាញយកវីដេអូដែលគណនីរបស់អ្នកអាចមើលបាន គឺវីដេអូឯកជនរបស់អ្នក វីដេអូកំណត់អាយុប្រសិនបើគណនីបានផ្ទៀងផ្ទាត់អាយុ និងបញ្ជី «មើលពេលក្រោយ» និង «វីដេអូដែលអ្នកចូលចិត្ត» របស់អ្នក។ វាប្រើការចូលគណនីតែនៅពេលការទាញយកបរាជ័យក្នុងរបៀបដែលគណនីអាចជួសជុលបាន; អ្វីៗផ្សេងទៀតទាញយកដូចមុន។ នេះគឺជាជម្រើស **ការចូលគណនី រកមើល** ដែលរាយបញ្ជីមុនគេ ហើយសម្គាល់ថា ណែនាំ ក្នុងការកំណត់ cookie ហើយ Creelbox ជ្រើសរើសវាជូនអ្នកនៅលើកដំបូងដែលអ្នកបើក រកមើល។ wiki របស់ yt-dlp កត់សម្គាល់ថា [ស្វ័យប្រវត្តិកម្មដែលបានចូលគណនីអាចធ្វើឱ្យគណនី Google ត្រូវបានសម្គាល់](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies) ដូច្នេះគណនីបន្ទាប់បន្សំជាជម្រើសដែលមានសុវត្ថិភាពជាង។</details>
<details><summary><strong>តើវានឹងបន្តដំណើរការនៅពេល YouTube ផ្លាស់ប្តូរអ្វីមួយទេ?</strong></summary><br/>yt-dlp ត្រូវបានធ្វើបច្ចុប្បន្នភាពដោយស្វ័យប្រវត្តិនៅពេលបើក ហើយ Creelbox ចេញការជួសជុលយ៉ាងឆាប់រហ័សនៅពេល YouTube ផ្លាស់ប្តូរអ្វីមួយ។ នៅពេលការទាញយកត្រូវការការចូលគណនី Creelbox ប្រើការចូលគណនី រកមើល របស់អ្នកប្រសិនបើអ្នកបានចូលគណនីនៅទីនោះ ហើយ cookies ពីឯកសារ ឬកម្មវិធីរុករករបស់អ្នកមាននៅក្នុងការកំណត់ cookie។</details>
<details><summary><strong>តើ Creelbox មានជាភាសាអ្វីខ្លះ?</strong></summary><br/>50 ភាសា ភ្លាមៗ៖ Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文។ Creelbox រកឃើញភាសាប្រព័ន្ធប្រតិបត្តិការរបស់អ្នកដោយស្វ័យប្រវត្តិនៅពេលបើកលើកដំបូង ហើយអ្នកអាចប្តូរបានគ្រប់ពេលពីផ្ទាំងជ្រើសរើសភាសាក្នុងរបារឧបករណ៍។ Runtime locale JSON ស្ថិតនៅក្នុង src/shared/i18n/locales/ ហើយកាតាឡុក PO សម្រាប់អ្នកបកប្រែស្ថិតនៅក្នុង i18n/locales/ — បើក PR នៅលើ GitHub ដើម្បីចូលរួមចំណែក។</details>
<details><summary><strong>តើខ្ញុំត្រូវដំឡើងអ្វីផ្សេងទៀតទេ?</strong></summary><br/>ទេ។ yt-dlp, ffmpeg និង ffprobe ត្រូវបានទាញយកដោយស្វ័យប្រវត្តិនៅពេលបើកលើកដំបូង ហើយរក្សាទុកក្នុងម៉ាស៊ីនរបស់អ្នក។ បន្ទាប់ពីនោះ មិនត្រូវការការរៀបចំបន្ថែមទេ។</details>
<details><summary><strong>តើខ្ញុំអាចទាញយកបញ្ជីចាក់ ឬប៉ុស្តិ៍ទាំងមូលបានទេ?</strong></summary><br/>បាទ/ចាស — ទាំងពីរ។ បិទភ្ជាប់ URL បញ្ជីចាក់ ឬ URL ប៉ុស្តិ៍ (ឧ. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); ជ្រើសរើសចំនួនធាតុដែលត្រូវស្កេន បន្ទាប់មកដាក់បញ្ជីទាំងមូលក្នុងជួរ ឬជ្រើសរើសវីដេអូជាក់លាក់។ តម្រងចន្លោះកាលបរិច្ឆេទនឹងមកដល់ឆាប់ៗនេះ។</details>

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

## <a id="under-the-hood"></a>បង្កើតឡើងដោយ

<details>
<summary><strong>បច្ចេកវិទ្យាដែលប្រើ</strong></summary>

- **Electron** — សំបកកម្មវិធីកុំព្យូទ័រឆ្លងវេទិកា
- **React 19** + **TypeScript** — UI
- **Tailwind CSS v4** — រចនាប័ទ្ម
- **Zustand** — ការគ្រប់គ្រងស្ថានភាព
- **yt-dlp** + **ffmpeg** — ម៉ាស៊ីនទាញយក និង mux (ទាំងពីរត្រូវបានទាញយកនៅពេលដំណើរការ៖ yt-dlp ត្រូវបានរក្សាឱ្យទាន់សម័យ ហើយ ffmpeg/ffprobe ត្រូវបានដំឡើងម្តង ហើយរក្សាទុកឆ្លងកាត់ការធ្វើបច្ចុប្បន្នភាព)
- **Vite** + **electron-vite** — ឧបករណ៍ build
- **Vitest** + **Playwright** — តេស្តឯកតា និងតេស្តពីដើមដល់ចប់

</details>

<details>
<summary><strong>Build ពីកូដប្រភព</strong></summary>

### តម្រូវការជាមុន — គ្រប់វេទិកា

| ឧបករណ៍  | កំណែ    | ដំឡើង |
| ------- | ------- | ------- |
| Git     | ណាមួយ   | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` ឬ `.node-version` |
| Bun     | 1.4.2  | `mise install` ឬ `package.json` `packageManager` |

ណែនាំ៖ ដំឡើង `mise` បន្ទាប់មករត់ `mise install` ក្នុង checkout។ បើគ្មាន mise សូមបើក Node.js ពី `.node-version` និង Bun ពី `package.json` ដោយដៃ មុនពេល `bun run bootstrap`។

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Visual Studio Build Tools និង Python អាចត្រូវការសម្រាប់ការ rebuild native។

### macOS

```bash
brew install mise
xcode-select --install
```

បន្ទាប់ពី clone សូមរត់ `mise trust && mise install` ពី checkout។ ប្រសិនបើ shell របស់អ្នកប្រើ `fnm`, `nvm` ឬ Bun ពី Homebrew រួចហើយ សូមបើក mise ក្នុង `~/.zshrc` ដើម្បីឱ្យ Creelbox ទទួលបាន Node.js 24.21.0 និង Bun 1.4.2៖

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

### Clone និងដំណើរការ

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recommended; skip if you manually activated the pinned tools
bun run bootstrap
bun run doctor
bun run dev            # Electron app against the Vite renderer
```

### Build កញ្ចប់ចែកចាយ

```bash
bun run build        # typecheck + compile
bun run dist         # package for current OS
bun run dist:win     # package Windows targets when run on a supported host
```

> `bun run bootstrap` ដំឡើង dependencies, rebuild dependencies កម្មវិធី Electron, ផ្ទៀងផ្ទាត់ Electron, រៀបចំ ffmpeg/ffprobe បង្កប់សម្រាប់ការអភិវឌ្ឍ និងដំឡើង Playwright Chromium។ កំណែចេញផ្សាយគ្រប់គ្រង yt-dlp, ffmpeg និង ffprobe នៅពេលដំណើរការក្នុងថតទិន្នន័យកម្មវិធីរបស់អ្នក; គ្មានមួយណាភ្ជាប់មកក្នុងកម្មវិធីដំឡើងទេ។

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>លក្ខខណ្ឌប្រើប្រាស់

Creelbox គឺជាឧបករណ៍សម្រាប់ការប្រើប្រាស់ផ្ទាល់ខ្លួន និងឯកជនតែប៉ុណ្ណោះ។ អ្នកទទួលខុសត្រូវតែម្នាក់ឯងក្នុងការធានាថាការទាញយករបស់អ្នកអនុលោមតាម [លក្ខខណ្ឌសេវាកម្ម](https://www.youtube.com/t/terms) របស់ YouTube និងច្បាប់រក្សាសិទ្ធិនៃយុត្តាធិការរបស់អ្នក។ កុំប្រើ Creelbox ដើម្បីទាញយក ផលិតឡើងវិញ ឬចែកចាយមាតិកាដែលអ្នកមិនមានសិទ្ធិប្រើ។ អ្នកអភិវឌ្ឍមិនទទួលខុសត្រូវចំពោះការប្រើប្រាស់ខុសណាមួយឡើយ។

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

អាជ្ញាប័ណ្ណ GPLv3 · បង្កើតដោយយកចិត្តទុកដាក់ដោយ <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>ធ្វើបច្ចុប្បន្នភាពចុងក្រោយ៖ 2026-12-14។</sub>

</div>
