<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../brand/logo/wordmark-reversed.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../brand/logo/wordmark-primary.svg">
  <img alt="Creelbox" src="../../brand/logo/wordmark-primary.svg" height="58">
</picture>

Kipakuzi cha bure na chanzo wazi cha YouTube na zaidi ya tovuti 2000, chenye kivinjari kilichojengewa ndani. Kwa Windows, macOS, na Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[![Toleo](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Ujenzi](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Platforms](https://img.shields.io/badge/platforms-Windows%20%7C%20macOS%20%7C%20Linux-A7FF00?labelColor=071B18) [![Leseni](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18)](../../LICENSE) ![Lugha](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

[**↓ Sakinisha Creelbox**](#install) &nbsp;·&nbsp; [Explore the screens](#the-four-screens) &nbsp;·&nbsp; [Build from source](#under-the-hood) &nbsp;·&nbsp; [Report an issue](https://github.com/MFayizE/Creelbox/issues)

<img src="../../build/banners/sw-36eff48d82.jpg" alt="Bandika kiungo, au vinjari tu. Skrini ya URL na kivinjari kilichojengewa ndani cha Creelbox, pamoja na upakuaji unaoendelea." width="1200" />

[3 Ways to Pull](#three-ways-to-start-a-download) · [The 4 Screens](#the-four-screens) · [What It Fetches](#what-it-can-fetch) · [2,000+ Sites](#sites) · [Install](#install) · [Privacy](#privacy) · [FAQ](#questions) · [Build](#under-the-hood)

</div>

<details>
<summary>🌐 Read this README in 50 languages</summary>

<br/>

[Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · **Kiswahili** · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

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
      <img src="../../build/screenshots/sw/Main-screenshot.webp" alt="Creelbox — URL stream deck with link ready to download" />
    </td>
    <td width="50%" valign="top">
      <h3>2. Explore — Built-in live browser</h3>
      <p>A real browser with live tabs: leave a tab and return to find it still scrolled and playing. Sign in once here to fetch private or member videos with no cookie file to export, plus a stream detector for the current page.</p>
      <img src="../../build/screenshots/sw/Explore-browsing-screenshot.webp" alt="Creelbox — Explore built-in browser" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>3. Downloads — Queue & inspector</h3>
      <p>Everything in flight and finished, as a sortable/searchable table or spacious cards. Filter by status, type, or site; batch-act on ticked rows; inspect written files, paths, and raw logs in the side panel.</p>
      <img src="../../build/screenshots/sw/Downloading-in-parallel-screenshot.webp" alt="Creelbox — Downloads queue and live inspector" />
    </td>
    <td width="50%" valign="top">
      <h3>4. Profiles — Saved download recipes</h3>
      <p>A profile is a saved answer to <em>"how should this be downloaded?"</em> — resolution, codec, subtitles, SponsorBlock, folder, and filename. Pin up to 5 to the URL Quick Bar or assign per playlist item.</p>
      <img src="../../build/screenshots/sw/Download-profiles-screenshot.webp" alt="Creelbox — Download Profiles studio" />
    </td>
  </tr>
</table>

<details>
<summary>📸 More screenshots — Bulk URLs, Profile editor, Explore sign-in, 8K HDR, Trimming & Themes</summary>

<br/>

<table>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/sw/Bulk-urls-mode-screenshot.webp" alt="Bulk URLs batch rows" /><br/>
      <sub>Bulk URLs batch rows</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/sw/Profile-editor-screenshot.webp" alt="Profile editor & filename tokens" /><br/>
      <sub>Profile editor & filename tokens</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/sw/Explore-screenshot.webp" alt="Explore sign-in safety guidance" /><br/>
      <sub>Explore sign-in safety guidance</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/sw/8K-HDR-video-screenshot.webp" alt="8K HDR & codec selection" /><br/>
      <sub>8K HDR & codec selection</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/sw/Multi-lang-audio-support-screenshot.webp" alt="Multi-language audio tracks" /><br/>
      <sub>Multi-language audio tracks</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="../../build/screenshots/sw/Part-of-video-screenshot.webp" alt="Range slider & chapter clips" /><br/>
      <sub>Range slider & chapter clips</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="../../build/screenshots/sw/Per-item-playlist-profiles-screenshot.webp" alt="Per-item playlist profile overrides" /><br/>
      <sub>Per-item playlist profile overrides</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="../../build/screenshots/sw/Themes-screenshot.webp" alt="Dark & Light themes" /><br/>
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

## <a id="install"></a>📥 Sakinisha na uzinduzi wa kwanza

**Mahitaji:** Windows 10/11 · macOS 13+ (Intel au Apple Silicon) · Linux (AppImage, Flatpak, au tar.gz).

| Jukwaa | Fomati | Notes |
| :--- | :--- | :--- |
| **Windows** | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) | Standard NSIS installer (`Setup.exe`) or zero-install Portable (`.exe`). |
| **macOS** | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) | Drag to `Applications` (Apple Silicon & Intel), or install via Homebrew cask. |
| **Linux** | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) | AppImage (`chmod +x`), Flatpak bundle, or portable `.tar.gz` archive. |
| **Verify** | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) | [**Pata toleo la hivi karibuni →**](https://github.com/MFayizE/Creelbox/releases/latest) |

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

Matoleo ni ya x86_64 pekee. Huna `curl`? Badilisha `curl -fsSL` kuwa `wget -qO-`.

</details>

<details>
<summary><strong><a id="windows-first-launch"></a>Uzinduzi wa kwanza wa Windows</strong></summary>

<br/>

Wakati wa uzinduzi wa kwanza unaweza kuona **"Windows protected your PC"** au **"Unknown publisher."** Hii inatumika kwa `Creelbox-win-x64-Setup.exe` na `Creelbox-win-x64-Portable.exe`. Creelbox ni bure na chanzo wazi, na ujenzi wa Windows haujasainiwa kwa cheti cha malipo, ndiyo maana SmartScreen huipiga bendera. Hii **haimaanishi** kiotomatiki kwamba Creelbox si salama. Ili kuendelea:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="SmartScreen "Windows protected your PC" dialog with the "More info" link highlighted" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="SmartScreen dialog after expanding More info, showing the "Run anyway" button" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>Uzinduzi wa kwanza wa macOS</strong></summary>

<br/>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Uzinduzi wa kwanza wa Linux</strong></summary>

<br/>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Faragha

> [!TIP]
> **Local-first by design.** Creelbox has no user accounts, no ads, and no tracking. Your downloads, profiles, and Explore browser sessions stay strictly on your own machine.

- **Nothing leaves without asking.** The only traffic Creelbox makes by default is to the sites you point it at, and to GitHub for its own updates and runtime `yt-dlp` / `FFmpeg` tools.
- **Optional anonymous heartbeat (off by default):** If enabled under *Settings → Behaviour*, sends a daily ping with only app version, install channel, OS, language, country, and engine setup health — **never IDs, URLs, video titles, or filenames**.
- **Sign-ins stay partitioned.** Sessions in Explore live in an isolated browser profile on disk; Creelbox never reads, copies, or uploads them.
- **Your library is plain files.** Queue state and profiles sit in your user data folder; delete them and Creelbox forgets. *Save diagnostics* strips your OS username/path before bundling logs.

> [!WARNING]
> **Account notice when using Cookies / Explore sign-in:** Sites like YouTube may flag — and sometimes restrict — accounts whose cookies are used by download tools. If you sign in inside Explore for private or age-restricted videos, use a secondary account when possible.

## <a id="questions"></a>Maswali Yanayoulizwa Mara kwa Mara

<details><summary><strong>Je, itaendelea kufanya kazi YouTube ikibadilisha kitu?</strong></summary>

<br/>yt-dlp husasishwa kiotomatiki wakati wa uzinduzi, na Creelbox hutuma marekebisho haraka YouTube inapobadilisha kitu. Upakuaji unapohitaji kuingia, Creelbox hutumia kuingia kwako kwa Gundua ikiwa umeingia huko, na vidakuzi kutoka kwenye faili au kivinjari chako vinapatikana katika mipangilio ya vidakuzi.

</details>

<details><summary><strong>Creelbox inapatikana katika lugha zipi?</strong></summary>

<br/>Lugha 50 zipo tayari: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox hutambua lugha ya mfumo wako wa uendeshaji kiotomatiki inapofunguliwa mara ya kwanza, na unaweza kubadilisha wakati wowote kupitia kiteuzi cha lugha kwenye upau wa zana. Runtime locale JSON ziko src/shared/i18n/locales/, na catalog za PO kwa watafsiri ziko i18n/locales/ — fungua PR kwenye GitHub ili kuchangia.

</details>

<details><summary><strong>Ninaweza kupakua ubora gani wa video?</strong></summary>

<br/>Chochote YouTube kinatoa: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, pamoja na sauti pekee. Mtiririko wa fps 60 na HDR huhifadhiwa kama ulivyo, na upakuaji wa hatua kwa hatua hukuruhusu kuchagua AV1, VP9 au H.264 katika kila azimio.

</details>

<details><summary><strong>Je, ni bure kweli kweli?</strong></summary>

<br/>Ndiyo — leseni ya GPLv3, hakuna ngazi ya malipo, hakuna kizuizi cha vipengele.

</details>

<details><summary><strong>Je, ninaweza kutoa sauti pekee kama MP3?</strong></summary>

<br/>Ndiyo. Chagua *sauti pekee* kwenye menyu ya fomati kisha uchague MP3, M4A/AAC, Opus au WAV.

</details>

<details><summary><strong>Ninawezaje kupakua video zinazohitaji akaunti ya YouTube?</strong></summary>

<br/>Ingia mara moja kwenye kichupo cha Gundua. Kisha Creelbox inaweza kupakua video ambazo akaunti yako inaweza kutazama: video zako za faragha, video zenye kikomo cha umri ikiwa umri wa akaunti umethibitishwa, na orodha zako za Tazama Baadaye na Zilizopendwa. Hutumia kuingia huko tu pale upakuaji unaposhindwa kwa njia ambayo akaunti inaweza kurekebisha; kila kitu kingine hupakuliwa kama kawaida. Hili ni chaguo la **Kuingia kwa Gundua**, lililoorodheshwa kwanza na kuwekewa alama ya Inapendekezwa katika mipangilio ya vidakuzi, na Creelbox hulichagua kwa ajili yako mara ya kwanza unapofungua Gundua. Wiki ya yt-dlp inaeleza kwamba [otomatiki ya akaunti iliyoingia inaweza kuweka alama kwenye akaunti ya Google](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies); kwa hiyo akaunti ya pili ndiyo chaguo salama zaidi.

</details>

<details><summary><strong>Je, ninahitaji kusakinisha kitu kingine chochote?</strong></summary>

<br/>Hapana. yt-dlp, ffmpeg na ffprobe hupakuliwa kiotomatiki wakati wa uzinduzi wa kwanza na kuhifadhiwa kwenye kifaa chako. Baada ya hapo, hakuna usanidi wa ziada unaohitajika.

</details>

<details><summary><strong>Je, ninaweza kupakua orodha za kucheza au vituo vyote?</strong></summary>

<br/>Ndiyo — zote mbili. Bandika URL ya playlist au channel (mf. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); chagua idadi ya vipengee vya kuchanganua, kisha weka orodha yote kwenye foleni au chagua video maalum. Vichujio vya tarehe vinakuja hivi karibuni.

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

## <a id="under-the-hood"></a>Imejengwa na

<details>
<summary><strong>Stack</strong></summary>

- **Electron** — programu ya mezani inayofanya kazi kwenye mifumo yote
- **React 19** + **TypeScript** — kiolesura cha mtumiaji
- **Tailwind CSS v4** — muundo wa kuonekana
- **Zustand** — usimamizi wa hali
- **yt-dlp** + **ffmpeg** — injini ya kupakua na kuchanganya (zote mbili hupakuliwa wakati wa runtime: yt-dlp hudumishwa kuwa ya kisasa, ffmpeg/ffprobe husakinishwa mara moja na kubaki baada ya masasisho)
- **Vite** + **electron-vite** — zana za ujenzi
- **Vitest** + **Playwright** — majaribio ya kitengo na ya mwisho-hadi-mwisho

</details>

<details>
<summary><strong>Jenga kutoka chanzo</strong></summary>

### Mahitaji ya awali — mifumo yote

| Zana    | Toleo   | Usanidi |
| ------- | ------- | ------- |
| Git     | yoyote  | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` au `.node-version` |
| Bun     | 1.4.2  | `mise install` au `package.json` `packageManager` |

Inapendekezwa: sakinisha `mise`, kisha endesha `mise install` ndani ya checkout. Bila mise, washa Node.js kutoka `.node-version` na Bun kutoka `package.json` kabla ya `bun run bootstrap`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Visual Studio Build Tools na Python zinaweza kuhitajika kwa rebuild za asili.

### macOS

```bash
brew install mise
xcode-select --install
```

Baada ya ku-clone, endesha `mise trust && mise install` ndani ya checkout. Ikiwa shell yako tayari inatumia `fnm`, `nvm`, au Bun ya Homebrew, wezesha mise katika `~/.zshrc` ili Creelbox itumie Node.js 24.21.0 na Bun 1.4.2:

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

# Utegemezi wa build na wakati wa utekelezaji wa Electron
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# Majaribio ya E2E tu (Electron inahitaji skrini)
sudo apt install -y xvfb
```

### Clone na uendeshe

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # inapendekezwa; ruka kama umewezesha zana zilizopiniwa mwenyewe
bun run bootstrap
bun run doctor
bun run dev            # programu ya Electron dhidi ya Vite renderer
```

### Jenga faili la usambazaji

```bash
bun run build        # ukaguzi wa aina + mkusanyiko
bun run dist         # funga kwa OS ya sasa
bun run dist:win     # funga malengo ya Windows kwenye host inayotumika
```

> `bun run bootstrap` husakinisha utegemezi, hujenga upya utegemezi wa programu ya Electron, huthibitisha Electron, huandaa ffmpeg/ffprobe zilizopachikwa kwa maendeleo, na husakinisha Playwright Chromium. Matoleo rasmi husimamia yt-dlp, ffmpeg na ffprobe wakati wa runtime kwenye folda ya data ya programu; hakuna kati yake kinachokuja ndani ya kisakinishi.

</details>

## <a id="contributing"></a>Contributing

Bug reports, translations (50 languages), UI polish, and pull requests are welcome. Read [`CONTRIBUTING.md`](../../CONTRIBUTING.md) for conventional commits, changelog fragments, English-only PR rules, and required checks, and [`AGENTS.md`](../../AGENTS.md) for codebase architecture.

## <a id="terms-of-use"></a><a id="licence"></a>Masharti ya matumizi

Creelbox ni zana ya matumizi ya kibinafsi na ya faragha tu. Unawajibika peke yako kuhakikisha maudhui unayopakua yanafuata [Masharti ya Huduma](https://www.youtube.com/t/terms) ya YouTube na sheria za haki miliki za mamlaka yako. Usitumie Creelbox kupakua, kunakili, au kusambaza maudhui ambayo huna haki ya kuyatumia. Waendelezaji hawana jukumu lolote kwa matumizi mabaya.

Released under the [**GNU General Public License v3.0 or later (GPLv3)**](../../LICENSE) — free, open source, and yours to keep. Creelbox began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices stay in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../brand/logo/monogram-reversed.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../brand/logo/monogram-primary.svg">
  <img alt="Creelbox" src="../../brand/logo/monogram-primary.svg" width="38" height="25">
</picture>

Leseni ya GPLv3 · Imetengenezwa kwa uangalifu na <a href="https://github.com/MFayizE">@MFayizE</a> · <a href="#top">↑ Back to top</a>

<sub>Imesasishwa mara ya mwisho: 2026-12-14.</sub>

</div>
