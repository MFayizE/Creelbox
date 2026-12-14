<div align="center">
  <img src="../../build/banners/ca-5e9dcf3d42.jpg" alt="Enganxa un enllaç o simplement navega. La pantalla d’URL i el navegador integrat d’Creelbox, amb una descàrrega en curs." width="1200" />

# Creelbox

Descarregador gratuït i de codi obert per a YouTube i més de 2000 llocs, amb navegador integrat. Per a Windows, macOS i Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Instal·la Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Versió](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Compilació](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Llicència](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Idiomes](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Llegeix-ho en:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · **Català** · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ca/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ca/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Contingut

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Instal·lació i primer inici](#install)
- [Privadesa](#privacy)
- [Preguntes freqüents](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Construït amb](#under-the-hood)
- [Contributing](#contributing)
- [Condicions d'ús](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/ca/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/ca/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/ca/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ca/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ca/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ca/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ca/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/ca/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/ca/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Instal·lació i primer inici

**Requisits:** Windows 10/11 · macOS 13+ (Intel o Apple Silicon) · Linux (AppImage, Flatpak o tar.gz).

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

Les compilacions són només x86_64. No tens `curl`? Canvia `curl -fsSL` per `wget -qO-`.

| Plataforma | Descàrrega directa |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Tots els fitxers de la versió →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Primer inici a Windows</strong></summary>

En el primer inici potser veuràs **«Windows ha protegit el teu ordinador»** o **«Editor desconegut»**. Això afecta tant `Creelbox-win-x64-Setup.exe` com `Creelbox-win-x64-Portable.exe`. Creelbox és gratuït i de codi obert, i les compilacions de Windows no estan signades amb un certificat de pagament, per això SmartScreen les marca. **No** vol dir automàticament que Creelbox no sigui segur. Per continuar:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="Diàleg de SmartScreen «Windows ha protegit el teu ordinador» amb l'enllaç «Més informació» ressaltat" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="Diàleg de SmartScreen després d'ampliar Més informació, amb el botó «Executa igualment»" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>Primer inici a macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Primer inici a Linux</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Privadesa

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>Preguntes freqüents

<details><summary><strong>De debò és gratuït?</strong></summary><br/>Sí — amb llicència GPLv3, sense nivell premium, sense funcions bloquejades.</details>
<details><summary><strong>Quines qualitats de vídeo puc baixar?</strong></summary><br/>Tot el que serveix YouTube: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, a més de només àudio. Els fluxos de 60 fps i HDR es conserven tal qual, i la descàrrega pas a pas et deixa triar AV1, VP9 o H.264 a cada resolució.</details>
<details><summary><strong>Puc extreure només l'àudio com a MP3?</strong></summary><br/>Sí. Tria *només àudio* al menú de formats i selecciona MP3, M4A/AAC, Opus o WAV.</details>
<details><summary><strong>Com baixo vídeos que requereixen un compte de YouTube?</strong></summary><br/>Inicia la sessió una vegada a la pestanya Explora. Després Creelbox podrà baixar els vídeos que el teu compte pot veure: els teus vídeos privats, els vídeos amb restricció d'edat si el compte té l'edat verificada i les teves llistes Mira-ho més tard i M'agrada. Fa servir l'inici de sessió només quan una descàrrega falla d'una manera que un compte pot resoldre; tota la resta es baixa com abans. És l'opció **Inici de sessió a Explora**, que apareix primera i marcada com a Recomanada a la configuració de galetes, i Creelbox la tria per tu la primera vegada que obres Explora. La wiki de yt-dlp assenyala que [l'automatització amb sessió iniciada pot fer que es marqui un compte de Google](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), així que un compte secundari és l'opció més segura.</details>
<details><summary><strong>Continuarà funcionant quan YouTube canviï alguna cosa?</strong></summary><br/>yt-dlp s'actualitza automàticament en iniciar-se, i Creelbox publica correccions de pressa quan YouTube canvia alguna cosa. Quan una descàrrega necessita iniciar la sessió, Creelbox fa servir el teu inici de sessió a Explora si hi has iniciat la sessió, i a la configuració de galetes tens disponibles les galetes d'un fitxer o del teu navegador.</details>
<details><summary><strong>En quins idiomes està disponible Creelbox?</strong></summary><br/>50 idiomes, de sèrie: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox detecta automàticament l'idioma del teu sistema operatiu en el primer inici i el pots canviar en qualsevol moment des del selector d'idioma de la barra d'eines. Els JSON de configuració regional d'execució són a src/shared/i18n/locales/, i els catàlegs PO per als traductors són a i18n/locales/ — obre una PR a GitHub per contribuir-hi.</details>
<details><summary><strong>Necessito instal·lar res més?</strong></summary><br/>No. yt-dlp, ffmpeg i ffprobe es baixen automàticament en el primer inici i es desen a la memòria cau de la teva màquina. Després, no cal cap configuració addicional.</details>
<details><summary><strong>Puc baixar llistes de reproducció o canals sencers?</strong></summary><br/>Sí — tots dos. Enganxa l'URL d'una llista de reproducció o d'un canal (p. ex., `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); tria quantes entrades vols examinar i després posa a la cua tota la llista o tria vídeos concrets. Els filtres per interval de dates arribaran aviat.</details>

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

## <a id="under-the-hood"></a>Construït amb

<details>
<summary><strong>Stack</strong></summary>

- **Electron** — shell d'escriptori multiplataforma
- **React 19** + **TypeScript** — interfície d'usuari
- **Tailwind CSS v4** — estils
- **Zustand** — gestió de l'estat
- **yt-dlp** + **ffmpeg** — motor de descàrrega i muxing (tots dos s'obtenen en temps d'execució: yt-dlp es manté actualitzat; ffmpeg/ffprobe s'instal·len una sola vegada i es conserven entre actualitzacions)
- **Vite** + **electron-vite** — eines de compilació
- **Vitest** + **Playwright** — proves unitàries i d'extrem a extrem

</details>

<details>
<summary><strong>Compilar des del codi font</strong></summary>

### Requisits previs — totes les plataformes

| Eina    | Versió  | Instal·lació |
| ------- | ------- | ------------ |
| Git     | qualsevol | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` o `.node-version` |
| Bun     | 1.4.2  | `mise install` o `package.json` `packageManager` |

Recomanat: instal·la `mise` i després executa `mise install` al checkout. Sense mise, activa manualment Node.js des de `.node-version` i Bun des de `package.json` abans de `bun run bootstrap`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Pot ser que calguin Visual Studio Build Tools i Python per a les recompilacions natives.

### macOS

```bash
brew install mise
xcode-select --install
```

Després de clonar, executa `mise trust && mise install` des del checkout. Si el teu shell ja fa servir `fnm`, `nvm` o un Bun instal·lat amb Homebrew, activa mise a `~/.zshrc` perquè Creelbox faci servir Node.js 24.21.0 i Bun 1.4.2:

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

# Dependències de compilació i d'execució d'Electron
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# Només per a les proves E2E (Electron necessita una pantalla)
sudo apt install -y xvfb
```

### Clonar i executar

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recomanat; omet-ho si has activat manualment les eines fixades
bun run bootstrap
bun run doctor
bun run dev            # aplicació Electron amb el renderitzador de Vite
```

### Generar un distribuïble

```bash
bun run build        # comprovació de tipus + compilació
bun run dist         # empaqueta per al sistema operatiu actual
bun run dist:win     # empaqueta per a Windows quan s'executa en un amfitrió compatible
```

> `bun run bootstrap` instal·la les dependències, recompila les dependències de l'aplicació Electron, verifica Electron, prepara ffmpeg/ffprobe incrustats per al desenvolupament i instal·la Chromium de Playwright. Les versions publicades gestionen yt-dlp, ffmpeg i ffprobe en temps d'execució a la carpeta de dades de l'aplicació; cap d'ells no s'inclou dins de l'instal·lador.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Condicions d'ús

Creelbox és una eina només per a ús personal i privat. Ets l'únic responsable d'assegurar que les teves descàrregues compleixin les [Condicions del servei](https://www.youtube.com/t/terms) de YouTube i les lleis de drets d'autor de la teva jurisdicció. No facis servir Creelbox per descarregar, reproduir ni distribuir contingut que no tinguis dret a utilitzar. Els desenvolupadors no es fan responsables de cap mal ús.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Fet amb cura per <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Última actualització: 2026-12-14.</sub>

</div>
