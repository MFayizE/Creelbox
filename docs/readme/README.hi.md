<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../brand/logo/wordmark-reversed.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../brand/logo/wordmark-primary.svg">
  <img alt="Creelbox" src="../../brand/logo/wordmark-primary.svg" height="58">
</picture>

बिल्ट-इन ब्राउज़र के साथ YouTube और 2000+ साइटों के लिए मुफ़्त, ओपन-सोर्स डाउनलोडर। Windows, macOS और Linux के लिए।

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[![रिलीज़](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![बिल्ड](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Platforms](https://img.shields.io/badge/platforms-Windows%20%7C%20macOS%20%7C%20Linux-A7FF00?labelColor=071B18) [![लाइसेंस](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18)](../../LICENSE) ![भाषाएँ](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

[**↓ Creelbox इंस्टॉल करें**](#install) &nbsp;·&nbsp; [Explore the screens](#the-four-screens) &nbsp;·&nbsp; [Build from source](#under-the-hood) &nbsp;·&nbsp; [Report an issue](https://github.com/MFayizE/Creelbox/issues)

<img src="../../build/banners/hi-023c71856c.jpg" alt="लिंक पेस्ट करें, या बस ब्राउज़ करें। Creelbox की यूआरएल स्क्रीन और अंतर्निहित ब्राउज़र, जिसमें एक डाउनलोड चल रहा है।" width="1200" />

[3 Ways to Pull](#three-ways-to-start-a-download) · [The 4 Screens](#the-four-screens) · [What It Fetches](#what-it-can-fetch) · [2,000+ Sites](#sites) · [Install](#install) · [Privacy](#privacy) · [FAQ](#questions) · [Build](#under-the-hood)

</div>

<details>
<summary>🌐 Read this README in 50 languages</summary>

<br/>

[Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · **हिन्दी** · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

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
      <img src="../../build/screenshots/hi/Main-screenshot.webp" alt="Creelbox — URL stream deck with link ready to download" />
    </td>
    <td width="50%" valign="top">
      <h3>2. Explore — Built-in live browser</h3>
      <p>A real browser with live tabs: leave a tab and return to find it still scrolled and playing. Sign in once here to fetch private or member videos with no cookie file to export, plus a stream detector for the current page.</p>
      <img src="../../build/screenshots/hi/Explore-browsing-screenshot.webp" alt="Creelbox — Explore built-in browser" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>3. Downloads — Queue & inspector</h3>
      <p>Everything in flight and finished, as a sortable/searchable table or spacious cards. Filter by status, type, or site; batch-act on ticked rows; inspect written files, paths, and raw logs in the side panel.</p>
      <img src="../../build/screenshots/hi/Downloading-in-parallel-screenshot.webp" alt="Creelbox — Downloads queue and live inspector" />
    </td>
    <td width="50%" valign="top">
      <h3>4. Profiles — Saved download recipes</h3>
      <p>A profile is a saved answer to <em>"how should this be downloaded?"</em> — resolution, codec, subtitles, SponsorBlock, folder, and filename. Pin up to 5 to the URL Quick Bar or assign per playlist item.</p>
      <img src="../../build/screenshots/hi/Download-profiles-screenshot.webp" alt="Creelbox — Download Profiles studio" />
    </td>
  </tr>
</table>

<details>
<summary>📸 More screenshots — Bulk URLs, Profile editor, Explore sign-in, 8K HDR, Trimming & Themes</summary>

<br/>

<table>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/hi/Bulk-urls-mode-screenshot.webp" alt="Bulk URLs batch rows" /><br/>
      <sub>Bulk URLs batch rows</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/hi/Profile-editor-screenshot.webp" alt="Profile editor & filename tokens" /><br/>
      <sub>Profile editor & filename tokens</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/hi/Explore-screenshot.webp" alt="Explore sign-in safety guidance" /><br/>
      <sub>Explore sign-in safety guidance</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/hi/8K-HDR-video-screenshot.webp" alt="8K HDR & codec selection" /><br/>
      <sub>8K HDR & codec selection</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/hi/Multi-lang-audio-support-screenshot.webp" alt="Multi-language audio tracks" /><br/>
      <sub>Multi-language audio tracks</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/hi/Part-of-video-screenshot.webp" alt="Range slider & chapter clips" /><br/>
      <sub>Range slider & chapter clips</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="../../build/screenshots/hi/Per-item-playlist-profiles-screenshot.webp" alt="Per-item playlist profile overrides" /><br/>
      <sub>Per-item playlist profile overrides</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="../../build/screenshots/hi/Themes-screenshot.webp" alt="Dark & Light themes" /><br/>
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

## <a id="install"></a>📥 इंस्टॉल और पहला लॉन्च

**आवश्यकताएँ:** Windows 10/11 · macOS 13+ (Intel या Apple Silicon) · Linux (AppImage, Flatpak या tar.gz)।

| प्लेटफ़ॉर्म | फ़ॉर्मैट | Notes |
| :--- | :--- | :--- |
| **Windows** | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) | Standard NSIS installer (`Setup.exe`) or zero-install Portable (`.exe`). |
| **macOS** | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) | Drag to `Applications` (Apple Silicon & Intel), or install via Homebrew cask. |
| **Linux** | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) | AppImage (`chmod +x`), Flatpak bundle, or portable `.tar.gz` archive. |
| **Verify** | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) | [**नवीनतम रिलीज़ लें →**](https://github.com/MFayizE/Creelbox/releases/latest) |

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

बिल्ड केवल x86_64 के लिए हैं। `curl` नहीं है? `curl -fsSL` की जगह `wget -qO-` उपयोग करें।

</details>

<details>
<summary><strong><a id="windows-first-launch"></a>Windows पहला लॉन्च</strong></summary>

<br/>

पहले लॉन्च पर आप **"Windows protected your PC"** या **"Unknown publisher."** देख सकते हैं। यह `Creelbox-win-x64-Setup.exe` और `Creelbox-win-x64-Portable.exe` दोनों पर लागू होता है। Creelbox मुफ़्त और ओपन-सोर्स है और Windows बिल्ड पेड सर्टिफ़िकेट से कोड-साइन नहीं हैं, इसीलिए SmartScreen फ़्लैग करता है। इसका **अपने आप** यह मतलब नहीं कि Creelbox असुरक्षित है। जारी रखने के लिए:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="SmartScreen "Windows protected your PC" डायलॉग जिसमें "More info" लिंक हाइलाइट है" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="More info खुलने के बाद SmartScreen डायलॉग, जिसमें "Run anyway" बटन दिख रहा है" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>macOS पहला लॉन्च</strong></summary>

<br/>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Linux पहला लॉन्च</strong></summary>

<br/>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>प्राइवेसी

> [!TIP]
> **Local-first by design.** Creelbox has no user accounts, no ads, and no tracking. Your downloads, profiles, and Explore browser sessions stay strictly on your own machine.

- **Nothing leaves without asking.** The only traffic Creelbox makes by default is to the sites you point it at, and to GitHub for its own updates and runtime `yt-dlp` / `FFmpeg` tools.
- **Optional anonymous heartbeat (off by default):** If enabled under *Settings → Behaviour*, sends a daily ping with only app version, install channel, OS, language, country, and engine setup health — **never IDs, URLs, video titles, or filenames**.
- **Sign-ins stay partitioned.** Sessions in Explore live in an isolated browser profile on disk; Creelbox never reads, copies, or uploads them.
- **Your library is plain files.** Queue state and profiles sit in your user data folder; delete them and Creelbox forgets. *Save diagnostics* strips your OS username/path before bundling logs.

> [!WARNING]
> **Account notice when using Cookies / Explore sign-in:** Sites like YouTube may flag — and sometimes restrict — accounts whose cookies are used by download tools. If you sign in inside Explore for private or age-restricted videos, use a secondary account when possible.

## <a id="questions"></a>अक्सर पूछे जाने वाले प्रश्न

<details><summary><strong>जब YouTube कुछ बदले तो क्या यह काम करता रहेगा?</strong></summary>

<br/>yt-dlp लॉन्च पर अपने आप अपडेट हो जाता है, और जब YouTube कुछ बदलता है तो Creelbox तुरंत फ़िक्स जारी कर देता है। जब किसी डाउनलोड के लिए साइन-इन चाहिए, तो अगर आपने Explore में साइन इन किया है तो Creelbox आपका Explore साइन-इन इस्तेमाल करता है, और कुकी सेटिंग्स में फ़ाइल या ब्राउज़र से कुकी भी उपलब्ध हैं।

</details>

<details><summary><strong>Creelbox किन भाषाओं में उपलब्ध है?</strong></summary>

<br/>शुरू से उपलब्ध 50 भाषाएँ: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文। Creelbox पहली बार चालू होने पर आपके ऑपरेटिंग सिस्टम की भाषा अपने आप पहचानता है, और आप टूलबार के भाषा पिकर से किसी भी समय भाषा बदल सकते हैं। Runtime locale JSON src/shared/i18n/locales/ में रहता है, और अनुवादकों के PO catalog i18n/locales/ में रहते हैं — योगदान देने के लिए GitHub पर PR खोलें।

</details>

<details><summary><strong>मैं किन वीडियो क्वालिटी में डाउनलोड कर सकता हूँ?</strong></summary>

<br/>जो भी YouTube देता है: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, और ऑडियो-only। 60 fps और HDR स्ट्रीम जैसे हैं वैसे ही रहते हैं, और चरण-दर-चरण डाउनलोड में आप हर रेज़ोल्यूशन पर AV1, VP9 या H.264 चुन सकते हैं।

</details>

<details><summary><strong>क्या यह सच में मुफ़्त है?</strong></summary>

<br/>हाँ — GPLv3 लाइसेंस, कोई प्रीमियम टियर नहीं, कोई फ़ीचर गेटिंग नहीं।

</details>

<details><summary><strong>क्या मैं सिर्फ़ ऑडियो MP3 में निकाल सकता हूँ?</strong></summary>

<br/>हाँ। format menu में *सिर्फ ऑडियो* चुनें और फिर MP3, M4A/AAC, Opus या WAV चुनें।

</details>

<details><summary><strong>जिन वीडियो के लिए YouTube अकाउंट चाहिए, उन्हें मैं कैसे डाउनलोड करूँ?</strong></summary>

<br/>Explore टैब में एक बार साइन इन करें। इसके बाद Creelbox वे वीडियो डाउनलोड कर सकता है जिन्हें आपका अकाउंट देख सकता है: आपके प्राइवेट वीडियो, आयु-सत्यापित अकाउंट हो तो आयु-प्रतिबंधित वीडियो, और आपकी Watch Later व Liked सूचियाँ। यह साइन-इन तभी इस्तेमाल होता है जब कोई डाउनलोड ऐसी वजह से फ़ेल हो जिसे अकाउंट ठीक कर सकता है; बाकी सब पहले की तरह डाउनलोड होता है। यही कुकी सेटिंग्स में **Explore साइन-इन** विकल्प है, जो सबसे ऊपर और "अनुशंसित" के रूप में चिह्नित है, और Explore पहली बार खोलने पर Creelbox इसे आपके लिए चुन लेता है। yt-dlp की wiki बताती है कि [साइन-इन के साथ ऑटोमेशन एक Google अकाउंट को फ़्लैग कर सकता है](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), इसलिए सेकेंडरी अकाउंट सुरक्षित विकल्प है।

</details>

<details><summary><strong>क्या मुझे कुछ और इंस्टॉल करना होगा?</strong></summary>

<br/>नहीं। yt-dlp, ffmpeg और ffprobe पहले लॉन्च पर अपने आप डाउनलोड होकर आपकी मशीन पर कैश हो जाते हैं। उसके बाद कोई अतिरिक्त सेटअप ज़रूरी नहीं।

</details>

<details><summary><strong>क्या मैं प्लेलिस्ट या पूरे चैनल डाउनलोड कर सकता हूँ?</strong></summary>

<br/>हाँ — दोनों। playlist या channel URL paste करें (जैसे `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); कितनी entries scan करनी हैं चुनें, फिर पूरी list queue करें या specific videos चुनें। date-range filters जल्द आ रहे हैं।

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

## <a id="under-the-hood"></a>बनाया गया

<details>
<summary><strong>Stack</strong></summary>

- **Electron** — क्रॉस-प्लेटफ़ॉर्म डेस्कटॉप शेल
- **React 19** + **TypeScript** — UI
- **Tailwind CSS v4** — स्टाइलिंग
- **Zustand** — स्टेट मैनेजमेंट
- **yt-dlp** + **ffmpeg** — डाउनलोड और मक्स इंजन (दोनों रनटाइम पर फ़ेच होते हैं: yt-dlp अप-टू-डेट रखा जाता है, ffmpeg/ffprobe एक बार इंस्टॉल होकर अपडेट के बाद भी बने रहते हैं)
- **Vite** + **electron-vite** — बिल्ड टूलिंग
- **Vitest** + **Playwright** — यूनिट और एंड-टू-एंड टेस्ट

</details>

<details>
<summary><strong>सोर्स से बिल्ड करें</strong></summary>

### सभी प्लेटफ़ॉर्म के लिए आवश्यकताएँ

| टूल    | वर्शन   | इंस्टॉल |
| ------- | ------- | ------- |
| Git     | कोई भी  | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` या `.node-version` |
| Bun     | 1.4.2  | `mise install` या `package.json` `packageManager` |

सुझाव: `mise` इंस्टॉल करें, फिर checkout में `mise install` चलाएँ। mise के बिना, `bun run bootstrap` से पहले `.node-version` से Node.js और `package.json` से Bun मैन्युअली सक्रिय करें।

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

नेटिव rebuilds के लिए Visual Studio Build Tools और Python की ज़रूरत पड़ सकती है।

### macOS

```bash
brew install mise
xcode-select --install
```

क्लोन करने के बाद checkout में `mise trust && mise install` चलाएँ। अगर आपका shell पहले से `fnm`, `nvm`, या Homebrew Bun इस्तेमाल करता है, तो `~/.zshrc` में mise सक्रिय करें ताकि Creelbox Node.js 24.21.0 और Bun 1.4.2 इस्तेमाल करे:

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

# build और Electron रनटाइम डिपेंडेंसी
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# E2E टेस्ट के लिए ही (Electron को डिस्प्ले चाहिए)
sudo apt install -y xvfb
```

### क्लोन करें और चलाएँ

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # सुझाया गया; pinned tools मैन्युअली सक्रिय हों तो छोड़ दें
bun run bootstrap
bun run doctor
bun run dev            # Vite renderer के साथ Electron app
```

### डिस्ट्रीब्यूटेबल बिल्ड करें

```bash
bun run build        # टाइपचेक + कम्पाइल
bun run dist         # वर्तमान OS के लिए पैकेज
bun run dist:win     # supported host पर Windows targets पैकेज करें
```

> `bun run bootstrap` dependencies इंस्टॉल करता है, Electron app dependencies को rebuild करता है, Electron सत्यापित करता है, development के लिए embedded ffmpeg/ffprobe तैयार करता है, और Playwright Chromium इंस्टॉल करता है। Release builds में yt-dlp, ffmpeg और ffprobe runtime पर app data folder में manage होते हैं; इनमें से कोई भी installer के अंदर नहीं आता।

</details>

## <a id="contributing"></a>Contributing

Bug reports, translations (50 languages), UI polish, and pull requests are welcome. Read [`CONTRIBUTING.md`](../../CONTRIBUTING.md) for conventional commits, changelog fragments, English-only PR rules, and required checks, and [`AGENTS.md`](../../AGENTS.md) for codebase architecture.

## <a id="terms-of-use"></a><a id="licence"></a>उपयोग की शर्तें

Creelbox केवल पर्सनल, प्राइवेट इस्तेमाल के लिए एक टूल है। यह सुनिश्चित करना कि आपके डाउनलोड YouTube की [Terms of Service](https://www.youtube.com/t/terms) और आपके अधिकार-क्षेत्र के कॉपीराइट क़ानूनों का पालन करते हैं — यह पूरी तरह आपकी ज़िम्मेदारी है। ऐसी सामग्री डाउनलोड, पुनरुत्पादित या वितरित करने के लिए Creelbox का उपयोग न करें जिसका उपयोग करने का अधिकार आपके पास नहीं है। डेवलपर किसी भी दुरुपयोग के लिए उत्तरदायी नहीं हैं।

Released under the [**GNU General Public License v3.0 or later (GPLv3)**](../../LICENSE) — free, open source, and yours to keep. Creelbox began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices stay in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../brand/logo/monogram-reversed.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../brand/logo/monogram-primary.svg">
  <img alt="Creelbox" src="../../brand/logo/monogram-primary.svg" width="38" height="25">
</picture>

GPLv3 लाइसेंस · <a href="https://github.com/MFayizE">@MFayizE</a> द्वारा प्यार से बनाया गया · <a href="#top">↑ Back to top</a>

<sub>अंतिम अपडेट: 2026-12-14।</sub>

</div>
