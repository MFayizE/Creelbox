<div align="center">
  <img src="../../build/banners/gl-19dee59628.jpg" alt="Pega unha ligazón ou simplemente navega. A pantalla de URL e o navegador integrado de Creelbox, cunha descarga en curso." width="1200" />

# Creelbox

Descargador gratuíto e de código aberto para YouTube e máis de 2000 sitios, cun navegador integrado. Para Windows, macOS e Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Instalar Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Versión](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Compilación](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Licenza](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Idiomas](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Ler en:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · **Galego** · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/gl/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/gl/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Contido

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Instalación e primeiro inicio](#install)
- [Privacidade](#privacy)
- [Preguntas frecuentes](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Feito con](#under-the-hood)
- [Contributing](#contributing)
- [Termos de uso](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/gl/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/gl/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/gl/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/gl/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/gl/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/gl/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/gl/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/gl/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/gl/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Instalación e primeiro inicio

**Requisitos:** Windows 10/11 · macOS 13+ (Intel ou Apple Silicon) · Linux (AppImage, Flatpak ou tar.gz).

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

As compilacións son só x86_64. Non tes `curl`? Cambia `curl -fsSL` por `wget -qO-`.

| Plataforma | Descarga directa |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Todos os recursos da versión →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Primeiro inicio en Windows</strong></summary>

No primeiro inicio pode que vexas **«Windows protexeu o teu PC»** ou **«Editor descoñecido»**. Isto afecta tanto a `Creelbox-win-x64-Setup.exe` como a `Creelbox-win-x64-Portable.exe`. Creelbox é gratuíto e de código aberto e as compilacións de Windows non están asinadas cun certificado de pagamento, e por iso SmartScreen as marca. **Non** significa automaticamente que Creelbox non sexa seguro. Para continuar:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="Diálogo «Windows protexeu o teu PC» de SmartScreen co enlace «Máis información» resaltado" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="Diálogo de SmartScreen despois de expandir Máis información, co botón «Executar de todos os xeitos»" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>Primeiro inicio en macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Primeiro inicio en Linux</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Privacidade

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>Preguntas frecuentes

<details><summary><strong>É realmente gratuíto?</strong></summary><br/>Si — licenza GPLv3, sen nivel premium, sen funcións bloqueadas.</details>
<details><summary><strong>Que calidades de vídeo podo descargar?</strong></summary><br/>Todo o que serve YouTube: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, ademais de só audio. Os fluxos de 60 fps e HDR consérvanse tal cal, e a descarga paso a paso permíteche escoller AV1, VP9 ou H.264 en cada resolución.</details>
<details><summary><strong>Podo extraer só o audio como MP3?</strong></summary><br/>Si. Escolle *só audio* no menú de formato e elixe MP3, M4A/AAC, Opus ou WAV.</details>
<details><summary><strong>Como descargo vídeos que requiren unha conta de YouTube?</strong></summary><br/>Inicia sesión unha vez na lapela Explorar. Creelbox poderá entón descargar vídeos que a túa conta pode ver: os teus vídeos privados, vídeos con restrición de idade se a conta ten a idade verificada, e as túas listas Ver máis tarde e Gústame. Usa o inicio de sesión só cando unha descarga falla de xeito que unha conta pode arranxar; todo o demais descárgase como antes. Esta é a opción **Inicio de sesión en Explorar**, a primeira da lista e marcada como Recomendado na configuración das cookies, e Creelbox escóllea por ti a primeira vez que abras Explorar. A wiki de yt-dlp advirte de que [a automatización con sesión iniciada pode marcar unha conta de Google](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), así que unha conta secundaria é a opción máis segura.</details>
<details><summary><strong>Seguirá funcionando cando YouTube cambie algo?</strong></summary><br/>yt-dlp actualízase automaticamente ao iniciarse, e Creelbox publica correccións axiña cando YouTube cambia algo. Cando unha descarga precisa iniciar sesión, Creelbox usa o teu inicio de sesión de Explorar se iniciaches sesión alí, e na configuración das cookies están dispoñibles as cookies dun ficheiro ou do teu navegador.</details>
<details><summary><strong>En que idiomas está dispoñible Creelbox?</strong></summary><br/>50 idiomas, de serie: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox detecta automaticamente o idioma do teu sistema operativo no primeiro inicio e podes cambialo en calquera momento desde o selector de idioma da barra de ferramentas. O JSON de configuración rexional en execución está en src/shared/i18n/locales/, e os catálogos PO para tradutores están en i18n/locales/ — abre un PR en GitHub para contribuír.</details>
<details><summary><strong>Teño que instalar algo máis?</strong></summary><br/>Non. yt-dlp, ffmpeg e ffprobe descárganse automaticamente no primeiro inicio e gárdanse na túa máquina. Despois diso non fai falta ningunha configuración extra.</details>
<details><summary><strong>Podo descargar listas de reprodución ou canles enteiras?</strong></summary><br/>Si, as dúas cousas. Pega a URL dunha lista de reprodución ou dunha canle (p. ex. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); escolle cantas entradas examinar e despois pon en cola toda a lista ou escolle vídeos concretos. Os filtros por intervalo de datas chegarán pronto.</details>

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

## <a id="under-the-hood"></a>Feito con

<details>
<summary><strong>Tecnoloxía</strong></summary>

- **Electron** — contedor de escritorio multiplataforma
- **React 19** + **TypeScript** — interface de usuario
- **Tailwind CSS v4** — estilos
- **Zustand** — xestión do estado
- **yt-dlp** + **ffmpeg** — motor de descarga e muxing (ambos se obteñen en execución: yt-dlp mantense actualizado; ffmpeg/ffprobe instálanse unha soa vez e consérvanse entre actualizacións)
- **Vite** + **electron-vite** — ferramentas de compilación
- **Vitest** + **Playwright** — probas unitarias e de extremo a extremo

</details>

<details>
<summary><strong>Compilar desde o código fonte</strong></summary>

### Requisitos previos — todas as plataformas

| Ferramenta | Versión | Instalación |
| ---------- | ------- | ----------- |
| Git        | calquera | [git-scm.com](https://git-scm.com) |
| Node.js    | 24.21.0 | `mise install` ou `.node-version` |
| Bun        | 1.4.2   | `mise install` ou `package.json` `packageManager` |

Recomendado: instala `mise` e despois executa `mise install` no checkout. Sen mise, activa manualmente Node.js desde `.node-version` e Bun desde `package.json` antes de `bun run bootstrap`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Pode que fagan falta Visual Studio Build Tools e Python para as recompilacións nativas.

### macOS

```bash
brew install mise
xcode-select --install
```

Despois de clonar, executa `mise trust && mise install` desde o checkout. Se o teu shell xa usa `fnm`, `nvm` ou un Bun de Homebrew, activa mise en `~/.zshrc` para que Creelbox use Node.js 24.21.0 e Bun 1.4.2:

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

# Dependencias de compilación e de execución de Electron
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# Só para probas E2E (Electron precisa unha pantalla)
sudo apt install -y xvfb
```

### Clonar e executar

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # recomendado; omítea se activaches manualmente as ferramentas fixadas
bun run bootstrap
bun run doctor
bun run dev            # aplicación Electron co renderer de Vite
```

### Crear un distribuíble

```bash
bun run build        # typecheck + compile
bun run dist         # empaqueta para o SO actual
bun run dist:win     # empaqueta os destinos de Windows nun host compatible
```

> `bun run bootstrap` instala as dependencias, recompila as dependencias da aplicación Electron, verifica Electron, prepara ffmpeg/ffprobe integrados para o desenvolvemento e instala Playwright Chromium. As compilacións de publicación xestionan yt-dlp, ffmpeg e ffprobe en execución no cartafol de datos da túa aplicación; ningunha delas vai dentro do instalador.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Termos de uso

Creelbox é unha ferramenta só para uso persoal e privado. Es o único responsable de asegurar que as túas descargas cumpran os [Termos do servizo](https://www.youtube.com/t/terms) de YouTube e as leis de dereitos de autor da túa xurisdición. Non uses Creelbox para descargar, reproducir ou distribuír contido que non teñas dereito a usar. Os desenvolvedores non se fan responsables de ningún mal uso.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Feito con coidado por <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Última actualización: 2026-12-14.</sub>

</div>
