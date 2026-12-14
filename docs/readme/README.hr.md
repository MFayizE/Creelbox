<div align="center">
  <img src="../../build/banners/hr-2fd40fdd01.jpg" alt="Zalijepite poveznicu ili jednostavno pregledavajte web. Zaslon za unos URL-a i ugrađeni preglednik programa Creelbox s preuzimanjem u tijeku." width="1200" />

# Creelbox

Besplatan program otvorenog koda za preuzimanje s YouTubea i više od 2000 web-mjesta, s ugrađenim preglednikom. Za Windows, macOS i Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Instalirajte Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Izdanje](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Izgradnja](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Licencija](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Jezici](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Čitajte na jeziku:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · **Hrvatski** · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/hr/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/hr/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Sadržaj

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Instalacija i prvo pokretanje](#install)
- [Privatnost](#privacy)
- [Česta pitanja](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Izrađeno pomoću](#under-the-hood)
- [Contributing](#contributing)
- [Uvjeti korištenja](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/hr/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/hr/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/hr/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/hr/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/hr/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/hr/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/hr/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/hr/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/hr/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Instalacija i prvo pokretanje

**Zahtjevi:** Windows 10/11 · macOS 13+ (Intel ili Apple Silicon) · Linux (AppImage, Flatpak ili tar.gz).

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

Izdanja su samo za x86_64. Nemate `curl`? Zamijenite `curl -fsSL` s `wget -qO-`.

| Platforma | Izravno preuzimanje |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Sve datoteke izdanja →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Prvo pokretanje u sustavu Windows</strong></summary>

Pri prvom pokretanju možda ćete vidjeti **„Windows je zaštitio vaše računalo”** ili **„Nepoznati izdavač”.** To vrijedi i za `Creelbox-win-x64-Setup.exe` i za `Creelbox-win-x64-Portable.exe`. Creelbox je besplatan i otvorenog koda, a Windows izdanja nisu potpisana plaćenim certifikatom, zbog čega ih SmartScreen označava. To **ne** znači automatski da Creelbox nije siguran. Za nastavak:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="Dijaloški okvir SmartScreena „Windows je zaštitio vaše računalo” s istaknutom poveznicom „Više informacija”" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="Dijaloški okvir SmartScreena nakon proširivanja opcije Više informacija, s prikazanim gumbom „Svejedno pokreni”" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>Prvo pokretanje na macOS-u</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Prvo pokretanje na Linuxu</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Privatnost

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>Česta pitanja

<details><summary><strong>Je li stvarno besplatno?</strong></summary><br/>Da — licencija GPLv3, bez plaćene razine, bez zaključavanja značajki.</details>
<details><summary><strong>Koje kvalitete videozapisa mogu preuzeti?</strong></summary><br/>Sve što YouTube poslužuje: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p te samo audio. Tokovi od 60 sličica u sekundi i HDR zadržavaju se nepromijenjeni, a preuzimanje korak po korak omogućuje odabir AV1, VP9 ili H.264 u svakoj razlučivosti.</details>
<details><summary><strong>Mogu li izdvojiti samo zvuk kao MP3?</strong></summary><br/>Da. U izborniku formata odaberite *samo audio* i izaberite MP3, M4A/AAC, Opus ili WAV.</details>
<details><summary><strong>Kako preuzeti videozapise koji zahtijevaju YouTube račun?</strong></summary><br/>Jednom se prijavite na kartici Istraži. Creelbox tada može preuzimati videozapise koje vaš račun može gledati: vaše privatne videozapise, videozapise s dobnim ograničenjem ako je dob računa potvrđena te vaše popise Za kasnije i Označeno sa sviđa mi se. Prijavu koristi samo kad preuzimanje propadne na način koji račun može popraviti; sve ostalo preuzima se kao i prije. To je izbor **Prijava u Istraži**, naveden prvi i označen kao Preporučeno u postavkama kolačića, a Creelbox ga bira umjesto vas kad prvi put otvorite Istraži. Wiki yt-dlp-a navodi da [automatizacija s prijavom može označiti Google račun](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), pa je sporedni račun sigurniji izbor.</details>
<details><summary><strong>Hoće li nastaviti raditi kad YouTube nešto promijeni?</strong></summary><br/>yt-dlp se pri pokretanju automatski ažurira, a Creelbox brzo objavljuje ispravke kad YouTube nešto promijeni. Kad preuzimanje zahtijeva prijavu, Creelbox koristi vašu prijavu u Istraži ako ste se tamo prijavili, a u postavkama kolačića dostupni su i kolačići iz datoteke ili vašeg preglednika.</details>
<details><summary><strong>Na kojim je jezicima Creelbox dostupan?</strong></summary><br/>50 jezika, odmah po instalaciji: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox pri prvom pokretanju automatski prepoznaje jezik vašeg operacijskog sustava, a možete ga promijeniti u bilo kojem trenutku u biraču jezika na alatnoj traci. JSON datoteke jezika za izvođenje nalaze se u src/shared/i18n/locales/, a PO katalozi za prevoditelje u i18n/locales/ — otvorite PR na GitHubu da pridonesete.</details>
<details><summary><strong>Moram li instalirati još nešto?</strong></summary><br/>Ne. yt-dlp, ffmpeg i ffprobe automatski se preuzimaju pri prvom pokretanju i spremaju na vaše računalo. Nakon toga nije potrebno nikakvo dodatno postavljanje.</details>
<details><summary><strong>Mogu li preuzeti popise za reprodukciju ili cijele kanale?</strong></summary><br/>Da — i jedno i drugo. Zalijepite URL popisa za reprodukciju ili kanala (npr. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); odaberite koliko unosa treba pregledati, zatim stavite u red cijeli popis ili odaberite određene videozapise. Filtri po rasponu datuma stižu uskoro.</details>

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

## <a id="under-the-hood"></a>Izrađeno pomoću

<details>
<summary><strong>Tehnologije</strong></summary>

- **Electron** — višeplatformska ljuska za stolna računala
- **React 19** + **TypeScript** — korisničko sučelje
- **Tailwind CSS v4** — stilovi
- **Zustand** — upravljanje stanjem
- **yt-dlp** + **ffmpeg** — mehanizam za preuzimanje i multipleksiranje (oba se dohvaćaju tijekom rada: yt-dlp se održava ažurnim, a ffmpeg/ffprobe se instaliraju jednom i zadržavaju nakon ažuriranja)
- **Vite** + **electron-vite** — alati za izgradnju
- **Vitest** + **Playwright** — jedinični i end-to-end testovi

</details>

<details>
<summary><strong>Izgradnja iz izvornog koda</strong></summary>

### Preduvjeti — sve platforme

| Alat    | Verzija | Instalacija |
| ------- | ------- | ----------- |
| Git     | bilo koja | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` ili `.node-version` |
| Bun     | 1.4.2  | `mise install` ili `package.json` `packageManager` |

Preporučeno: instalirajte `mise`, a zatim u kloniranom repozitoriju pokrenite `mise install`. Bez mise-a ručno aktivirajte Node.js prema `.node-version` i Bun prema `package.json` prije `bun run bootstrap`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Za ponovnu izgradnju izvornih modula mogu biti potrebni Visual Studio Build Tools i Python.

### macOS

```bash
brew install mise
xcode-select --install
```

Nakon kloniranja u repozitoriju pokrenite `mise trust && mise install`. Ako vaša ljuska već koristi `fnm`, `nvm` ili Bun iz Homebrewa, aktivirajte mise u `~/.zshrc` kako bi Creelbox dobio Node.js 24.21.0 i Bun 1.4.2:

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

# Ovisnosti za izgradnju i Electron
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# Samo za E2E testove (Electronu je potreban zaslon)
sudo apt install -y xvfb
```

### Kloniranje i pokretanje

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # preporučeno; preskočite ako ste ručno aktivirali zadane alate
bun run bootstrap
bun run doctor
bun run dev            # Electron aplikacija uz Vite renderer
```

### Izrada paketa za distribuciju

```bash
bun run build        # provjera tipova + kompilacija
bun run dist         # paket za trenutačni OS
bun run dist:win     # paketi za Windows kad se pokrene na podržanom računalu
```

> `bun run bootstrap` instalira ovisnosti, ponovno gradi ovisnosti Electron aplikacije, provjerava Electron, priprema ugrađene ffmpeg/ffprobe za razvoj i instalira Playwright Chromium. Izdanja upravljaju programima yt-dlp, ffmpeg i ffprobe tijekom rada u mapi s podacima aplikacije; nijedan od njih nije uključen u instalacijski program.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Uvjeti korištenja

Creelbox je alat samo za osobnu, privatnu upotrebu. Isključivo ste odgovorni za osiguravanje da su vaša preuzimanja u skladu s YouTubeovim [Uvjetima pružanja usluge](https://www.youtube.com/t/terms) i zakonima o autorskim pravima vaše jurisdikcije. Ne koristite Creelbox za preuzimanje, reproduciranje ili distribuciju sadržaja koji nemate pravo koristiti. Razvojni programeri nisu odgovorni za bilo kakvu zlouporabu.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Izradio s pažnjom <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Zadnje ažuriranje: 2026-12-14.</sub>

</div>
