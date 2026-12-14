<div align="center">
  <img src="../../build/banners/ar-8196eebb18.jpg" alt="ألصق رابطًا، أو تصفّح فحسب. شاشة عنوان URL والمتصفح المدمج في Creelbox، مع تنزيل جارٍ." width="1200" />

# Creelbox

برنامج تنزيل مجاني ومفتوح المصدر لـ YouTube وأكثر من 2000 موقع، مع متصفح مدمج. لأنظمة Windows وmacOS وLinux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ تثبيت Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![الإصدار](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![البناء](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![الرخصة](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![اللغات](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**اقرأ بـ:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · **العربية** · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ar/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ar/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## المحتويات

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [التثبيت والتشغيل الأول](#install)
- [الخصوصية](#privacy)
- [الأسئلة الشائعة](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [مبني باستخدام](#under-the-hood)
- [Contributing](#contributing)
- [شروط الاستخدام](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/ar/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/ar/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/ar/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ar/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ar/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ar/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ar/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/ar/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/ar/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>التثبيت والتشغيل الأول

**المتطلبات:** Windows 10/11 · macOS 13+ (Intel أو Apple Silicon) · Linux (AppImage أو Flatpak أو tar.gz).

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

الإصدارات متاحة لمعمارية x86_64 فقط. لا يوجد `curl`؟ استبدل `curl -fsSL` بـ `wget -qO-`.

| النظام | الصيغة |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**احصل على أحدث إصدار →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>التشغيل الأول على Windows</strong></summary>

عند التشغيل الأول قد تظهر **"Windows protected your PC"** أو **"Unknown publisher."** ينطبق هذا على كلٍّ من `Creelbox-win-x64-Setup.exe` و`Creelbox-win-x64-Portable.exe`. Creelbox مجاني ومفتوح المصدر وإصدارات Windows غير موقَّعة بشهادة مدفوعة، لذا يُعلِّمها SmartScreen. هذا **لا** يعني تلقائياً أن Creelbox غير آمن. للمتابعة:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="نافذة SmartScreen "Windows protected your PC" مع إبراز رابط "More info"" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="نافذة SmartScreen بعد توسيع More info، تعرض زر "Run anyway"" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>التشغيل الأول على macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>التشغيل الأول على Linux</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>الخصوصية

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>الأسئلة الشائعة

<details><summary><strong>هل هو مجاني حقاً؟</strong></summary><br/>نعم — مرخَّص بـ GPLv3، بدون مستوى مميز، بدون قيود على الميزات.</details>
<details><summary><strong>ما جودات الفيديو التي يمكنني تنزيلها؟</strong></summary><br/>كل ما يوفره يوتيوب: 8K (4320p)، 4K UHD (2160p)، 1440p، 1080p، 720p، 480p، 360p، بالإضافة إلى الصوت فقط. تدفقات 60 fps وHDR محفوظة كما هي، ويتيح لك التنزيل خطوة بخطوة اختيار AV1 أو VP9 أو H.264 عند كل دقة.</details>
<details><summary><strong>هل يمكنني استخراج الصوت فقط بصيغة MP3؟</strong></summary><br/>نعم. اختر *صوت فقط* من قائمة الصيغ ثم اختر MP3 أو M4A/AAC أو Opus أو WAV.</details>
<details><summary><strong>كيف أنزّل الفيديوهات التي تحتاج إلى حساب YouTube؟</strong></summary><br/>سجّل الدخول مرة واحدة في تبويب Explore. عندها يستطيع Creelbox تنزيل الفيديوهات التي يمكن لحسابك مشاهدتها: فيديوهاتك الخاصة، والفيديوهات المقيَّدة بالعمر إذا كان عمر الحساب موثَّقاً، وقائمتَي «المشاهدة لاحقاً» و«الإعجابات». ولا يستخدم هذا الدخول إلا عندما يفشل تنزيل لسبب يمكن لحساب إصلاحه؛ أما كل ما عدا ذلك فيُنزَّل كما كان. هذا هو خيار **تسجيل الدخول عبر Explore**، المدرج أولاً والموسوم بـ«موصى به» في إعدادات الكوكيز، ويختاره Creelbox لك أول مرة تفتح فيها Explore. يشير ويكي yt-dlp إلى أن [الأتمتة بحساب مسجَّل الدخول قد تُعلِّم حساب Google](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies)، لذا فالحساب الثانوي هو الخيار الأكثر أماناً.</details>
<details><summary><strong>هل سيستمر في العمل عند تغيير يوتيوب لشيء ما؟</strong></summary><br/>يُحدَّث yt-dlp تلقائياً عند الإطلاق، ويُصدر Creelbox إصلاحات بسرعة عندما يُغيِّر YouTube شيئاً ما. وعندما يحتاج تنزيل إلى تسجيل دخول، يستخدم Creelbox تسجيل دخولك في Explore إن كنت قد سجّلت الدخول فيه، كما تتوفر كوكيز من ملف أو من متصفحك في إعدادات الكوكيز.</details>
<details><summary><strong>ما اللغات المتاحة في Creelbox؟</strong></summary><br/>50 لغة جاهزة مباشرة: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. يكتشف Creelbox لغة نظام التشغيل عند التشغيل الأول، ويمكنك التبديل في أي وقت من منتقي اللغة في شريط الأدوات. توجد ملفات Runtime locale JSON في src/shared/i18n/locales/، وتوجد كتالوجات PO الخاصة بالمترجمين في i18n/locales/ — افتح PR على GitHub للمساهمة.</details>
<details><summary><strong>هل أحتاج إلى تثبيت شيء آخر؟</strong></summary><br/>لا. يُحمَّل yt-dlp وffmpeg وffprobe تلقائياً عند الإطلاق الأول ويُخزَّنان على جهازك. بعد ذلك، لا تحتاج أي إعداد إضافي.</details>
<details><summary><strong>هل يمكنني تنزيل قوائم التشغيل أو القنوات بالكامل؟</strong></summary><br/>نعم — كلاهما. الصق رابط قائمة تشغيل أو قناة (مثل `youtube.com/@handle` أو `/channel/UC…` أو `/c/Name` أو `/user/Old`)؛ اختر عدد العناصر التي تريد فحصها، ثم أضف القائمة كلها إلى الطابور أو اختر فيديوهات محددة. ستأتي فلاتر نطاق التاريخ قريبًا.</details>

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

## <a id="under-the-hood"></a>مبني باستخدام

<details>
<summary><strong>Stack</strong></summary>

- **Electron** — بيئة سطح المكتب متعددة الأنظمة
- **React 19** + **TypeScript** — واجهة المستخدم
- **Tailwind CSS v4** — التنسيق
- **Zustand** — إدارة الحالة
- **yt-dlp** + **ffmpeg** — محرك التنزيل والدمج (يُجلب كلاهما وقت التشغيل: يُحدَّث yt-dlp باستمرار، ويُثبَّت ffmpeg/ffprobe مرة واحدة ويبقيان عبر التحديثات)
- **Vite** + **electron-vite** — أدوات البناء
- **Vitest** + **Playwright** — اختبارات الوحدة والشامل

</details>

<details>
<summary><strong>البناء من المصدر</strong></summary>

### المتطلبات الأساسية — جميع الأنظمة

| الأداة  | الإصدار | التثبيت |
| ------- | ------- | ------- |
| Git     | أي إصدار | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` أو `.node-version` |
| Bun     | 1.4.2  | `mise install` أو `package.json` `packageManager` |

الموصى به: ثبّت `mise` ثم شغّل `mise install` داخل checkout. من دون mise، فعّل Node.js من `.node-version` وBun من `package.json` يدوياً قبل `bun run bootstrap`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

قد تحتاج إلى Visual Studio Build Tools وPython لإعادة البناء الأصلية.

### macOS

```bash
brew install mise
xcode-select --install
```

بعد الاستنساخ، شغّل `mise trust && mise install` من داخل checkout. إذا كان shell لديك يستخدم بالفعل `fnm` أو `nvm` أو Bun عبر Homebrew، ففعّل mise في `~/.zshrc` لكي يستخدم Creelbox ‏Node.js 24.21.0 و Bun 1.4.2:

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

# اعتماديات البناء وتشغيل Electron
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# اختبارات E2E فقط (يحتاج Electron إلى شاشة)
sudo apt install -y xvfb
```

### الاستنساخ والتشغيل

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # موصى به؛ تخطّه إذا فعّلت الأدوات المثبتة يدوياً
bun run bootstrap
bun run doctor
bun run dev            # تطبيق Electron مع عارض Vite
```

### بناء حزمة قابلة للتوزيع

```bash
bun run build        # فحص الأنواع + التجميع
bun run dist         # حزمة للنظام الحالي
bun run dist:win     # حزم أهداف Windows على مضيف مدعوم
```

> يثبّت `bun run bootstrap` الاعتماديات، ويعيد بناء اعتماديات تطبيق Electron، ويتحقق من Electron، ويجهز ffmpeg/ffprobe المضمنين للتطوير، ويثبّت Playwright Chromium. تُدير النسخ الرسمية yt-dlp وffmpeg وffprobe وقت التشغيل داخل مجلد بيانات التطبيق؛ ولا يأتي أي منها داخل المثبّت.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>شروط الاستخدام

Creelbox أداة للاستخدام الشخصي الخاص فقط. أنت مسؤول مسؤولية كاملة عن ضمان امتثال تنزيلاتك لـ [شروط خدمة](https://www.youtube.com/t/terms) يوتيوب وقوانين حقوق النشر في ولايتك القضائية. لا تستخدم Creelbox لتنزيل أو إعادة إنتاج أو توزيع محتوى ليس لديك حق استخدامه. المطوّرون غير مسؤولين عن أي إساءة استخدام.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

ترخيص GPLv3 · صُنع بعناية بواسطة <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>آخر تحديث: 2026-12-14.</sub>

</div>
