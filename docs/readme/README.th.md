<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../brand/logo/wordmark-reversed.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../brand/logo/wordmark-primary.svg">
  <img alt="Creelbox" src="../../brand/logo/wordmark-primary.svg" height="58">
</picture>

โปรแกรมดาวน์โหลดฟรีและโอเพนซอร์สสำหรับ YouTube และเว็บไซต์กว่า 2000 แห่ง พร้อมเบราว์เซอร์ในตัว สำหรับ Windows, macOS และ Linux

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[![รุ่น](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![บิลด์](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Platforms](https://img.shields.io/badge/platforms-Windows%20%7C%20macOS%20%7C%20Linux-A7FF00?labelColor=071B18) [![สัญญาอนุญาต](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18)](../../LICENSE) ![ภาษา](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

[**↓ ติดตั้ง Creelbox**](#install) &nbsp;·&nbsp; [Explore the screens](#the-four-screens) &nbsp;·&nbsp; [Build from source](#under-the-hood) &nbsp;·&nbsp; [Report an issue](https://github.com/MFayizE/Creelbox/issues)

<img src="../../build/banners/th-b7f19dcd08.jpg" alt="วางลิงก์ หรือเพียงแค่เรียกดู หน้าจอ URL และเบราว์เซอร์ในตัวของ Creelbox ขณะกำลังดาวน์โหลด" width="1200" />

[3 Ways to Pull](#three-ways-to-start-a-download) · [The 4 Screens](#the-four-screens) · [What It Fetches](#what-it-can-fetch) · [2,000+ Sites](#sites) · [Install](#install) · [Privacy](#privacy) · [FAQ](#questions) · [Build](#under-the-hood)

</div>

<details>
<summary>🌐 Read this README in 50 languages</summary>

<br/>

[Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · **ไทย** · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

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
      <img src="../../build/screenshots/th/Main-screenshot.webp" alt="Creelbox — URL stream deck with link ready to download" />
    </td>
    <td width="50%" valign="top">
      <h3>2. Explore — Built-in live browser</h3>
      <p>A real browser with live tabs: leave a tab and return to find it still scrolled and playing. Sign in once here to fetch private or member videos with no cookie file to export, plus a stream detector for the current page.</p>
      <img src="../../build/screenshots/th/Explore-browsing-screenshot.webp" alt="Creelbox — Explore built-in browser" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>3. Downloads — Queue & inspector</h3>
      <p>Everything in flight and finished, as a sortable/searchable table or spacious cards. Filter by status, type, or site; batch-act on ticked rows; inspect written files, paths, and raw logs in the side panel.</p>
      <img src="../../build/screenshots/th/Downloading-in-parallel-screenshot.webp" alt="Creelbox — Downloads queue and live inspector" />
    </td>
    <td width="50%" valign="top">
      <h3>4. Profiles — Saved download recipes</h3>
      <p>A profile is a saved answer to <em>"how should this be downloaded?"</em> — resolution, codec, subtitles, SponsorBlock, folder, and filename. Pin up to 5 to the URL Quick Bar or assign per playlist item.</p>
      <img src="../../build/screenshots/th/Download-profiles-screenshot.webp" alt="Creelbox — Download Profiles studio" />
    </td>
  </tr>
</table>

<details>
<summary>📸 More screenshots — Bulk URLs, Profile editor, Explore sign-in, 8K HDR, Trimming & Themes</summary>

<br/>

<table>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/th/Bulk-urls-mode-screenshot.webp" alt="Bulk URLs batch rows" /><br/>
      <sub>Bulk URLs batch rows</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/th/Profile-editor-screenshot.webp" alt="Profile editor & filename tokens" /><br/>
      <sub>Profile editor & filename tokens</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/th/Explore-screenshot.webp" alt="Explore sign-in safety guidance" /><br/>
      <sub>Explore sign-in safety guidance</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/th/8K-HDR-video-screenshot.webp" alt="8K HDR & codec selection" /><br/>
      <sub>8K HDR & codec selection</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/th/Multi-lang-audio-support-screenshot.webp" alt="Multi-language audio tracks" /><br/>
      <sub>Multi-language audio tracks</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/th/Part-of-video-screenshot.webp" alt="Range slider & chapter clips" /><br/>
      <sub>Range slider & chapter clips</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="../../build/screenshots/th/Per-item-playlist-profiles-screenshot.webp" alt="Per-item playlist profile overrides" /><br/>
      <sub>Per-item playlist profile overrides</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="../../build/screenshots/th/Themes-screenshot.webp" alt="Dark & Light themes" /><br/>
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

## <a id="install"></a>📥 การติดตั้งและเปิดใช้ครั้งแรก

**ข้อกำหนด:** Windows 10/11 · macOS 13+ (Intel หรือ Apple Silicon) · Linux (AppImage, Flatpak หรือ tar.gz)

| แพลตฟอร์ม | ดาวน์โหลดโดยตรง | Notes |
| :--- | :--- | :--- |
| **Windows** | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) | Standard NSIS installer (`Setup.exe`) or zero-install Portable (`.exe`). |
| **macOS** | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) | Drag to `Applications` (Apple Silicon & Intel), or install via Homebrew cask. |
| **Linux** | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) | AppImage (`chmod +x`), Flatpak bundle, or portable `.tar.gz` archive. |
| **Verify** | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) | [**ไฟล์ทั้งหมดของรุ่น →**](https://github.com/MFayizE/Creelbox/releases/latest) |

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

บิลด์มีเฉพาะ x86_64 ไม่มี `curl` ใช่ไหม เปลี่ยน `curl -fsSL` เป็น `wget -qO-`

</details>

<details>
<summary><strong><a id="windows-first-launch"></a>การเปิดครั้งแรกบน Windows</strong></summary>

<br/>

เมื่อเปิดครั้งแรก คุณอาจเห็น **"Windows protected your PC"** หรือ **"Unknown publisher"** ทั้ง `Creelbox-win-x64-Setup.exe` และ `Creelbox-win-x64-Portable.exe` เป็นเช่นนี้ Creelbox ฟรีและโอเพนซอร์ส แต่บิลด์ Windows ไม่ได้ลงนามด้วยใบรับรองแบบชำระเงิน SmartScreen จึงแจ้งเตือน ซึ่ง **ไม่ได้** หมายความว่า Creelbox ไม่ปลอดภัยโดยอัตโนมัติ หากต้องการดำเนินการต่อ:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="กล่อง SmartScreen ข้อความ Windows protected your PC ที่เน้นลิงก์ More info" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="กล่อง SmartScreen หลังขยายข้อมูล แสดงปุ่ม Run anyway" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>การเปิดครั้งแรกบน macOS</strong></summary>

<br/>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>การเปิดครั้งแรกบน Linux</strong></summary>

<br/>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>ความเป็นส่วนตัว

> [!TIP]
> **Local-first by design.** Creelbox has no user accounts, no ads, and no tracking. Your downloads, profiles, and Explore browser sessions stay strictly on your own machine.

- **Nothing leaves without asking.** The only traffic Creelbox makes by default is to the sites you point it at, and to GitHub for its own updates and runtime `yt-dlp` / `FFmpeg` tools.
- **Optional anonymous heartbeat (off by default):** If enabled under *Settings → Behaviour*, sends a daily ping with only app version, install channel, OS, language, country, and engine setup health — **never IDs, URLs, video titles, or filenames**.
- **Sign-ins stay partitioned.** Sessions in Explore live in an isolated browser profile on disk; Creelbox never reads, copies, or uploads them.
- **Your library is plain files.** Queue state and profiles sit in your user data folder; delete them and Creelbox forgets. *Save diagnostics* strips your OS username/path before bundling logs.

> [!WARNING]
> **Account notice when using Cookies / Explore sign-in:** Sites like YouTube may flag — and sometimes restrict — accounts whose cookies are used by download tools. If you sign in inside Explore for private or age-restricted videos, use a secondary account when possible.

## <a id="questions"></a>คำถามที่พบบ่อย

<details><summary><strong>ยังใช้ได้หรือไม่เมื่อ YouTube เปลี่ยนแปลง</strong></summary>

<br/>yt-dlp อัปเดตอัตโนมัติเมื่อเปิดแอป และ Creelbox ออกการแก้ไขอย่างรวดเร็วเมื่อ YouTube เปลี่ยน เมื่อการดาวน์โหลดต้องเข้าสู่ระบบ Creelbox จะใช้การเข้าสู่ระบบ Explore ของคุณหากคุณเข้าสู่ระบบไว้ และในการตั้งค่าคุกกี้ยังใช้คุกกี้จากไฟล์หรือเบราว์เซอร์ได้

</details>

<details><summary><strong>Creelbox มีภาษาใดบ้าง</strong></summary>

<br/>พร้อมใช้ 50 ภาษา: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文 Creelbox ตรวจหาภาษาระบบปฏิบัติการในการเปิดครั้งแรกและเปลี่ยนได้ทุกเมื่อจากตัวเลือกภาษาบนแถบเครื่องมือ JSON ภาษาที่ใช้ขณะทำงานอยู่ใน src/shared/i18n/locales/ และแค็ตตาล็อก PO สำหรับผู้แปลอยู่ใน i18n/locales/ — เปิด PR บน GitHub เพื่อร่วมพัฒนา

</details>

<details><summary><strong>ดาวน์โหลดวิดีโอคุณภาพใดได้บ้าง</strong></summary>

<br/>ทุกอย่างที่ YouTube ให้บริการ: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p รวมถึงเฉพาะเสียง สตรีม 60 fps และ HDR จะถูกเก็บตามต้นฉบับ และการดาวน์โหลดทีละขั้นให้คุณเลือก AV1, VP9 หรือ H.264 ได้ในแต่ละความละเอียด

</details>

<details><summary><strong>ฟรีจริงหรือไม่</strong></summary>

<br/>ใช่ — GPLv3 ไม่มีระดับพรีเมียมและไม่ล็อกความสามารถ

</details>

<details><summary><strong>แยกเฉพาะเสียงเป็น MP3 ได้หรือไม่</strong></summary>

<br/>ได้ เลือก *เฉพาะเสียง* ในเมนูรูปแบบ แล้วเลือก MP3, M4A/AAC, Opus หรือ WAV

</details>

<details><summary><strong>จะดาวน์โหลดวิดีโอที่ต้องใช้บัญชี YouTube ได้อย่างไร</strong></summary>

<br/>เข้าสู่ระบบครั้งเดียวในแท็บ Explore จากนั้น Creelbox จะดาวน์โหลดวิดีโอที่บัญชีของคุณดูได้ ได้แก่ วิดีโอส่วนตัวของคุณ วิดีโอจำกัดอายุหากบัญชียืนยันอายุแล้ว รวมถึงรายการดูภายหลังและวิดีโอที่ถูกใจของคุณ โดยจะใช้การเข้าสู่ระบบนี้เฉพาะเมื่อการดาวน์โหลดล้มเหลวด้วยเหตุที่บัญชีแก้ได้ ส่วนอย่างอื่นดาวน์โหลดเหมือนเดิม นี่คือตัวเลือก **การเข้าสู่ระบบ Explore** ซึ่งอยู่อันดับแรกและมีป้ายแนะนำในการตั้งค่าคุกกี้ และ Creelbox จะเลือกให้เองเมื่อคุณเปิด Explore ครั้งแรก วิกิ yt-dlp ระบุว่า [ระบบอัตโนมัติที่เข้าสู่ระบบอาจทำให้บัญชี Google ถูกทำเครื่องหมาย](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies) การใช้บัญชีสำรองจึงปลอดภัยกว่า

</details>

<details><summary><strong>ต้องติดตั้งอย่างอื่นอีกหรือไม่</strong></summary>

<br/>ไม่ต้อง yt-dlp, ffmpeg และ ffprobe จะดาวน์โหลดอัตโนมัติเมื่อเปิดครั้งแรกและเก็บแคชในเครื่อง หลังจากนั้นไม่ต้องตั้งค่าเพิ่ม

</details>

<details><summary><strong>ดาวน์โหลดเพลย์ลิสต์หรือทั้งช่องได้หรือไม่</strong></summary>

<br/>ได้ทั้งสองแบบ วาง URL เพลย์ลิสต์หรือช่อง (เช่น `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`) เลือกจำนวนรายการที่จะสแกน แล้วเพิ่มทั้งรายการเข้าคิวหรือเลือกเฉพาะวิดีโอ ตัวกรองช่วงวันที่กำลังจะมา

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

## <a id="under-the-hood"></a>สร้างด้วย

<details>
<summary><strong>เทคโนโลยี</strong></summary>

- **Electron** — เชลล์เดสก์ท็อปข้ามแพลตฟอร์ม
- **React 19** + **TypeScript** — ส่วนติดต่อผู้ใช้
- **Tailwind CSS v4** — การจัดรูปแบบ
- **Zustand** — การจัดการสถานะ
- **yt-dlp** + **ffmpeg** — กลไกดาวน์โหลดและ mux (ดาวน์โหลดทั้งคู่ขณะทำงาน: yt-dlp อัปเดตให้ทันสมัยเสมอ ส่วน ffmpeg/ffprobe ติดตั้งครั้งเดียวและคงอยู่หลังอัปเดต)
- **Vite** + **electron-vite** — เครื่องมือบิลด์
- **Vitest** + **Playwright** — การทดสอบหน่วยและแบบต้นทางถึงปลายทาง

</details>

<details>
<summary><strong>บิลด์จากซอร์ส</strong></summary>

### สิ่งที่ต้องมี — ทุกแพลตฟอร์ม

| เครื่องมือ | รุ่น | การติดตั้ง |
| ---------- | --- | ---------- |
| Git | ใดก็ได้ | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` หรือ `.node-version` |
| Bun | 1.4.2 | `mise install` หรือ `package.json` `packageManager` |

แนะนำให้ติดตั้ง `mise` แล้วเรียกใช้ `mise install` ใน checkout หากไม่ใช้ mise ให้เปิดใช้ Node.js ตาม `.node-version` และ Bun ตาม `package.json` ด้วยตนเองก่อน `bun run bootstrap`

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

อาจต้องใช้ Visual Studio Build Tools และ Python เพื่อบิลด์ส่วนที่เป็น native ใหม่

### macOS

```bash
brew install mise
xcode-select --install
```

หลัง clone ให้เรียกใช้ `mise trust && mise install` ใน checkout หาก shell ใช้ `fnm`, `nvm` หรือ Bun จาก Homebrew อยู่แล้ว ให้เปิดใช้ mise ใน `~/.zshrc` เพื่อให้ Creelbox ใช้ Node.js 24.21.0 และ Bun 1.4.2:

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

# ส่วนที่ต้องใช้ในการบิลด์และ runtime ของ Electron
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# เฉพาะการทดสอบ E2E (Electron ต้องใช้จอแสดงผล)
sudo apt install -y xvfb
```

### Clone และเรียกใช้

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # แนะนำ; ข้ามได้หากเปิดใช้รุ่นที่กำหนดไว้ด้วยตนเองแล้ว
bun run bootstrap
bun run doctor
bun run dev            # แอป Electron กับ renderer ของ Vite
```

### สร้างแพ็กเกจสำหรับเผยแพร่

```bash
bun run build        # ตรวจ type + คอมไพล์
bun run dist         # แพ็กเกจสำหรับระบบปฏิบัติการปัจจุบัน
bun run dist:win     # เป้าหมาย Windows เมื่อทำงานบนโฮสต์ที่รองรับ
```

> `bun run bootstrap` ติดตั้ง dependency, บิลด์ dependency ของแอป Electron ใหม่, ตรวจสอบ Electron, เตรียม ffmpeg/ffprobe ที่ฝังไว้สำหรับการพัฒนา และติดตั้ง Playwright Chromium ส่วนบิลด์รุ่นเผยแพร่จะจัดการ yt-dlp, ffmpeg และ ffprobe ขณะทำงานในโฟลเดอร์ข้อมูลแอป โดยไม่มีตัวใดรวมอยู่ในตัวติดตั้ง

</details>

## <a id="contributing"></a>Contributing

Bug reports, translations (50 languages), UI polish, and pull requests are welcome. Read [`CONTRIBUTING.md`](../../CONTRIBUTING.md) for conventional commits, changelog fragments, English-only PR rules, and required checks, and [`AGENTS.md`](../../AGENTS.md) for codebase architecture.

## <a id="terms-of-use"></a><a id="licence"></a>ข้อกำหนดการใช้งาน

Creelbox เป็นเครื่องมือสำหรับการใช้งานส่วนตัวแบบไม่เผยแพร่เท่านั้น คุณมีหน้าที่แต่เพียงผู้เดียวในการทำให้การดาวน์โหลดเป็นไปตาม [ข้อกำหนดในการให้บริการ](https://www.youtube.com/t/terms) ของ YouTube และกฎหมายลิขสิทธิ์ในเขตอำนาจของคุณ อย่าใช้ Creelbox ดาวน์โหลด ทำซ้ำ หรือเผยแพร่เนื้อหาที่คุณไม่มีสิทธิ์ใช้ ผู้พัฒนาไม่รับผิดชอบต่อการใช้งานในทางที่ผิด

Released under the [**GNU General Public License v3.0 or later (GPLv3)**](../../LICENSE) — free, open source, and yours to keep. Creelbox began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices stay in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../brand/logo/monogram-reversed.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../brand/logo/monogram-primary.svg">
  <img alt="Creelbox" src="../../brand/logo/monogram-primary.svg" width="38" height="25">
</picture>

GPLv3 · สร้างด้วยความใส่ใจโดย <a href="https://github.com/MFayizE">@MFayizE</a> · <a href="#top">↑ Back to top</a>

<sub>อัปเดตล่าสุด: 2026-12-14.</sub>

</div>
