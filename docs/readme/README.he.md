<div align="center">
  <img src="../../build/banners/he-1aafbb7d41.jpg" alt="הדביקו קישור, או פשוט גלשו. מסך כתובת ה-URL והדפדפן המובנה של Creelbox, עם הורדה שמתבצעת." width="1200" />

# Creelbox

כלי הורדה חינמי בקוד פתוח ל־YouTube וליותר מ־2000 אתרים, עם דפדפן מובנה. עבור Windows, macOS ו־Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ התקנת Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![גרסה](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![בנייה](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![רישיון](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![שפות](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**קריאה ב:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · **עברית** · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/he/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/he/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## תוכן עניינים

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [התקנה והפעלה ראשונה](#install)
- [פרטיות](#privacy)
- [שאלות נפוצות](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [נבנה באמצעות](#under-the-hood)
- [Contributing](#contributing)
- [תנאי שימוש](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/he/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/he/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/he/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/he/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/he/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/he/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/he/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/he/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/he/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>התקנה והפעלה ראשונה

**דרישות:** Windows 10/11 · macOS 13+ (Intel או Apple Silicon) · Linux (AppImage, Flatpak או tar.gz).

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

הגרסאות הן ל-x86_64 בלבד. אין `curl`? החליפו את `curl -fsSL` ב-`wget -qO-`.

| פלטפורמה | הורדה ישירה |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**כל קובצי הגרסה ←**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>הפעלה ראשונה ב-Windows</strong></summary>

בהפעלה הראשונה ייתכן שתראו **“Windows protected your PC”** או **“Unknown publisher”** (ב-Windows בעברית: “Windows הגן על המחשב שלך” או “מפרסם לא ידוע”). הדבר חל גם על `Creelbox-win-x64-Setup.exe` וגם על `Creelbox-win-x64-Portable.exe`. Creelbox חינמי ובקוד פתוח, ובניות Windows אינן חתומות בתעודת חתימה בתשלום, ולכן SmartScreen מסמן אותן. זה **לא** אומר אוטומטית ש-Creelbox אינו בטוח. כדי להמשיך:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="תיבת הדו-שיח של SmartScreen, “Windows protected your PC”, כשהקישור “More info” מודגש" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="תיבת הדו-שיח של SmartScreen לאחר הרחבת More info, עם הכפתור “Run anyway”" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>הפעלה ראשונה ב-macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>הפעלה ראשונה ב-Linux</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>פרטיות

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>שאלות נפוצות

<details><summary><strong>האם זה באמת חינמי?</strong></summary><br/>כן — ברישיון GPLv3, ללא מסלול פרימיום, וללא נעילת תכונות.</details>
<details><summary><strong>באילו איכויות וידאו אפשר להוריד?</strong></summary><br/>כל מה ש-YouTube מגיש: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, וכן שמע בלבד. זרמי 60 פריימים לשנייה ו-HDR נשמרים כפי שהם, וההורדה שלב אחר שלב מאפשרת לבחור AV1, VP9 או H.264 בכל רזולוציה.</details>
<details><summary><strong>האם אפשר לחלץ רק את השמע כ-MP3?</strong></summary><br/>כן. בחרו *שמע בלבד* בתפריט הפורמט ובחרו MP3, M4A/AAC, Opus או WAV.</details>
<details><summary><strong>איך מורידים סרטונים שדורשים חשבון YouTube?</strong></summary><br/>התחברו פעם אחת בכרטיסיית “גילוי”. Creelbox יוכל אז להוריד סרטונים שהחשבון שלכם יכול לצפות בהם: הסרטונים הפרטיים שלכם, סרטונים מוגבלי גיל אם גיל החשבון מאומת, ורשימות “לצפייה בהמשך” ו“סרטונים שאהבתם” שלכם. הוא משתמש בהתחברות רק כשהורדה נכשלת באופן שחשבון יכול לתקן; כל השאר מורד כמו קודם. זו האפשרות **התחברות ב“גילוי”**, שמופיעה ראשונה ומסומנת כמומלצת בהגדרות ה-Cookie, ו-Creelbox בוחר אותה עבורכם בפעם הראשונה שאתם פותחים את “גילוי”. הוויקי של yt-dlp מציין ש[אוטומציה עם התחברות עלולה לסמן חשבון Google](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), ולכן חשבון משני הוא הבחירה הבטוחה יותר.</details>
<details><summary><strong>האם זה ימשיך לעבוד כש-YouTube משנה משהו?</strong></summary><br/>yt-dlp מתעדכן אוטומטית בהפעלה, ו-Creelbox מפרסם תיקונים במהירות כש-YouTube משנה משהו. כשהורדה דורשת התחברות, Creelbox משתמש בהתחברות שלכם ב“גילוי” אם התחברתם שם, וקובצי Cookie מקובץ או מהדפדפן שלכם זמינים בהגדרות ה-Cookie.</details>
<details><summary><strong>באילו שפות Creelbox זמין?</strong></summary><br/>50 שפות, מהקופסה: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox מזהה אוטומטית את שפת מערכת ההפעלה שלכם בהפעלה הראשונה, ואפשר להחליף בכל עת מבורר השפות בסרגל הכלים. קובצי ה-JSON של השפות בזמן ריצה נמצאים ב-src/shared/i18n/locales/, וקטלוגי ה-PO למתרגמים נמצאים ב-i18n/locales/ — פתחו PR ב-GitHub כדי לתרום.</details>
<details><summary><strong>האם צריך להתקין משהו נוסף?</strong></summary><br/>לא. yt-dlp, ffmpeg ו-ffprobe מורדים אוטומטית בהפעלה הראשונה ונשמרים במחשב שלכם. אחרי זה אין צורך בהגדרה נוספת.</details>
<details><summary><strong>האם אפשר להוריד רשימות השמעה או ערוצים שלמים?</strong></summary><br/>כן — את שניהם. הדביקו כתובת URL של רשימת השמעה או של ערוץ (למשל `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); בחרו כמה פריטים לסרוק, ואז הוסיפו לתור את כל הרשימה או בחרו סרטונים מסוימים. מסנני טווח תאריכים יגיעו בקרוב.</details>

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

## <a id="under-the-hood"></a>נבנה באמצעות

<details>
<summary><strong>טכנולוגיות</strong></summary>

- **Electron** — מעטפת שולחן עבודה חוצת פלטפורמות
- **React 19** + **TypeScript** — ממשק המשתמש
- **Tailwind CSS v4** — עיצוב
- **Zustand** — ניהול מצב
- **yt-dlp** + **ffmpeg** — מנוע ההורדה והמיזוג (שניהם מורדים בזמן ריצה: yt-dlp מתעדכן כל הזמן, ו-ffmpeg/ffprobe מותקנים פעם אחת ונשמרים בין עדכונים)
- **Vite** + **electron-vite** — כלי בנייה
- **Vitest** + **Playwright** — בדיקות יחידה ובדיקות מקצה לקצה

</details>

<details>
<summary><strong>בנייה מקוד המקור</strong></summary>

### דרישות קדם — כל הפלטפורמות

| כלי     | גרסה    | התקנה |
| ------- | ------- | ------- |
| Git     | כל גרסה | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` או `.node-version` |
| Bun     | 1.4.2  | `mise install` או `package.json` `packageManager` |

מומלץ: התקינו את `mise` והריצו `mise install` בתוך ה-checkout. בלי mise, הפעילו ידנית את Node.js מהקובץ `.node-version` ואת Bun מהקובץ `package.json` לפני `bun run bootstrap`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

ייתכן שיידרשו Visual Studio Build Tools ו-Python לבנייה מחדש של רכיבים מקוריים.

### macOS

```bash
brew install mise
xcode-select --install
```

לאחר השכפול, הריצו `mise trust && mise install` מתוך ה-checkout. אם ה-shell שלכם כבר משתמש ב-`fnm`, ב-`nvm` או ב-Bun של Homebrew, הפעילו את mise בקובץ `~/.zshrc` כדי ש-Creelbox יקבל Node.js 24.21.0 ו-Bun 1.4.2:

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

### שכפול והרצה

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recommended; skip if you manually activated the pinned tools
bun run bootstrap
bun run doctor
bun run dev            # Electron app against the Vite renderer
```

### בניית חבילה להפצה

```bash
bun run build        # typecheck + compile
bun run dist         # package for current OS
bun run dist:win     # package Windows targets when run on a supported host
```

> `bun run bootstrap` מתקין תלויות, בונה מחדש את תלויות יישום ה-Electron, מאמת את Electron, מכין ffmpeg/ffprobe מוטמעים לפיתוח ומתקין את Chromium של Playwright. גרסאות הפצה מנהלות את yt-dlp, את ffmpeg ואת ffprobe בזמן ריצה בתיקיית נתוני היישום שלכם; אף אחד מהם אינו נכלל בתוך המתקין.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>תנאי שימוש

Creelbox הוא כלי לשימוש אישי ופרטי בלבד. האחריות לוודא שההורדות שלכם עומדות ב[תנאי השימוש](https://www.youtube.com/t/terms) של YouTube ובחוקי זכויות היוצרים במדינתכם היא שלכם בלבד. אל תשתמשו ב-Creelbox כדי להוריד, לשכפל או להפיץ תוכן שאין לכם זכות להשתמש בו. המפתחים אינם אחראים לכל שימוש לרעה.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · נוצר בהקפדה על ידי <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>עודכן לאחרונה: 2026-12-14.</sub>

</div>
