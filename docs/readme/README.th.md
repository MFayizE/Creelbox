<div align="center">
  <img src="../../build/banners/th-c30633cd99.jpg" alt="วางลิงก์ หรือเพียงแค่เรียกดู หน้าจอ URL และเบราว์เซอร์ในตัวของ Creelbox ขณะกำลังดาวน์โหลด" width="1200" />

# Creelbox

โปรแกรมดาวน์โหลดฟรีและโอเพนซอร์สสำหรับ YouTube และเว็บไซต์กว่า 2000 แห่ง พร้อมเบราว์เซอร์ในตัว สำหรับ Windows, macOS และ Linux

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ ติดตั้ง Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![รุ่น](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![บิลด์](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![สัญญาอนุญาต](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![ภาษา](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**อ่านในภาษา:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · **ไทย** · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/th/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/th/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## สารบัญ

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [การติดตั้งและเปิดใช้ครั้งแรก](#install)
- [ความเป็นส่วนตัว](#privacy)
- [คำถามที่พบบ่อย](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [สร้างด้วย](#under-the-hood)
- [Contributing](#contributing)
- [ข้อกำหนดการใช้งาน](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/th/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/th/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/th/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/th/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/th/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/th/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/th/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/th/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/th/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>การติดตั้งและเปิดใช้ครั้งแรก

**ข้อกำหนด:** Windows 10/11 · macOS 13+ (Intel หรือ Apple Silicon) · Linux (AppImage, Flatpak หรือ tar.gz)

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

บิลด์มีเฉพาะ x86_64 ไม่มี `curl` ใช่ไหม เปลี่ยน `curl -fsSL` เป็น `wget -qO-`

| แพลตฟอร์ม | ดาวน์โหลดโดยตรง |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**ไฟล์ทั้งหมดของรุ่น →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>การเปิดครั้งแรกบน Windows</strong></summary>

เมื่อเปิดครั้งแรก คุณอาจเห็น **"Windows protected your PC"** หรือ **"Unknown publisher"** ทั้ง `Creelbox-win-x64-Setup.exe` และ `Creelbox-win-x64-Portable.exe` เป็นเช่นนี้ Creelbox ฟรีและโอเพนซอร์ส แต่บิลด์ Windows ไม่ได้ลงนามด้วยใบรับรองแบบชำระเงิน SmartScreen จึงแจ้งเตือน ซึ่ง **ไม่ได้** หมายความว่า Creelbox ไม่ปลอดภัยโดยอัตโนมัติ หากต้องการดำเนินการต่อ:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="กล่อง SmartScreen ข้อความ Windows protected your PC ที่เน้นลิงก์ More info" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="กล่อง SmartScreen หลังขยายข้อมูล แสดงปุ่ม Run anyway" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>การเปิดครั้งแรกบน macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>การเปิดครั้งแรกบน Linux</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>ความเป็นส่วนตัว

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>คำถามที่พบบ่อย

<details><summary><strong>ฟรีจริงหรือไม่</strong></summary><br/>ใช่ — GPLv3 ไม่มีระดับพรีเมียมและไม่ล็อกความสามารถ</details>
<details><summary><strong>ดาวน์โหลดวิดีโอคุณภาพใดได้บ้าง</strong></summary><br/>ทุกอย่างที่ YouTube ให้บริการ: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p รวมถึงเฉพาะเสียง สตรีม 60 fps และ HDR จะถูกเก็บตามต้นฉบับ และการดาวน์โหลดทีละขั้นให้คุณเลือก AV1, VP9 หรือ H.264 ได้ในแต่ละความละเอียด</details>
<details><summary><strong>แยกเฉพาะเสียงเป็น MP3 ได้หรือไม่</strong></summary><br/>ได้ เลือก *เฉพาะเสียง* ในเมนูรูปแบบ แล้วเลือก MP3, M4A/AAC, Opus หรือ WAV</details>
<details><summary><strong>จะดาวน์โหลดวิดีโอที่ต้องใช้บัญชี YouTube ได้อย่างไร</strong></summary><br/>เข้าสู่ระบบครั้งเดียวในแท็บ Explore จากนั้น Creelbox จะดาวน์โหลดวิดีโอที่บัญชีของคุณดูได้ ได้แก่ วิดีโอส่วนตัวของคุณ วิดีโอจำกัดอายุหากบัญชียืนยันอายุแล้ว รวมถึงรายการดูภายหลังและวิดีโอที่ถูกใจของคุณ โดยจะใช้การเข้าสู่ระบบนี้เฉพาะเมื่อการดาวน์โหลดล้มเหลวด้วยเหตุที่บัญชีแก้ได้ ส่วนอย่างอื่นดาวน์โหลดเหมือนเดิม นี่คือตัวเลือก **การเข้าสู่ระบบ Explore** ซึ่งอยู่อันดับแรกและมีป้ายแนะนำในการตั้งค่าคุกกี้ และ Creelbox จะเลือกให้เองเมื่อคุณเปิด Explore ครั้งแรก วิกิ yt-dlp ระบุว่า [ระบบอัตโนมัติที่เข้าสู่ระบบอาจทำให้บัญชี Google ถูกทำเครื่องหมาย](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies) การใช้บัญชีสำรองจึงปลอดภัยกว่า</details>
<details><summary><strong>ยังใช้ได้หรือไม่เมื่อ YouTube เปลี่ยนแปลง</strong></summary><br/>yt-dlp อัปเดตอัตโนมัติเมื่อเปิดแอป และ Creelbox ออกการแก้ไขอย่างรวดเร็วเมื่อ YouTube เปลี่ยน เมื่อการดาวน์โหลดต้องเข้าสู่ระบบ Creelbox จะใช้การเข้าสู่ระบบ Explore ของคุณหากคุณเข้าสู่ระบบไว้ และในการตั้งค่าคุกกี้ยังใช้คุกกี้จากไฟล์หรือเบราว์เซอร์ได้</details>
<details><summary><strong>Creelbox มีภาษาใดบ้าง</strong></summary><br/>พร้อมใช้ 50 ภาษา: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文 Creelbox ตรวจหาภาษาระบบปฏิบัติการในการเปิดครั้งแรกและเปลี่ยนได้ทุกเมื่อจากตัวเลือกภาษาบนแถบเครื่องมือ JSON ภาษาที่ใช้ขณะทำงานอยู่ใน src/shared/i18n/locales/ และแค็ตตาล็อก PO สำหรับผู้แปลอยู่ใน i18n/locales/ — เปิด PR บน GitHub เพื่อร่วมพัฒนา</details>
<details><summary><strong>ต้องติดตั้งอย่างอื่นอีกหรือไม่</strong></summary><br/>ไม่ต้อง yt-dlp, ffmpeg และ ffprobe จะดาวน์โหลดอัตโนมัติเมื่อเปิดครั้งแรกและเก็บแคชในเครื่อง หลังจากนั้นไม่ต้องตั้งค่าเพิ่ม</details>
<details><summary><strong>ดาวน์โหลดเพลย์ลิสต์หรือทั้งช่องได้หรือไม่</strong></summary><br/>ได้ทั้งสองแบบ วาง URL เพลย์ลิสต์หรือช่อง (เช่น `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`) เลือกจำนวนรายการที่จะสแกน แล้วเพิ่มทั้งรายการเข้าคิวหรือเลือกเฉพาะวิดีโอ ตัวกรองช่วงวันที่กำลังจะมา</details>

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

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>ข้อกำหนดการใช้งาน

Creelbox เป็นเครื่องมือสำหรับการใช้งานส่วนตัวแบบไม่เผยแพร่เท่านั้น คุณมีหน้าที่แต่เพียงผู้เดียวในการทำให้การดาวน์โหลดเป็นไปตาม [ข้อกำหนดในการให้บริการ](https://www.youtube.com/t/terms) ของ YouTube และกฎหมายลิขสิทธิ์ในเขตอำนาจของคุณ อย่าใช้ Creelbox ดาวน์โหลด ทำซ้ำ หรือเผยแพร่เนื้อหาที่คุณไม่มีสิทธิ์ใช้ ผู้พัฒนาไม่รับผิดชอบต่อการใช้งานในทางที่ผิด

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · สร้างด้วยความใส่ใจโดย <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>อัปเดตล่าสุด: 2026-12-14.</sub>

</div>
