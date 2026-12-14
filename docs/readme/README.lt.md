<div align="center">
  <img src="../../build/banners/lt-36da9f8ed2.jpg" alt="Įklijuokite nuorodą arba tiesiog naršykite. Creelbox URL ekranas ir integruota naršyklė su vykstančiu atsisiuntimu." width="1200" />

# Creelbox

Nemokama atvirojo kodo atsisiuntimo programa YouTube ir daugiau nei 2000 svetainių su integruota naršykle. Skirta Windows, macOS ir Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Įdiegti Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Laida](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Kūrinys](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Licencija](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Kalbos](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Skaityti kalba:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · **Lietuvių** · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lt/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lt/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Turinys

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Diegimas ir pirmasis paleidimas](#install)
- [Privatumas](#privacy)
- [DUK](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Technologijos](#under-the-hood)
- [Contributing](#contributing)
- [Naudojimo sąlygos](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/lt/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/lt/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/lt/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lt/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lt/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lt/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/lt/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/lt/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/lt/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Diegimas ir pirmasis paleidimas

**Reikalavimai:** Windows 10/11 · macOS 13+ (Intel arba Apple Silicon) · Linux (AppImage, Flatpak arba tar.gz).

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

Versijos tik x86_64. Neturite `curl`? Pakeiskite `curl -fsSL` į `wget -qO-`.

| Platforma | Tiesioginis atsisiuntimas |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Visi laidos failai →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Pirmasis paleidimas Windows sistemoje</strong></summary>

Pirmą kartą paleidus galite pamatyti **„Windows apsaugojo jūsų kompiuterį“** arba **„Nežinomas leidėjas“**. Tai taikoma ir `Creelbox-win-x64-Setup.exe`, ir `Creelbox-win-x64-Portable.exe`. Creelbox yra nemokama ir atvirojo kodo, o Windows versijos nėra pasirašytos mokamu sertifikatu, todėl SmartScreen jas pažymi. Tai **nebūtinai** reiškia, kad Creelbox nesaugi. Norėdami tęsti:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="SmartScreen dialogo langas „Windows apsaugojo jūsų kompiuterį“ su paryškinta nuoroda „Daugiau informacijos“" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="SmartScreen dialogo langas išplėtus „Daugiau informacijos“, rodantis mygtuką „Vis tiek vykdyti“" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>Pirmasis paleidimas macOS sistemoje</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Pirmasis paleidimas Linux sistemoje</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Privatumas

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>DUK

<details><summary><strong>Ar tikrai nemokama?</strong></summary><br/>Taip — licencija GPLv3, jokio mokamo plano, jokių funkcijų apribojimų.</details>
<details><summary><strong>Kokios kokybės vaizdo įrašus galiu atsisiųsti?</strong></summary><br/>Bet ką, ką pateikia YouTube: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, taip pat tik garsą. 60 kadrų/s ir HDR srautai išsaugomi tokie, kokie yra, o žingsnis po žingsnio atsisiuntimas leidžia pasirinkti AV1, VP9 arba H.264 kiekvienoje skiriamojoje gebos.</details>
<details><summary><strong>Ar galiu išgauti tik garsą kaip MP3?</strong></summary><br/>Taip. Formatų meniu pasirinkite *tik garsas* ir rinkitės MP3, M4A/AAC, Opus arba WAV.</details>
<details><summary><strong>Kaip atsisiųsti vaizdo įrašus, kuriems reikia YouTube paskyros?</strong></summary><br/>Vieną kartą prisijunkite skirtuke Naršymas. Tada Creelbox galės atsisiųsti vaizdo įrašus, kuriuos gali žiūrėti jūsų paskyra: jūsų privačius vaizdo įrašus, amžiaus apribojimą turinčius vaizdo įrašus, jei paskyra patvirtinta pagal amžių, ir jūsų „Žiūrėti vėliau“ bei „Patikę“ sąrašus. Prisijungimas naudojamas tik tada, kai atsisiuntimas nepavyksta dėl priežasties, kurią gali ištaisyti paskyra; viskas kita atsisiunčiama kaip anksčiau. Tai yra pasirinkimas **Prisijungimas per Naršymą**, slapukų parametruose išvardytas pirmas ir pažymėtas Rekomenduojama, o Creelbox jį pasirenka už jus, kai pirmą kartą atveriate Naršymą. yt-dlp wiki pažymi, kad [automatizavimas su prisijungimu gali pažymėti Google paskyrą](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), todėl antrinė paskyra yra saugesnis pasirinkimas.</details>
<details><summary><strong>Ar ji toliau veiks, kai YouTube kažką pakeis?</strong></summary><br/>yt-dlp atnaujinamas automatiškai paleidžiant, o Creelbox greitai išleidžia pataisas, kai YouTube kažką pakeičia. Kai atsisiuntimui reikia prisijungimo, Creelbox naudoja jūsų prisijungimą per Naršymą, jei ten prisijungėte, o slapukai iš failo ar jūsų naršyklės yra pasiekiami slapukų parametruose.</details>
<details><summary><strong>Kuriomis kalbomis prieinama Creelbox?</strong></summary><br/>50 kalbų iškart po diegimo: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox pirmą kartą paleidus automatiškai aptinka jūsų operacinės sistemos kalbą, o perjungti galite bet kada kalbos parinkikliu įrankių juostoje. Vykdymo metu naudojami lokalės JSON failai yra src/shared/i18n/locales/, o vertėjams skirti PO katalogai — i18n/locales/ — atverkite PR GitHub, kad prisidėtumėte.</details>
<details><summary><strong>Ar reikia dar kažką įdiegti?</strong></summary><br/>Ne. yt-dlp, ffmpeg ir ffprobe automatiškai atsisiunčiami pirmą kartą paleidus ir išsaugomi jūsų kompiuteryje. Po to papildomos sąrankos nereikia.</details>
<details><summary><strong>Ar galiu atsisiųsti grojaraščius ar ištisus kanalus?</strong></summary><br/>Taip — ir vienus, ir kitus. Įklijuokite grojaraščio arba kanalo URL (pvz., `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); pasirinkite, kiek įrašų nuskaityti, tada įtraukite visą sąrašą į eilę arba pasirinkite konkrečius vaizdo įrašus. Datos intervalo filtrai bus netrukus.</details>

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

## <a id="under-the-hood"></a>Technologijos

<details>
<summary><strong>Technologijos</strong></summary>

- **Electron** — daugiaplatformis darbalaukio programos apvalkalas
- **React 19** + **TypeScript** — naudotojo sąsaja
- **Tailwind CSS v4** — stiliai
- **Zustand** — būsenos valdymas
- **yt-dlp** + **ffmpeg** — atsisiuntimo ir maišymo variklis (abu parsisiunčiami veikimo metu: yt-dlp nuolat atnaujinamas, o ffmpeg/ffprobe įdiegiami vieną kartą ir išlieka po atnaujinimų)
- **Vite** + **electron-vite** — kūrimo įrankiai
- **Vitest** + **Playwright** — vienetų ir visapusiški (end-to-end) testai

</details>

<details>
<summary><strong>Kūrimas iš šaltinio kodo</strong></summary>

### Reikalavimai — visoms platformoms

| Įrankis | Versija | Diegimas |
| ------- | ------- | -------- |
| Git     | bet kuri | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` arba `.node-version` |
| Bun     | 1.4.2  | `mise install` arba `package.json` `packageManager` |

Rekomenduojama: įdiekite `mise`, tada saugykloje paleiskite `mise install`. Be mise prieš `bun run bootstrap` rankiniu būdu aktyvuokite Node.js pagal `.node-version` ir Bun pagal `package.json`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Perkuriant gimtąsias priklausomybes gali prireikti Visual Studio Build Tools ir Python.

### macOS

```bash
brew install mise
xcode-select --install
```

Nuklonavę saugyklą, joje paleiskite `mise trust && mise install`. Jei jūsų apvalkalas jau naudoja `fnm`, `nvm` arba Homebrew Bun, aktyvuokite mise faile `~/.zshrc`, kad Creelbox gautų Node.js 24.21.0 ir Bun 1.4.2:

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

# Kūrimo ir Electron vykdymo priklausomybės
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# Tik E2E testams (Electron reikia ekrano)
sudo apt install -y xvfb
```

### Klonavimas ir paleidimas

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # rekomenduojama; praleiskite, jei rankiniu būdu aktyvavote prisegtus įrankius
bun run bootstrap
bun run doctor
bun run dev            # Electron programa su Vite atvaizdavimo sluoksniu
```

### Platinamojo paketo kūrimas

```bash
bun run build        # tipų tikrinimas + kompiliavimas
bun run dist         # paketas dabartinei OS
bun run dist:win     # Windows paketai palaikomame kompiuteryje
```

> `bun run bootstrap` įdiegia priklausomybes, perkuria Electron programos priklausomybes, patikrina Electron, paruošia integruotus ffmpeg/ffprobe kūrimui ir įdiegia Playwright Chromium. Išleidžiamosios versijos yt-dlp, ffmpeg ir ffprobe valdo veikimo metu jūsų programos duomenų aplanke; nė vienas jų nėra įtrauktas į diegimo programą.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Naudojimo sąlygos

Creelbox yra įrankis tik asmeniniam, privačiam naudojimui. Esate vienintelis atsakingas už tai, kad jūsų atsisiuntimai atitiktų YouTube [paslaugų teikimo sąlygas](https://www.youtube.com/t/terms) ir jūsų jurisdikcijos autorių teisių įstatymus. Nenaudokite Creelbox atsisiųsti, atkurti ar platinti turinio, kurio neturite teisės naudoti. Kūrėjai neprisiima atsakomybės už netinkamą naudojimą.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Sukurta su rūpesčiu: <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Paskutinį kartą atnaujinta: 2026-12-14.</sub>

</div>
