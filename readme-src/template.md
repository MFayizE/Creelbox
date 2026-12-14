<div align="center">
  <img src="{{BANNER_IMAGE}}" alt="{{hero_image_alt}}" width="1200" />

# Creelbox

{{title}}

**{{tagline}}**

[**{{cta_latest}}**](#install) &nbsp;·&nbsp; [{{cta_source}}](#under-the-hood)

[![{{badge_release_alt}}](https://img.shields.io/github/v/release/MFayizE/Creelbox?label=Release&color=A7FF00&labelColor=071B18)](https://github.com/MFayizE/Creelbox/releases/latest) [![{{badge_build_alt}}](https://img.shields.io/github/actions/workflow/status/MFayizE/Creelbox/release.yml?label=Build&labelColor=071B18)](https://github.com/MFayizE/Creelbox/actions/workflows/release.yml) ![{{badge_license_alt}}](https://img.shields.io/badge/licence-GPLv3-A7FF00?labelColor=071B18) ![{{badge_i18n_alt}}](https://img.shields.io/badge/languages-{{LANG_COUNT}}-A7FF00?labelColor=071B18)

**{{read_in_label}}** {{LANG_NAV}}

</div>

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/Main-screenshot.webp" alt="Creelbox — the URL screen with a link ready to download" /></td>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/Explore-browsing-screenshot.webp" alt="Creelbox — Explore browsing a video page, with the download button for the active profile" /></td>
  </tr>
</table>

## {{toc_heading}}

- [{{start_h2}}](#three-ways-to-start-a-download)
- [{{screens_h2}}](#the-four-screens)
- [{{can_h2}}](#what-it-can-fetch)
- [{{sites_h2}}](#sites)
- [{{dl_h2}}](#install)
- [{{privacy_h2}}](#privacy)
- [{{faq_h2}}](#questions)
- [{{trouble_h2}}](#when-something-goes-wrong)
- [{{tech_h2}}](#under-the-hood)
- [{{contrib_h2}}](#contributing)
- [{{tos_h2}}](#terms-of-use) · [{{license_h2}}](#licence)

## <a id="three-ways-to-start-a-download"></a>{{start_h2}}

| | |
| --- | --- |
| **{{start_paste_h3}}** | {{start_paste}} |
| **{{start_browse_h3}}** | {{start_browse}} |
| **{{start_hotkey_h3}}** | {{start_hotkey}} |

## <a id="the-four-screens"></a>{{screens_h2}}

### {{screen_url_h3}}

{{screen_url}}

<div align="center"><img src="build/screenshots/en/Bulk-urls-mode-screenshot.webp" alt="Creelbox — several links pasted at once, each with its own row" width="820" /></div>

### {{screen_explore_h3}}

{{screen_explore}}

<div align="center"><img src="build/screenshots/en/Explore-screenshot.webp" alt="Creelbox — Explore, suggesting a secondary account before you sign in" width="820" /></div>

### {{screen_downloads_h3}}

{{screen_downloads}}

<div align="center"><img src="build/screenshots/en/Downloading-in-parallel-screenshot.webp" alt="Creelbox — the Downloads screen with several transfers running" width="820" /></div>

### {{screen_profiles_h3}}

{{screen_profiles}}

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/Download-profiles-screenshot.webp" alt="Creelbox — the profiles a download can use" /></td>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/Profile-editor-screenshot.webp" alt="Creelbox — editing a profile: format, quality, subtitles, destination and filename" /></td>
  </tr>
</table>

## <a id="what-it-can-fetch"></a>{{can_h2}}

### {{can_quality_h3}}

- {{can_quality_1}}
- {{can_quality_2}}
- {{can_quality_3}}
- {{can_quality_4}}
- {{can_quality_5}}
- {{can_quality_6}}

<table>
  <tr>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/8K-HDR-video-screenshot.webp" alt="Creelbox — the format picker for an 8K HDR 60fps video" /></td>
    <td width="50%" valign="top" align="center"><img src="build/screenshots/en/Multi-lang-audio-support-screenshot.webp" alt="Creelbox — choosing between several audio languages on one video" /></td>
  </tr>
</table>

### {{can_pick_h3}}

- {{can_pick_1}}
- {{can_pick_2}}
- {{can_pick_3}}
- {{can_pick_4}}
- {{can_pick_5}}

<div align="center"><img src="build/screenshots/en/Part-of-video-screenshot.webp" alt="Creelbox — taking part of a video, with a range bar and chapter chips" width="640" /></div>

### {{can_where_h3}}

- {{can_where_1}}
- {{can_where_2}}
- {{can_where_3}}
- {{can_where_4}}

<div align="center"><img src="build/screenshots/en/Per-item-playlist-profiles-screenshot.webp" alt="Creelbox — giving individual playlist items their own profile" width="820" /></div>

## <a id="sites"></a>{{sites_h2}}

{{sites_line}}

## <a id="install"></a>{{dl_h2}}

{{dl_requirements}}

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

{{dl_oneline_note}}

| {{dl_platform_col}} | {{dl_format_col}} |
| --- | --- |
| Windows | [![Windows Setup](https://img.shields.io/badge/Windows-Setup-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Setup.exe) [![Windows Portable](https://img.shields.io/badge/Windows-Portable-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-win-x64-Portable.exe) |
| macOS | [![macOS Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-arm64.dmg) [![macOS Intel](https://img.shields.io/badge/macOS-Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-mac-x64.dmg) |
| Linux | [![Linux AppImage](https://img.shields.io/badge/Linux-AppImage-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.AppImage) [![Linux Flatpak](https://img.shields.io/badge/Linux-Flatpak-4A90D9?style=for-the-badge&logo=flathub&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.flatpak) [![Linux tar.gz](https://img.shields.io/badge/Linux-tar.gz-6B7280?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/Creelbox-linux-x64.tar.gz) |
| Verify | [![SHA256 Checksums](https://img.shields.io/badge/SHA256-Checksums-4B5563?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MFayizE/Creelbox/releases/latest/download/SHA256SUMS) |

[**{{dl_grab}}**](https://github.com/MFayizE/Creelbox/releases/latest)

<details>
<summary><strong><a id="windows-first-launch"></a>{{dl_win_first_h3}}</strong></summary>

{{dl_win_smartscreen_intro}}

<div align="center">
  <img src="build/win-smartscreen-more-info.png" width="46%" alt="{{shot_smartscreen_more_alt}}" />
  <img src="build/win-smartscreen-run-anyway.png" width="46%" alt="{{shot_smartscreen_run_alt}}" />
</div>

</details>

<details>
<summary><strong><a id="macos-first-launch"></a>{{dl_macos_first_h3}}</strong></summary>

{{dl_macos_first}}

```bash
xattr -dr com.apple.quarantine /Applications/Creelbox.app
```

</details>

<details>
<summary><strong><a id="linux-first-launch"></a>{{dl_linux_first_h3}}</strong></summary>

{{dl_linux_first}}

```bash
chmod +x Creelbox-linux-x64.AppImage
./Creelbox-linux-x64.AppImage
```

</details>

## <a id="privacy"></a>{{privacy_h2}}

- {{privacy_1}}
- {{privacy_2}}
- {{privacy_3}}
- {{privacy_4}}

## <a id="questions"></a>{{faq_h2}}

<details><summary><strong>{{faq_q1}}</strong></summary><br/>{{faq_a1}}</details>
<details><summary><strong>{{faq_q2}}</strong></summary><br/>{{faq_a2}}</details>
<details><summary><strong>{{faq_q3}}</strong></summary><br/>{{faq_a3}}</details>
<details><summary><strong>{{faq_q4}}</strong></summary><br/>{{faq_a4}}</details>
<details><summary><strong>{{faq_q5}}</strong></summary><br/>{{faq_a5}}</details>
<details><summary><strong>{{faq_q6}}</strong></summary><br/>{{faq_a6}}</details>
<details><summary><strong>{{faq_q7}}</strong></summary><br/>{{faq_a7}}</details>
<details><summary><strong>{{faq_q8}}</strong></summary><br/>{{faq_a8}}</details>

## <a id="when-something-goes-wrong"></a>{{trouble_h2}}

{{trouble_intro}}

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

{{trouble_logs_note}}

## <a id="under-the-hood"></a>{{tech_h2}}

{{tech_content}}

## <a id="contributing"></a>{{contrib_h2}}

{{contrib_line}}

## <a id="terms-of-use"></a>{{tos_h2}}

{{tos_note}}

## <a id="licence"></a>{{license_h2}}

{{license_note}}

<div align="center">

{{footer_credit}}

<sub>{{last_updated}}</sub>

</div>
