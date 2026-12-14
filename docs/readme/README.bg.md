<div align="center">
  <img src="../../build/banners/bg-6c9225e873.jpg" alt="Поставете връзка или просто разглеждайте. Екранът за URL и вграденият браузър на Creelbox с изтегляне в ход." width="1200" />

# Creelbox

Безплатна програма с отворен код за изтегляне от YouTube и над 2000 сайта, с вграден браузър. За Windows, macOS и Linux.

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Инсталирайте Creelbox**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![Издание](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![Изграждане](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![Лиценз](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![Езици](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**Прочетете на:** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · **Български** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/bg/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/bg/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## Съдържание

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [Инсталиране и първо стартиране](#install)
- [Поверителност](#privacy)
- [Често задавани въпроси](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [Изградено с](#under-the-hood)
- [Contributing](#contributing)
- [Условия за ползване](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/bg/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/bg/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/bg/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/bg/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/bg/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/bg/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/bg/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/bg/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/bg/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>Инсталиране и първо стартиране

**Изисквания:** Windows 10/11 · macOS 13+ (Intel или Apple Silicon) · Linux (AppImage, Flatpak или tar.gz).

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

Изданията са само за x86_64. Нямате `curl`? Заменете `curl -fsSL` с `wget -qO-`.

| Платформа | Директно изтегляне |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**Всички файлове от изданието →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Първо стартиране в Windows</strong></summary>

При първо стартиране може да видите **„Windows защити компютъра ви“** или **„Неизвестен издател“.** Това важи и за `Creelbox-win-x64-Setup.exe`, и за `Creelbox-win-x64-Portable.exe`. Creelbox е безплатен и с отворен код, а изданията за Windows не са подписани с платен сертификат, затова SmartScreen ги отбелязва. Това **не** означава автоматично, че Creelbox е опасен. За да продължите:

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="Диалогът на SmartScreen „Windows защити компютъра ви“ с открояваща се връзка „Повече информация“" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="Диалогът на SmartScreen след разгъване на „Повече информация“, с показан бутон „Изпълни въпреки това“" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>Първо стартиране в macOS</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Първо стартиране в Linux</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>Поверителност

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>Често задавани въпроси

<details><summary><strong>Наистина ли е безплатно?</strong></summary><br/>Да — лиценз GPLv3, без платено ниво, без заключени функции.</details>
<details><summary><strong>Какво качество на видеото мога да изтеглям?</strong></summary><br/>Всичко, което YouTube предлага: 8K (4320p), 4K UHD (2160p), 1440p, 1080p, 720p, 480p, 360p, плюс само аудио. Потоците с 60 fps и HDR се запазват непроменени, а пошаговото изтегляне ви позволява да изберете AV1, VP9 или H.264 при всяка разделителна способност.</details>
<details><summary><strong>Мога ли да извлека само аудиото като MP3?</strong></summary><br/>Да. Изберете *само аудио* в менюто с формати и изберете MP3, M4A/AAC, Opus или WAV.</details>
<details><summary><strong>Как да изтеглям видеа, които изискват акаунт в YouTube?</strong></summary><br/>Влезте веднъж в раздела „Разглеждане“. След това Creelbox може да изтегля видеа, които акаунтът ви може да гледа: частните ви видеа, видеа с възрастово ограничение, ако акаунтът е с потвърдена възраст, и списъците ви „Гледане по-късно“ и „Харесани“. Използва влизането само когато изтеглянето не успее по причина, която акаунтът може да поправи; всичко останало се изтегля както преди. Това е изборът **Влизане в „Разглеждане“**, изброен първи и отбелязан като „Препоръчва се“ в настройките за бисквитки, а Creelbox го избира вместо вас при първото отваряне на „Разглеждане“. Уикито на yt-dlp отбелязва, че [автоматизацията с влизане може да отбележи акаунт в Google](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies), така че резервният акаунт е по-безопасният избор.</details>
<details><summary><strong>Ще продължи ли да работи, когато YouTube промени нещо?</strong></summary><br/>yt-dlp се обновява автоматично при стартиране, а Creelbox бързо издава поправки, когато YouTube промени нещо. Когато изтегляне изисква влизане, Creelbox използва влизането ви в „Разглеждане“, ако сте влезли там, а в настройките за бисквитки има и бисквитки от файл или от браузъра ви.</details>
<details><summary><strong>На какви езици е наличен Creelbox?</strong></summary><br/>50 езика, наготово: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文. Creelbox автоматично разпознава езика на операционната ви система при първо стартиране и можете да го смените по всяко време от избора на език в лентата с инструменти. JSON файловете с локали за изпълнение са в src/shared/i18n/locales/, а PO каталозите за преводачи са в i18n/locales/ — отворете PR в GitHub, за да допринесете.</details>
<details><summary><strong>Нужно ли е да инсталирам още нещо?</strong></summary><br/>Не. yt-dlp, ffmpeg и ffprobe се изтеглят автоматично при първо стартиране и се пазят на компютъра ви. След това не е нужна допълнителна настройка.</details>
<details><summary><strong>Мога ли да изтеглям плейлисти или цели канали?</strong></summary><br/>Да — и двете. Поставете адрес на плейлист или канал (напр. `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`); изберете колко записа да се сканират, след което добавете целия списък в опашката или изберете конкретни видеа. Филтрите по диапазон от дати идват скоро.</details>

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

## <a id="under-the-hood"></a>Изградено с

<details>
<summary><strong>Технологии</strong></summary>

- **Electron** — междуплатформена десктоп обвивка
- **React 19** + **TypeScript** — потребителски интерфейс
- **Tailwind CSS v4** — стилове
- **Zustand** — управление на състоянието
- **yt-dlp** + **ffmpeg** — механизъм за изтегляне и мултиплексиране (и двата се изтеглят по време на работа: yt-dlp се поддържа актуален, ffmpeg/ffprobe се инсталират веднъж и се запазват при обновления)
- **Vite** + **electron-vite** — инструменти за изграждане
- **Vitest** + **Playwright** — модулни и end-to-end тестове

</details>

<details>
<summary><strong>Изграждане от изходен код</strong></summary>

### Предварителни изисквания — всички платформи

| Инструмент | Версия  | Инсталиране |
| ---------- | ------- | ----------- |
| Git        | всяка   | [git-scm.com](https://git-scm.com) |
| Node.js    | 24.21.0 | `mise install` или `.node-version` |
| Bun        | 1.4.2  | `mise install` или `package.json` `packageManager` |

Препоръчва се да инсталирате `mise` и да изпълните `mise install` в клонираното хранилище. Без mise активирайте ръчно Node.js от `.node-version` и Bun от `package.json`, преди да изпълните `bun run bootstrap`.

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Visual Studio Build Tools и Python може да са необходими за native прекомпилиране.

### macOS

```bash
brew install mise
xcode-select --install
```

След клонирането изпълнете `mise trust && mise install` в хранилището. Ако обвивката ви вече използва `fnm`, `nvm` или Bun от Homebrew, активирайте mise в `~/.zshrc`, за да получи Creelbox Node.js 24.21.0 и Bun 1.4.2:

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

# Зависимости за изграждане и за изпълнение на Electron
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# Само за E2E тестове (Electron изисква дисплей)
sudo apt install -y xvfb
```

### Клониране и стартиране

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # препоръчително; пропуснете, ако сте активирали ръчно фиксираните инструменти
bun run bootstrap
bun run doctor
bun run dev            # Electron приложение с Vite рендерер
```

### Изграждане на дистрибутив

```bash
bun run build        # проверка на типовете + компилиране
bun run dist         # пакетиране за текущата ОС
bun run dist:win     # пакетиране за цели на Windows, когато се изпълнява на поддържан хост
```

> `bun run bootstrap` инсталира зависимостите, прекомпилира зависимостите на Electron приложението, проверява Electron, подготвя вградените ffmpeg/ffprobe за разработка и инсталира Playwright Chromium. Версиите за разпространение управляват yt-dlp, ffmpeg и ffprobe по време на работа в папката с данни на приложението; никой от тях не е включен в инсталатора.

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>Условия за ползване

Creelbox е инструмент само за лична, частна употреба. Вие носите изключителна отговорност да гарантирате, че изтеглянията ви спазват [Условията за ползване](https://www.youtube.com/t/terms) на YouTube и законите за авторското право във вашата юрисдикция. Не използвайте Creelbox, за да изтегляте, възпроизвеждате или разпространявате съдържание, което нямате право да използвате. Разработчиците не носят отговорност за каквото и да е злоупотреба.

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 · Направено с грижа от <a href="https://github.com/MFayizE">@MFayizE</a>

<sub>Последна актуализация: 2026-12-14.</sub>

</div>
