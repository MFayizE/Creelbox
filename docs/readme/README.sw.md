<div align="center">
  <img src="../../build/banners/sw-4807cf077b.jpg" alt="Bandika kiungo, au vinjari tu. Skrini ya URL na kivinjari kilichojengewa ndani cha Creelbox, pamoja na upakuaji unaoendelea." width="1200" />

# Creelbox

Kipakuzi cha bure na chanzo wazi cha YouTube na zaidi ya tovuti 2000, chenye kivinjari kilichojengewa ndani. Kwa Windows, macOS, na Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Sakinisha Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Toleo](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Ujenzi](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Leseni](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Lugha](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Soma kwa:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · **Kiswahili** · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sw/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sw/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Yaliyomo

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Sakinisha na uzinduzi wa kwanza](#install)
- [Faragha](#privacy)
- [Maswali Yanayoulizwa Mara kwa Mara](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Imejengwa na](#under-the-hood)
- [Contributing](#contributing)
- [Masharti ya matumizi](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/sw/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/sw/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/sw/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sw/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sw/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sw/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/sw/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/sw/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/sw/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Sakinisha na uzinduzi wa kwanza

**Mahitaji:** Windows 10/11 · macOS 13+ (Intel au Apple Silicon) · Linux (AppImage, Flatpak, au tar.gz).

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

Matoleo ni ya x86_64 pekee. Huna `curl`? Badilisha `curl -fsSL` kuwa `wget -qO-`.

| Jukwaa | Fomati |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Pata toleo la hivi karibuni →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Uzinduzi wa kwanza wa Windows</strong></summary>

Wakati wa uzinduzi wa kwanza unaweza kuona **"Windows protected your PC"** au **"Unknown publisher."** Hii inatumika kwa `Creelbox-win-x64-Setup.exe` na `Creelbox-win-x64-Portable.exe`. Creelbox ni bure na chanzo wazi, na ujenzi wa Windows haujasainiwa kwa cheti cha malipo, ndiyo maana SmartScreen huipiga bendera. Hii **haimaanishi** kiotomatiki kwamba Creelbox si salama. Ili kuendelea:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="SmartScreen "Windows protected your PC" dialog with the "More info" link highlighted" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="SmartScreen dialog after expanding More info, showing the "Run anyway" button" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>Uzinduzi wa kwanza wa macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Uzinduzi wa kwanza wa Linux</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Faragha

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>Maswali Yanayoulizwa Mara kwa Mara

<details><summary><strong>Je, ni bure kweli kweli?</strong></summary><br/>Ndiyo — leseni ya GPLv3, hakuna ngazi ya malipo, hakuna kizuizi cha vipengele.</details>
<details><summary><strong>Ninaweza kupakua ubora gani wa video?</strong></summary><br/>Chochote YouTube kinatoa: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, pamoja na sauti pekee. Mtiririko wa fps 60 na HDR huhifadhiwa kama ulivyo, na upakuaji wa hatua kwa hatua hukuruhusu kuchagua AV1, VP9 au H.264 katika kila azimio.</details>
<details><summary><strong>Je, ninaweza kutoa sauti pekee kama MP3?</strong></summary><br/>Ndiyo. Chagua *sauti pekee* kwenye menyu ya fomati kisha uchague MP3, M4A/AAC, Opus au WAV.</details>
<details><summary><strong>Ninawezaje kupakua video zinazohitaji akaunti ya YouTube?</strong></summary><br/>Ingia mara moja kwenye kichupo cha Gundua. Kisha Creelbox inaweza kupakua video ambazo akaunti yako inaweza kutazama: video zako za faragha, video zenye kikomo cha umri ikiwa umri wa akaunti umethibitishwa, na orodha zako za Tazama Baadaye na Zilizopendwa. Hutumia kuingia huko tu pale upakuaji unaposhindwa kwa njia ambayo akaunti inaweza kurekebisha; kila kitu kingine hupakuliwa kama kawaida. Hili ni chaguo la **Kuingia kwa Gundua**, lililoorodheshwa kwanza na kuwekewa alama ya Inapendekezwa katika mipangilio ya vidakuzi, na Creelbox hulichagua kwa ajili yako mara ya kwanza unapofungua Gundua. Wiki ya yt-dlp inaeleza kwamba [otomatiki ya akaunti iliyoingia inaweza kuweka alama kwenye akaunti ya Google](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies); kwa hiyo akaunti ya pili ndiyo chaguo salama zaidi.</details>
<details><summary><strong>Je, itaendelea kufanya kazi YouTube ikibadilisha kitu?</strong></summary><br/>yt-dlp husasishwa kiotomatiki wakati wa uzinduzi, na Creelbox hutuma marekebisho haraka YouTube inapobadilisha kitu. Upakuaji unapohitaji kuingia, Creelbox hutumia kuingia kwako kwa Gundua ikiwa umeingia huko, na vidakuzi kutoka kwenye faili au kivinjari chako vinapatikana katika mipangilio ya vidakuzi.</details>
<details><summary><strong>Creelbox inapatikana katika lugha zipi?</strong></summary><br/>Lugha 50 zipo tayari: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox hutambua lugha ya mfumo wako wa uendeshaji kiotomatiki inapofunguliwa mara ya kwanza, na unaweza kubadilisha wakati wowote kupitia kiteuzi cha lugha kwenye upau wa zana. Runtime locale JSON ziko src/shared/i18n/locales/, na catalog za PO kwa watafsiri ziko i18n/locales/ — fungua PR kwenye GitHub ili kuchangia.</details>
<details><summary><strong>Je, ninahitaji kusakinisha kitu kingine chochote?</strong></summary><br/>Hapana. yt-dlp, ffmpeg na ffprobe hupakuliwa kiotomatiki wakati wa uzinduzi wa kwanza na kuhifadhiwa kwenye kifaa chako. Baada ya hapo, hakuna usanidi wa ziada unaohitajika.</details>
<details><summary><strong>Je, ninaweza kupakua orodha za kucheza au vituo vyote?</strong></summary><br/>Ndiyo — zote mbili. Bandika URL ya playlist au channel (mf. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); chagua idadi ya vipengee vya kuchanganua, kisha weka orodha yote kwenye foleni au chagua video maalum. Vichujio vya tarehe vinakuja hivi karibuni.</details>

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

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Masharti ya matumizi

Creelbox ni zana ya matumizi ya kibinafsi na ya faragha tu. Unawajibika peke yako kuhakikisha maudhui unayopakua yanafuata [Masharti ya Huduma](https://www.youtube.com/t/terms) ya YouTube na sheria za haki miliki za mamlaka yako. Usitumie Creelbox kupakua, kunakili, au kusambaza maudhui ambayo huna haki ya kuyatumia. Waendelezaji hawana jukumu lolote kwa matumizi mabaya.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

Leseni ya GPLv3 · Imetengenezwa kwa uangalifu na <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Imesasishwa mara ya mwisho: 2026-12-14.</sub>

</div>
