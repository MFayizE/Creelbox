<div align="center">
  <img src="../../build/banners/ja-62e180b5ae.jpg" alt="リンクを貼り付けるか、そのままブラウズしてください。ダウンロード進行中の Creelbox の URL 画面と内蔵ブラウザー。" width="1200" />

# Creelbox

ブラウザー内蔵の無料・オープンソースのダウンローダー。YouTube と 2000 以上のサイトに対応。Windows、macOS、Linux で使えます。

**No ads. No accounts. No upsell. Nothing leaves your machine but the download itself.**

[**↓ Creelbox をインストール**](#install) &nbsp;·&nbsp; [Build from source](#under-the-hood)

[![リリース](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![ビルド](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![ライセンス](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![対応言語](https://img.shields.io/badge/languages-50-A7FF00?labelColor=071B18)

**言語：** [Afaan Oromoo](README.om.md) · [Bahasa Indonesia](README.id.md) · [Català](README.ca.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Eesti](README.et.md) · [English](../../README.md) · [Español](README.es.md) · [Euskara](README.eu.md) · [Français](README.fr.md) · [Galego](README.gl.md) · [Hrvatski](README.hr.md) · [Italiano](README.it.md) · [Kiswahili](README.sw.md) · [Latviešu](README.lv.md) · [Lietuvių](README.lt.md) · [Magyar](README.hu.md) · [Nederlands](README.nl.md) · [Norsk bokmål](README.nb.md) · [O'zbekcha](README.uz.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md) · [Suomi](README.fi.md) · [Svenska](README.sv.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md) · [አማርኛ](README.am.md) · [עברית](README.he.md) · [العربية](README.ar.md) · [اردو](README.ur.md) · [پښتو](README.ps.md) · [فارسی](README.fa.md) · [বাংলা](README.bn.md) · [हिन्दी](README.hi.md) · [ไทย](README.th.md) · [မြန်မာဘာသာ](README.my.md) · [ខ្មែរ](README.km.md) · [Ελληνικά](README.el.md) · [Български](README.bg.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Українська](README.uk.md) · [中文](README.zh.md) · **日本語** · [한국어](README.ko.md) · [繁體中文](README.zh-Hant.md)

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ja/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ja/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## 目次

- [Three ways to start a download](#three-ways-to-start-a-download)
- [The four screens](#the-four-screens)
- [What it can fetch](#what-it-can-fetch)
- [Sites](#sites)
- [インストールと初回起動](#install)
- [プライバシー](#privacy)
- [よくある質問](#questions)
- [When something goes wrong](#when-something-goes-wrong)
- [技術詳細](#under-the-hood)
- [Contributing](#contributing)
- [利用規約](#terms-of-use) · [Licence](#licence)

## <a id="three-ways-to-start-a-download"></a>Three ways to start a download

| | |
| --- | --- |
| **Paste a link** | Copy an address anywhere and Creelbox has it waiting when you switch to it. One click sends it to the queue with your chosen profile; one more opens the full format picker instead. |
| **Browse to it** | Explore is a real browser inside the app, with tabs. Find the video the way you normally would, then press Download. Right-click any link to send that one instead. |
| **Use the hotkey** | A global shortcut grabs whatever link is on the clipboard without bringing the window forward, so a download can start while you keep reading. |

## <a id="the-four-screens"></a>The four screens

### URL

Where a link becomes a download. Paste one and Creelbox reads what is actually there — a single video, a playlist, a channel, a live stream — and offers the choices that fit it. Several links at once are fine: each gets its own row.

<div align="center"><img src="../../build/screenshots/ja/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### Explore

A browser with its own tabs, each one live: leave a tab and come back to find it where you left it, still scrolled, still playing. Sign in to a site here and Creelbox can fetch what your own account can see, with no cookie file to export. A detector lists every playable stream on the page.

<div align="center"><img src="../../build/screenshots/ja/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### Downloads

Everything in flight and everything finished, as a table you can sort and search or as cards. Filter by state, by what a row saves, or by the site it came from. Tick several and act on them together. Each row carries the one action its state calls for, and the panel beside it holds the detail, the files written, and the log of what actually happened.

<div align="center"><img src="../../build/screenshots/ja/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### Profiles

A profile is a saved answer to "how should this be downloaded" — format, quality, subtitles, where it lands, how it is named. Pin the ones you use, switch between them from any screen, and set a different one per playlist item when a single answer will not do.

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ja/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ja/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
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
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ja/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="../../build/screenshots/ja/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### Choosing what to take

- **Part of a video** — drag a range, or pick chapters, with an exact cut when you need the frame
- **Playlists and channels** — all of it, the first N, or the ones you tick
- **Subtitles** in any language the site has, embedded or beside the file, with automatic captions when there is nothing else
- **SponsorBlock** segments marked as chapters or cut out
- **Thumbnails, chapters and metadata** written into the file

<div align="center"><img src="../../build/screenshots/ja/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### Where it goes

- A folder per profile, or one for everything
- Filenames from a template — title, uploader, date, resolution, index
- Playlists kept as folders, with an `.m3u` beside them
- Several downloads at once, with a speed cap if you want one

<div align="center"><img src="../../build/screenshots/ja/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>Sites

YouTube is the one Creelbox knows best, and the one its sign-in flow is built around. Everything yt-dlp supports works too — over two thousand sites, from Vimeo and SoundCloud to Twitch and Bandcamp. Paste a link and Creelbox will tell you what it found.

## <a id="install"></a>インストールと初回起動

**動作環境：** Windows 10/11 · macOS 13+（Intel または Apple Silicon）· Linux（AppImage、Flatpak、tar.gz）。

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

ビルドは x86_64 のみです。`curl` がない場合は `curl -fsSL` を `wget -qO-` に置き換えてください。

| プラットフォーム | フォーマット |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**最新リリースを入手 →**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>Windows 初回起動</strong></summary>

初回起動時に **«Windows protected your PC»** または **«Unknown publisher»** が表示されることがあります。これは `Creelbox-win-x64-Setup.exe` と `Creelbox-win-x64-Portable.exe` の両方に該当します。Creelbox は無料のオープンソースソフトウェアであり、Windows ビルドには有料の証明書によるコード署名がないため、SmartScreen がフラグを立てます。これは Creelbox が危険であることを**自動的に**意味するわけではありません。続行するには：

<div align="center">
  <img src="../../build/win-smartscreen-more-info.png" width="46%" alt="SmartScreen "Windows protected your PC" dialog with the "More info" link highlighted" />
  <img src="../../build/win-smartscreen-run-anyway.png" width="46%" alt="SmartScreen dialog after expanding More info, showing the "Run anyway" button" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>macOS 初回起動</strong></summary>

The Homebrew cask handles this for you. If you downloaded the `.dmg` directly, macOS will say the app cannot be checked; open it from Finder with **Control-click → Open**, or clear the quarantine flag:

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>Linux 初回起動</strong></summary>

The AppImage needs the executable bit (`chmod +x`). Flatpak and tar.gz builds run as they are. On Wayland, Creelbox uses the portal for file dialogs.

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>プライバシー

- **Nothing is sent anywhere.** No telemetry, no analytics, no crash reporting, no account. The only traffic Creelbox makes is to the sites you point it at, and to GitHub for its own updates and for yt-dlp and FFmpeg.
- **Sign-ins stay on your machine.** When you sign in inside Explore, the session lives in a browser profile on your disk, in its own partition. Creelbox never reads it out, never copies it, and never uploads it.
- **Downloads are local.** The files are fetched by yt-dlp and muxed by FFmpeg on your own machine. There is no server in the middle and no queue shared with anyone.
- **Your library is yours.** The queue and the profiles are plain files under your user data folder. Delete them and Creelbox forgets.

## <a id="questions"></a>よくある質問

<details><summary><strong>本当に無料ですか？</strong></summary><br/>はい — GPLv3 ライセンス、プレミアム層なし、機能ゲートなし。</details>
<details><summary><strong>どの動画品質をダウンロードできますか？</strong></summary><br/>YouTube が提供するすべて：8K（4320p）、4K UHD（2160p）、1440p、1080p、720p、480p、360p、音声のみ。60 fps と HDR ストリームはそのまま保存され、ステップ式のダウンロードでは解像度ごとに AV1、VP9、H.264 を選べます。</details>
<details><summary><strong>音声を MP3 として抽出できますか？</strong></summary><br/>はい。形式メニューで*音声のみ*を選び、MP3、M4A/AAC、Opus、WAV を選択できます。</details>
<details><summary><strong>YouTube アカウントが必要な動画はどうやってダウンロードしますか？</strong></summary><br/>「探索」タブで一度サインインしてください。すると Creelbox は、アカウントで視聴できる非公開動画、年齢確認済みアカウントなら年齢制限付き動画、「後で見る」や「高く評価した動画」のリストもダウンロードできます。サインインはアカウントで解決できる理由でダウンロードに失敗したときだけ使われ、それ以外は従来どおりダウンロードされます。これは Cookie 設定の **探索サインイン** で、先頭に表示され「おすすめ」と示されており、初めて探索を開いたときに Creelbox が自動で選択します。yt-dlp の wiki は [サインイン状態での自動化が Google アカウントにフラグを立てる可能性がある](https://github.com/yt-dlp/yt-dlp/wiki/Extractors#exporting-youtube-cookies) と注意しているため、サブアカウントの利用が安全です。</details>
<details><summary><strong>YouTube が変更したら使えなくなりますか？</strong></summary><br/>yt-dlp は起動時に自動更新され、YouTube に変更があれば Creelbox も迅速に修正をリリースします。ダウンロードにサインインが必要な場合は、探索でサインインしていれば Creelbox がそのサインインを使い、Cookie 設定ではファイルやブラウザーの Cookie も利用できます。</details>
<details><summary><strong>Creelbox は何言語に対応していますか？</strong></summary><br/>すぐに使える 50 言語: Afaan Oromoo · Bahasa Indonesia · Català · Čeština · Dansk · Deutsch · Eesti · English · Español · Euskara · Français · Galego · Hrvatski · Italiano · Kiswahili · Latviešu · Lietuvių · Magyar · Nederlands · Norsk bokmål · O'zbekcha · Polski · Português · Română · Slovenčina · Slovenščina · Suomi · Svenska · Tiếng Việt · Türkçe · አማርኛ · עברית · العربية · اردو · پښتو · فارسی · বাংলা · हिन्दी · ไทย · မြန်မာဘာသာ · ខ្មែរ · Ελληνικά · Български · Русский · Српски · Українська · 中文 · 日本語 · 한국어 · 繁體中文。 Creelbox は初回起動時にオペレーティング システムの言語を自動検出し、ツールバーの言語ピッカーからいつでも切り替えられます。 Runtime locale JSON は src/shared/i18n/locales/ にあり、翻訳者向けの PO catalog は i18n/locales/ にあります。貢献するには GitHub で PR を開いてください。</details>
<details><summary><strong>他に何かインストールが必要ですか？</strong></summary><br/>いいえ。yt-dlp、ffmpeg、ffprobe は初回起動時に自動ダウンロードされ、マシンにキャッシュされます。それ以降は追加のセットアップ不要です。</details>
<details><summary><strong>プレイリストやチャンネル全体をダウンロードできますか？</strong></summary><br/>はい、どちらも対応しています。プレイリストまたはチャンネルのURL（例: `youtube.com/@handle`, `/channel/UC…`, `/c/Name`, `/user/Old`）を貼り付け、スキャンする件数を選んでから、リスト全体をキューに入れるか特定の動画を選べます。日付範囲フィルターは近日対応予定です。</details>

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

## <a id="under-the-hood"></a>技術詳細

<details>
<summary><strong>スタック</strong></summary>

- **Electron** — クロスプラットフォームのデスクトップシェル
- **React 19** + **TypeScript** — UI
- **Tailwind CSS v4** — スタイリング
- **Zustand** — 状態管理
- **yt-dlp** + **ffmpeg** — ダウンロード・マルチプレクサエンジン（どちらも実行時に取得：yt-dlp は最新に保たれ、ffmpeg/ffprobe は一度だけインストールされアップデート後も維持）
- **Vite** + **electron-vite** — ビルドツール
- **Vitest** + **Playwright** — ユニットテスト・E2E テスト

</details>

<details>
<summary><strong>ソースからビルド</strong></summary>

### 前提条件 — 全プラットフォーム共通

| ツール  | バージョン | インストール |
| ------- | ------- | ------- |
| Git     | 任意    | [git-scm.com](https://git-scm.com) |
| Node.js | 24.21.0 | `mise install` または `.node-version` |
| Bun     | 1.4.2  | `mise install` または `package.json` `packageManager` |

推奨: `mise` をインストールし、checkout 内で `mise install` を実行します。mise を使わない場合は、`bun run bootstrap` の前に `.node-version` の Node.js と `package.json` の Bun を手動で有効化してください。

### Windows

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

ネイティブ rebuild には Visual Studio Build Tools と Python が必要になる場合があります。

### macOS

```bash
brew install mise
xcode-select --install
```

clone 後、checkout 内で `mise trust && mise install` を実行してください。shell がすでに `fnm`、`nvm`、または Homebrew の Bun を使っている場合は、Creelbox が Node.js 24.21.0 と Bun 1.4.2 を使うように `~/.zshrc` で mise を有効化してください：

```bash
printf '
# mise
if command -v mise >/dev/null 2>&1; then
  eval "$(mise activate zsh)"
fi
' >> ~/.zshrc
exec zsh
```

### Linux（Ubuntu / Debian）

```bash
curl -fsSL https://bun.sh/install | bash

# ビルド + Electron ランタイム依存
sudo apt install -y build-essential python3 tar libgtk-3-0 libnss3 libasound2t64

# E2E テストのみ（Electron にはディスプレイが必要）
sudo apt install -y xvfb
```

### クローンして実行

```bash
git clone https://github.com/MFayizE/Creelbox
cd Creelbox
mise trust
mise install           # 推奨。固定バージョンのツールを手動で有効化済みならスキップ
bun run bootstrap
bun run doctor
bun run dev            # Vite renderer に接続した Electron アプリ
```

### 配布パッケージのビルド

```bash
bun run build        # 型チェック + コンパイル
bun run dist         # 現在の OS 向けパッケージ
bun run dist:win     # 対応ホストで Windows ターゲットをパッケージ
```

> `bun run bootstrap` は依存関係をインストールし、Electron アプリ依存を rebuild し、Electron を検証し、開発用の埋め込み ffmpeg/ffprobe を準備し、Playwright Chromium をインストールします。リリースビルドでは、yt-dlp・ffmpeg・ffprobe は実行時にアプリデータフォルダで管理され、いずれもインストーラーには含まれません。

</details>

## <a id="contributing"></a>Contributing

Issues and pull requests are welcome. `CONTRIBUTING.md` has the house rules — conventional commits, a changelog fragment per change, English-only string changes, and the checks that must pass. `AGENTS.md` describes how the codebase is meant to hang together.

## <a id="terms-of-use"></a>利用規約

Creelbox は個人的・私的利用のみを目的としたツールです。ダウンロードが YouTube の[利用規約](https://www.youtube.com/t/terms)およびあなたの法域の著作権法に準拠することはあなた自身の責任です。権利を持たないコンテンツのダウンロード・複製・配布に Creelbox を使用しないでください。開発者は誤用に対して一切の責任を負いません。

## <a id="licence"></a>Licence

Creelbox is free software under the **GNU GPL v3 or later**: use it, study it, change it, pass it on. It began as a fork of a GPLv3 project by Antonio Orionus, whose copyright notices are kept in `LICENSE` and `THIRD_PARTY_NOTICES.txt` as that licence requires; Creelbox is not that project, carries none of its branding, and is neither endorsed nor supported by its author. Bugs here belong in [this repository](https://github.com/MFayizE/Creelbox/issues).

<div align="center">

GPLv3 ライセンス · <a href="https://github.com/MFayizE">@MFayizE</a> が心を込めて制作

<sub>最終更新：2026-12-14。</sub>

</div>
