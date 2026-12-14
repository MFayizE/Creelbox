<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../brand/logo/wordmark-reversed.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../brand/logo/wordmark-primary.svg">
  <img alt="Creelbox" src="../../brand/logo/wordmark-primary.svg" height="58">
</picture>

កម្មវិធីទាញយកឥតគិតថ្លៃ និងកូដចំហសម្រាប់ YouTube និងគេហទំព័រជាង 2000 ដែលមានកម្មវិធីរុករកភ្ជាប់មកជាមួយ។ សម្រាប់ Windows, macOS និង Linux។

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[![ការចេញផ្សាយ](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Build](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Platforms](https://img.shields.io/badge/platforms-Windows%20%7C%20macOS%20%7C%20Linux-A7FF00?labelColor=071B18) [![អាជ្ញាប័ណ្ណ](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18)](../../LICENSE) ![ភាសា](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

[**↓ ដំឡើង Creelbox**](#install) &nbsp;·&nbsp; [Explore the screens](#the-four-screens) &nbsp;·&nbsp; [Build from source](#under-the-hood) &nbsp;·&nbsp; [Report an issue](https://github.com/MFayizE/Creelbox/issues)

<img src="../../build/banners/km-3290b05cda.jpg" alt="បិទភ្ជាប់តំណ ឬគ្រាន់តែរុករក។ អេក្រង់អាសយដ្ឋាន URL និងកម្មវិធីរុករកភ្ជាប់មកជាមួយរបស់ Creelbox ខណៈដែលការទាញយកកំពុងដំណើរការ។" width="1200" />

[3 Ways to Pull](#three-ways-to-start-a-download) · [The 4 Screens](#the-four-screens) · [What It Fetches](#what-it-can-fetch) · [2,000+ Sites](#sites) · [Install](#install) · [Privacy](#privacy) · [FAQ](#questions) · [Build](#under-the-hood)

</div>

<details>
<summary>🌐 Read this README in 50 languages</summary>

<br/>

[Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · **ខ្មែរ** · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</details>

---

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| 📋 Paste a link | 🧭 Browse to it | ⚡ Use the hotkey |
| :--- | :--- | :--- |
| Copy an address anywhere and Creelbox has it waiting when you switch back. One click sends it straight to the queue with your active profile; one more opens the step-by-step format picker. | **Explore** is a real multi-tab browser built right into the app. Find a video the way you normally would, click **Download**, right-click any link, or grab multiple streams via the page detector. | Press the global shortcut (`Ctrl+Shift+D` / `Cmd+Shift+D`) from any app to queue whatever link is on your clipboard without switching windows, so downloads start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>1. URL — Single links & batches</h3>
      <p>Paste one link and Creelbox reads what is actually there — a single video, playlist, channel, or live stream — and offers the choices that fit. Paste several links at once and duplicates are cleaned automatically.</p>
      <img src="../../build/screenshots/km/Main-screenshot.webp" alt="Creelbox — URL stream deck with link ready to download" />
    </td>
    <td width="50%" valign="top">
      <h3>2. Explore — Built-in live browser</h3>
      <p>A real browser with live tabs: leave a tab and return to find it still scrolled and playing. Sign in once here to fetch private or member videos with no cookie file to export, plus a stream detector for the current page.</p>
      <img src="../../build/screenshots/km/Explore-browsing-screenshot.webp" alt="Creelbox — Explore built-in browser" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>3. Downloads — Queue & inspector</h3>
      <p>Everything in flight and finished, as a sortable/searchable table or spacious cards. Filter by status, type, or site; batch-act on ticked rows; inspect written files, paths, and raw logs in the side panel.</p>
      <img src="../../build/screenshots/km/Downloading-in-parallel-screenshot.webp" alt="Creelbox — Downloads queue and live inspector" />
    </td>
    <td width="50%" valign="top">
      <h3>4. Profiles — Saved download recipes</h3>
      <p>A profile is a saved answer to <em>"how should this be downloaded?"</em> — resolution, codec, subtitles, SponsorBlock, folder, and filename. Pin up to 5 to the URL Quick Bar or assign per playlist item.</p>
      <img src="../../build/screenshots/km/Download-profiles-screenshot.webp" alt="Creelbox — Download Profiles studio" />
    </td>
  </tr>
</table>

<details>
<summary>📸 More screenshots — Bulk URLs, Profile editor, Explore sign-in, 8K HDR, Trimming & Themes</summary>

<br/>

<table>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/km/Bulk-urls-mode-screenshot.webp" alt="Bulk URLs batch rows" /><br/>
      <sub>Bulk URLs batch rows</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/km/Profile-editor-screenshot.webp" alt="Profile editor & filename tokens" /><br/>
      <sub>Profile editor & filename tokens</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/km/Explore-screenshot.webp" alt="Explore sign-in safety guidance" /><br/>
      <sub>Explore sign-in safety guidance</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/km/8K-HDR-video-screenshot.webp" alt="8K HDR & codec selection" /><br/>
      <sub>8K HDR & codec selection</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/km/Multi-lang-audio-support-screenshot.webp" alt="Multi-language audio tracks" /><br/>
      <sub>Multi-language audio tracks</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/km/Part-of-video-screenshot.webp" alt="Range slider & chapter clips" /><br/>
      <sub>Range slider & chapter clips</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="../../build/screenshots/km/Per-item-playlist-profiles-screenshot.webp" alt="Per-item playlist profile overrides" /><br/>
      <sub>Per-item playlist profile overrides</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="../../build/screenshots/km/Themes-screenshot.webp" alt="Dark & Light themes" /><br/>
      <sub>Dark & Light themes</sub>
    </td>
  </tr>
</table>

</details>

## <a id="what-it-can-fetch"></a>What it can fetch

| 🎬 Picture and sound | 🎯 Choosing what to take | 📁 Where it goes |
| :--- | :--- | :--- |
| • Up to **8K (4320p) / 4K HDR10** at 60 fps or compact 480p–720p<br/>• **Best picture (AV1 · VP9)** or **Smart TV (MP4 · H.264)**<br/>• Skips YouTube **AI-upscaled** streams by default<br/>• Compatible stereo, **Surround / Dolby** audio & multi-language tracks<br/>• **Audio only** (kept as-is or MP3, M4A, Opus, WAV, FLAC) & subtitles only | • Single videos, Mixes, playlists, channels & live streams<br/>• Pick ranges (e.g., `1–10`), chapters, frame-exact trims or specific tracks<br/>• **Assign different profiles per playlist item**<br/>• **SponsorBlock** — mark as chapters or cut 7 segment categories<br/>• Embed chapters, metadata, cover art & `.m3u` playlists | • Global destination or per-profile folder overrides<br/>• Automatic profile & playlist subfolders with `.m3u` lists<br/>• **14 filename tokens** (`{title}`, `{uploader}`, `{id}`, `{date}`, `{resolution}`, `{playlist_index}`…)<br/>• Use `/` in templates to auto-sort into nested folders<br/>• Gentle request pacing & speed caps to prevent rate-limits |

## <a id="sites"></a>Sites

Creelbox downloads from **YouTube** and **2,000+ other video, audio, and broadcast sites** — including Vimeo, Twitch, SoundCloud, Bandcamp, Reddit, Dailymotion, and PeerTube. Powered by runtime-managed `yt-dlp` and `FFmpeg` engines that update automatically inside the app with zero command-line setup.

## <a id="install"></a>📥 ដំឡើង និងបើកលើកដំបូង

**តម្រូវការ៖** Windows 10/11 · macOS 13+ (Intel ឬ Apple Silicon) · Linux (AppImage, Flatpak ឬ tar.gz)។

| វេទិកា | ទាញយកផ្ទាល់ | Notes |
| :--- | :--- | :--- |
| **Windows** | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) | Standard NSIS installer (`Setup.exe`) or zero-install Portable (`.exe`). |
| **macOS** | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) | Drag to `Applications` (Apple Silicon & Intel), or install via Homebrew cask. |
| **Linux** | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) | AppImage (`chmod +x`), Flatpak bundle, or portable `.tar.gz` archive. |
| **Verify** | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) | [**ឯកសារចេញផ្សាយទាំងអស់ →**](https://github.com/MFayizE/Creelbox/releases/latest) |

<details>
<summary><strong>Homebrew & one-line shell installer commands</strong></summary>

<br/>

```bash
# macOS (Homebrew)
brew install --cask MFayizE/creelbox/creelbox

# Linux — AppImage
curl -fsSL https://raw.githubusercontent.com/MFayizE/Creelbox/main/scripts/install.sh | sh -s -- --appimage

# Linux — Flatpak
curl -fsSL https://raw.githubusercontent.com/MFayizE/Creelbox/main/scripts/install.sh | sh -s -- --flatpak
```

Build មានតែ x86_64 ប៉ុណ្ណោះ។ គ្មាន `curl`? ប្តូរ `curl -fsSL` ទៅ `wget -qO-`។

</details>

<details>
<summary><strong><a id="windows-first-launch"></a>ការបើកលើកដំបូងលើ Windows</strong></summary>

<br/>

នៅពេលបើកលើកដំបូង អ្នកអាចឃើញ **"Windows protected your PC"** ឬ **"Unknown publisher."** វាអនុវត្តចំពោះទាំង `Creelbox-win-x64-Setup.exe` និង `Creelbox-win-x64-Portable.exe`។ Creelbox ឥតគិតថ្លៃ និងកូដចំហ ហើយ build Windows មិនត្រូវបានចុះហត្ថលេខាកូដជាមួយវិញ្ញាបនបត្របង់ប្រាក់ទេ នោះហើយជាមូលហេតុដែល SmartScreen សម្គាល់ពួកវា។ វា **មិនមែន** មានន័យដោយស្វ័យប្រវត្តិថា Creelbox មិនមានសុវត្ថិភាពនោះទេ។ ដើម្បីបន្ត៖

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="ប្រអប់ SmartScreen "Windows protected your PC" ជាមួយតំណ "More info" ដែលបានបន្លិច" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="ប្រអប់ SmartScreen បន្ទាប់ពីពង្រីក More info បង្ហាញប៊ូតុង "Run anyway"" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>ការបើកលើកដំបូងលើ macOS</strong></summary>

<br/>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>ការបើកលើកដំបូងលើ Linux</strong></summary>

<br/>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>ឯកជនភាព

> [!TIP]
> **Local-first by design.** Creelbox has no user accounts, no ads, and no tracking. Your downloads, profiles, and Explore browser sessions stay strictly on your own machine.

- **Nothing leaves without asking.** The only traffic Creelbox makes by default is to the sites you point it at, and to GitHub for its own updates and runtime `yt-dlp` / `FFmpeg` tools.
- **Optional anonymous heartbeat (off by default):** If enabled under *Settings → Behaviour*, sends a daily ping with only app version, install channel, OS, language, country, and engine setup health — **never IDs, URLs, video titles, or filenames**.
- **Sign-ins stay partitioned.** Sessions in Explore live in an isolated browser profile on disk; Creelbox never reads, copies, or uploads them.
- **Your library is plain files.** Queue state and profiles sit in your user data folder; delete them and Creelbox forgets. *Save diagnostics* strips your OS username/path before bundling logs.

> [!WARNING]
> **Account notice when using Cookies / Explore sign-in:** Sites like YouTube may flag — and sometimes restrict — accounts whose cookies are used by download tools. If you sign in inside Explore for private or age-restricted videos, use a secondary account when possible.

## <a id="questions"></a>សំណួរញឹកញាប់

<details><summary><strong>តើវានឹងបន្តដំណើរការនៅពេល YouTube ផ្លាស់ប្តូរអ្វីមួយទេ?</strong></summary>

<br/>yt-dlp ត្រូវបានធ្វើបច្ចុប្បន្នភាពដោយស្វ័យប្រវត្តិនៅពេលបើក ហើយ Creelbox ចេញការជួសជុលយ៉ាងឆាប់រហ័សនៅពេល YouTube ផ្លាស់ប្តូរអ្វីមួយ។ នៅពេលការទាញយកត្រូវការការចូលគណនី Creelbox ប្រើការចូលគណនី រកមើល របស់អ្នកប្រសិនបើអ្នកបានចូលគណនីនៅទីនោះ ហើយ cookies ពីឯកសារ ឬកម្មវិធីរុករករបស់អ្នកមាននៅក្នុងការកំណត់ cookie។

</details>

<details><summary><strong>តើ Creelbox មានជាភាសាអ្វីខ្លះ?</strong></summary>

<br/>50 ភាសា ភ្លាមៗ៖ Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文។ Creelbox រកឃើញភាសាប្រព័ន្ធប្រតិបត្តិការរបស់អ្នកដោយស្វ័យប្រវត្តិនៅពេលបើកលើកដំបូង ហើយអ្នកអាចប្តូរបានគ្រប់ពេលពីផ្ទាំងជ្រើសរើសភាសាក្នុងរបារឧបករណ៍។ Runtime locale JSON ស្ថិតនៅក្នុង src/shared/i18n/locales/ ហើយកាតាឡុក PO សម្រាប់អ្នកបកប្រែស្ថិតនៅក្នុង i18n/locales/ — បើក PR នៅលើ GitHub ដើម្បីចូលរួមចំណែក។

</details>

<details><summary><strong>តើខ្ញុំអាចទាញយកវីដេអូគុណភាពអ្វីខ្លះ?</strong></summary>

<br/>អ្វីដែល YouTube ផ្តល់៖ 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p បូកនឹងតែសំឡេង។ ស្ទ្រីម 60 fps និង HDR ត្រូវបានរក្សាដដែល ហើយការទាញយកជាជំហានៗអនុញ្ញាតឱ្យអ្នកជ្រើស AV1, VP9 ឬ H.264 នៅគុណភាពបង្ហាញនីមួយៗ។

</details>

<details><summary><strong>តើវាពិតជាឥតគិតថ្លៃមែនទេ?</strong></summary>

<br/>បាទ/ចាស — អាជ្ញាប័ណ្ណ GPLv3 គ្មានកម្រិតពិសេសបង់ប្រាក់ គ្មានការរឹតបន្តឹងមុខងារ។

</details>

<details><summary><strong>តើខ្ញុំអាចដកតែសំឡេងជា MP3 បានទេ?</strong></summary>

<br/>បាទ/ចាស។ ជ្រើសរើស *តែសំឡេង* ក្នុងម៉ឺនុយទម្រង់ ហើយជ្រើសរើស MP3, M4A/AAC, Opus ឬ WAV។

</details>

<details><summary><strong>តើខ្ញុំទាញយកវីដេអូដែលត្រូវការគណនី YouTube យ៉ាងដូចម្តេច?</strong></summary>

<br/>ចូលគណនីម្តងក្នុងផ្ទាំង រកមើល។ បន្ទាប់មក Creelbox អាចទាញយកវីដេអូដែលគណនីរបស់អ្នកអាចមើលបាន គឺវីដេអូឯកជនរបស់អ្នក វីដេអូកំណត់អាយុប្រសិនបើគណនីបានផ្ទៀងផ្ទាត់អាយុ និងបញ្ជី «មើលពេលក្រោយ» និង «វីដេអូដែលអ្នកចូលចិត្ត» របស់អ្នក។ វាប្រើការចូលគណនីតែនៅពេលការទាញយកបរាជ័យក្នុងរបៀបដែលគណនីអាចជួសជុលបាន; អ្វីៗផ្សេងទៀតទាញយកដូចមុន។ នេះគឺជាជម្រើស **ការចូលគណនី រកមើល** ដែលរាយបញ្ជីមុនគេ ហើយសម្គាល់ថា ណែនាំ ក្នុងការកំណត់ cookie ហើយ Creelbox ជ្រើសរើសវាជូនអ្នកនៅលើកដំបូងដែលអ្នកបើក រកមើល។ wiki របស់ yt-dlp កត់សម្គាល់ថា [ស្វ័យប្រវត្តិកម្មដែលបានចូលគណនីអាចធ្វើឱ្យគណនី Google ត្រូវបានសម្គាល់](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies) ដូច្នេះគណនីបន្ទាប់បន្សំជាជម្រើសដែលមានសុវត្ថិភាពជាង។

</details>

<details><summary><strong>តើខ្ញុំត្រូវដំឡើងអ្វីផ្សេងទៀតទេ?</strong></summary>

<br/>ទេ។ yt-dlp, ffmpeg និង ffprobe ត្រូវបានទាញយកដោយស្វ័យប្រវត្តិនៅពេលបើកលើកដំបូង ហើយរក្សាទុកក្នុងម៉ាស៊ីនរបស់អ្នក។ បន្ទាប់ពីនោះ មិនត្រូវការការរៀបចំបន្ថែមទេ។

</details>

<details><summary><strong>តើខ្ញុំអាចទាញយកបញ្ជីចាក់ ឬប៉ុស្តិ៍ទាំងមូលបានទេ?</strong></summary>

<br/>បាទ/ចាស — ទាំងពីរ។ បិទភ្ជាប់ URL បញ្ជីចាក់ ឬ URL ប៉ុស្តិ៍ (ឧ. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); ជ្រើសរើសចំនួនធាតុដែលត្រូវស្កេន បន្ទាប់មកដាក់បញ្ជីទាំងមូលក្នុងជួរ ឬជ្រើសរើសវីដេអូជាក់លាក់។ តម្រងចន្លោះកាលបរិច្ឆេទនឹងមកដល់ឆាប់ៗនេះ។

</details>

## <a id="when-something-goes-wrong"></a>When something goes wrong

1. **Inspect the row log:** On the *Downloads* screen, select the failed item and open the **Logs** tab in the right-hand inspector to see the exact engine message.
2. **Save a diagnostics file:** Go to *Settings → Behaviour → Save diagnostics* to bundle versions and recent logs with your user folder path stripped.
3. **Open an issue:** Attach that bundle on [GitHub Issues](https://github.com/MFayizE/Creelbox/issues) so we can reproduce and fix it quickly.

<details>
<summary><strong>Launch from terminal for verbose startup logs (<code>--enable-logging --v=1</code>)</strong></summary>

<br/>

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

Attach the generated file or terminal output to your issue report.

</details>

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

Bug reports, translations (50 languages), UI polish, and pull requests are welcome. Read [`CONTRIBUTING.md`](../../CONTRIBUTING.md) for conventional commits, changelog fragments, English-only PR rules, and required checks, and [`AGENTS.md`](../../AGENTS.md) for codebase architecture.

## <a id="terms-of-use"></a><a id="licence"></a>លក្ខខណ្ឌប្រើប្រាស់

Creelbox គឺជាឧបករណ៍សម្រាប់ការប្រើប្រាស់ផ្ទាល់ខ្លួន និងឯកជនតែប៉ុណ្ណោះ។ អ្នកទទួលខុសត្រូវតែម្នាក់ឯងក្នុងការធានាថាការទាញយករបស់អ្នកអនុលោមតាម [លក្ខខណ្ឌសេវាកម្ម](https://www.youtube.com/t/terms) របស់ YouTube និងច្បាប់រក្សាសិទ្ធិនៃយុត្តាធិការរបស់អ្នក។ កុំប្រើ Creelbox ដើម្បីទាញយក ផលិតឡើងវិញ ឬចែកចាយមាតិកាដែលអ្នកមិនមានសិទ្ធិប្រើ។ អ្នកអភិវឌ្ឍមិនទទួលខុសត្រូវចំពោះការប្រើប្រាស់ខុសណាមួយឡើយ។

Released under the [**GNU General Public License v3.0 or later (GPLv3)**](../../LICENSE) — free, open source, and yours to keep. Creelbox began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices stay in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../brand/logo/monogram-reversed.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../brand/logo/monogram-primary.svg">
  <img alt="Creelbox" src="../../brand/logo/monogram-primary.svg" width="38" height="25">
</picture>

អាជ្ញាប័ណ្ណ GPLv3 · បង្កើតដោយយកចិត្តទុកដាក់ដោយ <a href="https://github.com/MFayizE">@MFayizE</a> · <a href="#top">↑ Back to top</a>

<sub>ធ្វើបច្ចុប្បន្នភាពចុងក្រោយ៖ 2026-12-14។</sub>

</div>
