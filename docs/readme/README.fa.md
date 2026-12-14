<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../brand/logo/wordmark-reversed.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../brand/logo/wordmark-primary.svg">
  <img alt="Creelbox" src="../../brand/logo/wordmark-primary.svg" height="58">
</picture>

دانلودر رایگان و متن‌باز برای YouTube و بیش از 2000 سایت، همراه با مرورگر داخلی. برای Windows، macOS و Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[![انتشار](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![ساخت](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Platforms](https://img.shields.io/badge/platforms-Windows%20%7C%20macOS%20%7C%20Linux-A7FF00?labelColor=071B18) [![مجوز](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18)](../../LICENSE) ![زبان‌ها](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

[**↓ نصب Creelbox**](#install) &nbsp;·&nbsp; [Explore the screens](#the-four-screens) &nbsp;·&nbsp; [Build from source](#under-the-hood) &nbsp;·&nbsp; [Report an issue](https://github.com/MFayizE/Creelbox/issues)

<img src="../../build/banners/fa-6be4cd5a5e.jpg" alt="پیوندی بچسبانید، یا فقط مرور کنید. صفحهٔ نشانی اینترنتی و مرورگر داخلی Creelbox، با یک دانلود در حال انجام." width="1200" />

[3 Ways to Pull](#three-ways-to-start-a-download) · [The 4 Screens](#the-four-screens) · [What It Fetches](#what-it-can-fetch) · [2,000+ Sites](#sites) · [Install](#install) · [Privacy](#privacy) · [FAQ](#questions) · [Build](#under-the-hood)

</div>

<details>
<summary>🌐 Read this README in 50 languages</summary>

<br/>

[Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · **فارسی** · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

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
      <img src="../../build/screenshots/fa/Main-screenshot.webp" alt="Creelbox — URL stream deck with link ready to download" />
    </td>
    <td width="50%" valign="top">
      <h3>2. Explore — Built-in live browser</h3>
      <p>A real browser with live tabs: leave a tab and return to find it still scrolled and playing. Sign in once here to fetch private or member videos with no cookie file to export, plus a stream detector for the current page.</p>
      <img src="../../build/screenshots/fa/Explore-browsing-screenshot.webp" alt="Creelbox — Explore built-in browser" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>3. Downloads — Queue & inspector</h3>
      <p>Everything in flight and finished, as a sortable/searchable table or spacious cards. Filter by status, type, or site; batch-act on ticked rows; inspect written files, paths, and raw logs in the side panel.</p>
      <img src="../../build/screenshots/fa/Downloading-in-parallel-screenshot.webp" alt="Creelbox — Downloads queue and live inspector" />
    </td>
    <td width="50%" valign="top">
      <h3>4. Profiles — Saved download recipes</h3>
      <p>A profile is a saved answer to <em>"how should this be downloaded?"</em> — resolution, codec, subtitles, SponsorBlock, folder, and filename. Pin up to 5 to the URL Quick Bar or assign per playlist item.</p>
      <img src="../../build/screenshots/fa/Download-profiles-screenshot.webp" alt="Creelbox — Download Profiles studio" />
    </td>
  </tr>
</table>

<details>
<summary>📸 More screenshots — Bulk URLs, Profile editor, Explore sign-in, 8K HDR, Trimming & Themes</summary>

<br/>

<table>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/fa/Bulk-urls-mode-screenshot.webp" alt="Bulk URLs batch rows" /><br/>
      <sub>Bulk URLs batch rows</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/fa/Profile-editor-screenshot.webp" alt="Profile editor & filename tokens" /><br/>
      <sub>Profile editor & filename tokens</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/fa/Explore-screenshot.webp" alt="Explore sign-in safety guidance" /><br/>
      <sub>Explore sign-in safety guidance</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/fa/8K-HDR-video-screenshot.webp" alt="8K HDR & codec selection" /><br/>
      <sub>8K HDR & codec selection</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/fa/Multi-lang-audio-support-screenshot.webp" alt="Multi-language audio tracks" /><br/>
      <sub>Multi-language audio tracks</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/fa/Part-of-video-screenshot.webp" alt="Range slider & chapter clips" /><br/>
      <sub>Range slider & chapter clips</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="../../build/screenshots/fa/Per-item-playlist-profiles-screenshot.webp" alt="Per-item playlist profile overrides" /><br/>
      <sub>Per-item playlist profile overrides</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="../../build/screenshots/fa/Themes-screenshot.webp" alt="Dark & Light themes" /><br/>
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

## <a id="install"></a>📥 نصب و نخستین اجرا

**پیش‌نیازها:** Windows 10/11 · macOS 13+ (Intel یا Apple Silicon) · Linux (AppImage، Flatpak یا tar.gz).

| پلتفرم | دانلود مستقیم | Notes |
| :--- | :--- | :--- |
| **Windows** | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) | Standard NSIS installer (`Setup.exe`) or zero-install Portable (`.exe`). |
| **macOS** | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) | Drag to `Applications` (Apple Silicon & Intel), or install via Homebrew cask. |
| **Linux** | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) | AppImage (`chmod +x`), Flatpak bundle, or portable `.tar.gz` archive. |
| **Verify** | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) | [**همهٔ فایل‌های انتشار ←**](https://github.com/MFayizE/Creelbox/releases/latest) |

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

ساخت‌ها فقط برای x86_64 هستند. `curl` ندارید؟ `curl -fsSL` را با `wget -qO-` جایگزین کنید.

</details>

<details>
<summary><strong><a id="windows-first-launch"></a>نخستین اجرا در Windows</strong></summary>

<br/>

در نخستین اجرا ممکن است پیام **"Windows protected your PC"** یا **"Unknown publisher"** را ببینید. این موضوع برای هر دو فایل `Creelbox-win-x64-Setup.exe` و `Creelbox-win-x64-Portable.exe` صدق می‌کند. Creelbox رایگان و متن‌باز است، اما ساخت‌های Windows با گواهی پولی امضا نشده‌اند و SmartScreen به همین دلیل هشدار می‌دهد. این هشدار لزوماً به معنی ناامن‌بودن Creelbox **نیست**. برای ادامه:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="پنجرهٔ SmartScreen با پیام Windows protected your PC و پیوند More info مشخص‌شده" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="پنجرهٔ بازشدهٔ SmartScreen با دکمهٔ Run anyway" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>نخستین اجرا در macOS</strong></summary>

<br/>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>نخستین اجرا در Linux</strong></summary>

<br/>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>حریم خصوصی

> [!TIP]
> **Local-first by design.** Creelbox has no user accounts, no ads, and no tracking. Your downloads, profiles, and Explore browser sessions stay strictly on your own machine.

- **Nothing leaves without asking.** The only traffic Creelbox makes by default is to the sites you point it at, and to GitHub for its own updates and runtime `yt-dlp` / `FFmpeg` tools.
- **Optional anonymous heartbeat (off by default):** If enabled under *Settings → Behaviour*, sends a daily ping with only app version, install channel, OS, language, country, and engine setup health — **never IDs, URLs, video titles, or filenames**.
- **Sign-ins stay partitioned.** Sessions in Explore live in an isolated browser profile on disk; Creelbox never reads, copies, or uploads them.
- **Your library is plain files.** Queue state and profiles sit in your user data folder; delete them and Creelbox forgets. *Save diagnostics* strips your OS username/path before bundling logs.

> [!WARNING]
> **Account notice when using Cookies / Explore sign-in:** Sites like YouTube may flag — and sometimes restrict — accounts whose cookies are used by download tools. If you sign in inside Explore for private or age-restricted videos, use a secondary account when possible.

## <a id="questions"></a>پرسش‌های متداول

<details><summary><strong>وقتی YouTube چیزی را تغییر دهد باز هم کار می‌کند؟</strong></summary>

<br/>yt-dlp هنگام شروع خودکار به‌روز می‌شود و Creelbox وقتی YouTube چیزی را تغییر می‌دهد سریع اصلاحیه می‌دهد. وقتی دانلودی به ورود نیاز دارد، Creelbox در صورت ورود شما در Explore از همان ورود استفاده می‌کند و کوکی‌های یک فایل یا مرورگرتان در تنظیمات کوکی در دسترس‌اند.

</details>

<details><summary><strong>Creelbox به چه زبان‌هایی در دسترس است؟</strong></summary>

<br/>50 زبان آمادهٔ استفاده: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox در نخستین اجرا زبان سیستم‌عامل را خودکار تشخیص می‌دهد و هر زمان می‌توانید آن را از انتخابگر زبان نوار ابزار عوض کنید. JSONهای زبان زمان اجرا در src/shared/i18n/locales/ و کاتالوگ‌های PO مترجمان در i18n/locales/ هستند؛ برای مشارکت در GitHub یک PR باز کنید.

</details>

<details><summary><strong>چه کیفیت‌هایی را می‌توانم دانلود کنم؟</strong></summary>

<br/>هرچه YouTube ارائه دهد: 8K (4320p)، 4K UHD (2160p)، 1440p، 1080p، 720p، 480p، 360p و فقط صدا. جریان‌های 60 fps و HDR بدون تغییر حفظ می‌شوند و دانلود مرحله‌به‌مرحله به شما امکان می‌دهد در هر وضوح AV1، VP9 یا H.264 را انتخاب کنید.

</details>

<details><summary><strong>واقعاً رایگان است؟</strong></summary>

<br/>بله — مجوز GPLv3، بدون سطح پولی یا قابلیت قفل‌شده.

</details>

<details><summary><strong>می‌توانم فقط صدا را به‌صورت MP3 بگیرم؟</strong></summary>

<br/>بله. در منوی قالب *فقط صدا* را انتخاب کنید و MP3، M4A/AAC، Opus یا WAV را برگزینید.

</details>

<details><summary><strong>ویدیوهایی را که حساب YouTube لازم دارند چطور دانلود کنم؟</strong></summary>

<br/>یک بار در زبانهٔ Explore وارد شوید. بعد از آن Creelbox می‌تواند ویدیوهایی را که حسابتان می‌تواند ببیند دانلود کند: ویدیوهای خصوصی، ویدیوهای دارای محدودیت سنی (اگر سن حساب تأیید شده باشد) و فهرست‌های «تماشا در آینده» و «پسندیده‌ها». فقط وقتی از این ورود استفاده می‌کند که دانلودی به شکلی شکست بخورد که حساب بتواند رفعش کند؛ بقیهٔ چیزها مثل قبل دانلود می‌شوند. این گزینهٔ **ورود Explore** است که در تنظیمات کوکی اول فهرست آمده و «پیشنهادی» علامت خورده، و Creelbox اولین بار که Explore را باز می‌کنید خودش آن را انتخاب می‌کند. راهنمای yt-dlp یادآور می‌شود که [اتوماسیون با حساب واردشده ممکن است باعث علامت‌گذاری حساب Google شود](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies)؛ پس حساب ثانویه انتخاب امن‌تری است.

</details>

<details><summary><strong>لازم است چیز دیگری نصب کنم؟</strong></summary>

<br/>خیر. yt-dlp، ffmpeg و ffprobe در نخستین اجرا خودکار دانلود و روی دستگاه cache می‌شوند. پس از آن تنظیم اضافه‌ای لازم نیست.

</details>

<details><summary><strong>می‌توانم فهرست پخش یا یک کانال کامل را دانلود کنم؟</strong></summary>

<br/>بله، هر دو. نشانی فهرست یا کانال را بچسبانید (مانند `youtube.com/@handle`، `/channel/UC…`، `/c/Name`، `/user/Old`)، تعداد موارد بررسی را انتخاب کنید و سپس کل فهرست یا ویدیوهای مشخص را به صف بفرستید. فیلتر بازهٔ تاریخ به‌زودی می‌آید.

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

## <a id="under-the-hood"></a>فناوری‌های به‌کاررفته

<details>
<summary><strong>فناوری‌ها</strong></summary>

- **Electron** — پوستهٔ دسکتاپ چندسکویی
- **React 19** + **TypeScript** — رابط کاربری
- **Tailwind CSS v4** — ظاهر برنامه
- **Zustand** — مدیریت وضعیت
- **yt-dlp** + **ffmpeg** — موتور دانلود و ترکیب جریان‌ها (هر دو هنگام اجرا دریافت می‌شوند: yt-dlp به‌روز نگه داشته می‌شود و ffmpeg/ffprobe یک بار نصب شده و پس از به‌روزرسانی‌ها حفظ می‌شوند)
- **Vite** + **electron-vite** — ابزار ساخت
- **Vitest** + **Playwright** — آزمون واحد و سرتاسری

</details>

<details>
<summary><strong>ساخت از کد منبع</strong></summary>

### پیش‌نیازها — همهٔ پلتفرم‌ها

| ابزار | نسخه | نصب |
| ----- | ----- | --- |
| Git | هر نسخه | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` یا `.node-version` |
| Bun | 1.4.2 | `mise install` یا `package.json` و `packageManager` |

پیشنهاد می‌شود `mise` را نصب کنید و سپس در checkout فرمان `mise install` را اجرا کنید. بدون mise، پیش از `bun run bootstrap` نسخهٔ Node.js را از `.node-version` و Bun را از `package.json` به‌صورت دستی فعال کنید.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

برای بازسازی وابستگی‌های native ممکن است Visual Studio Build Tools و Python لازم باشند.

### macOS

```bash
brew install mise
xcode-select --install
```

پس از clone، در checkout فرمان `mise trust && mise install` را اجرا کنید. اگر shell شما از قبل `fnm`، `nvm` یا Bun نصب‌شده با Homebrew را به کار می‌برد، mise را در `~/.zshrc` فعال کنید تا Creelbox از Node.js 24.21.0 و Bun 1.4.2 استفاده کند:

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

# وابستگی‌های ساخت و اجرای Electron
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# فقط آزمون‌های E2E (Electron به نمایشگر نیاز دارد)
sudo apt install -y xvfb
```

### clone و اجرا

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # پیشنهاد می‌شود؛ اگر نسخه‌های ثابت را دستی فعال کرده‌اید، رد کنید
bun run bootstrap
bun run doctor
bun run dev            # برنامهٔ Electron با renderer مبتنی بر Vite
```

### ساخت بستهٔ قابل توزیع

```bash
bun run build        # بررسی type + ساخت
bun run dist         # بستهٔ سیستم‌عامل فعلی
bun run dist:win     # ساخت هدف‌های Windows روی میزبان پشتیبانی‌شده
```

> `bun run bootstrap` وابستگی‌ها را نصب می‌کند، وابستگی‌های برنامهٔ Electron را بازسازی و خود Electron را بررسی می‌کند، ffmpeg/ffprobe داخلی را برای توسعه آماده و Playwright Chromium را نصب می‌کند. نسخه‌های انتشاریافته yt-dlp، ffmpeg و ffprobe را هنگام اجرا در پوشهٔ دادهٔ برنامه مدیریت می‌کنند؛ هیچ‌کدام درون نصب‌کننده نیستند.

</details>

## <a id="contributing"></a>Contributing

Bug reports, translations (50 languages), UI polish, and pull requests are welcome. Read [`CONTRIBUTING.md`](../../CONTRIBUTING.md) for conventional commits, changelog fragments, English-only PR rules, and required checks, and [`AGENTS.md`](../../AGENTS.md) for codebase architecture.

## <a id="terms-of-use"></a><a id="licence"></a>شرایط استفاده

Creelbox ابزاری فقط برای استفادهٔ شخصی و خصوصی است. مسئولیت اطمینان از سازگاری دانلودها با [شرایط استفاده](https://www.youtube.com/t/terms) YouTube و قوانین حق نشر حوزهٔ قضایی شما فقط بر عهدهٔ خودتان است. Creelbox را برای دانلود، تکثیر یا توزیع محتوایی که حق استفاده از آن را ندارید به کار نبرید. توسعه‌دهندگان مسئول سوءاستفاده نیستند.

Released under the [**GNU General Public License v3.0 or later (GPLv3)**](../../LICENSE) — free, open source, and yours to keep. Creelbox began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices stay in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../brand/logo/monogram-reversed.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../brand/logo/monogram-primary.svg">
  <img alt="Creelbox" src="../../brand/logo/monogram-primary.svg" width="38" height="25">
</picture>

مجوز GPLv3 · ساخته‌شده با دقت توسط <a href="https://github.com/MFayizE">@MFayizE</a> · <a href="#top">↑ Back to top</a>

<sub>آخرین به‌روزرسانی: 2026-12-14.</sub>

</div>
