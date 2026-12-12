# Creelbox — fork status

Forked from https://github.com/Arroxy/Arroxy at `6df64a06` (v0.7.4, 2026-11-07).
Upstream licence: GPL-3.0-or-later. This fork stays GPL-3.0-or-later.

`upstream` remote points at Arroxy/Arroxy with its push URL disabled.
`origin` is https://github.com/MFayizE/Creelbox — public since 2026-12-10, GPL-3.0-or-later.

## Done

- Renamed throughout: 767 files rewritten, 54 paths moved
- `productName` Creelbox, `appId` com.creelbox.app, `creelbox://` link scheme
- Placeholder icon set generated (`build/icon.*`, tray, dmg background)
- About screen carries the "fork of Arroxy, not Arroxy" notice TRADEMARKS.md asks for
- README carries the same notice plus a "Changes from upstream" section
- Updater and publish target `MFayizE/Creelbox`
- Heartbeat collector unset; `analyticsEnabled` defaults to false
- Feedback diagnostics endpoint unset; Tally form ids blanked and the
  Feedback button, nudge and Help menu entry hidden behind `FEEDBACK_CONFIGURED`
- Discord invite removed
- Donation addresses, QR images, CI pin check, Donate dialog and FUNDING.yml removed
- `yt-dlp-bridge` / `ytdlp-errors` marked private so neither can be published
- Removed publish workflows for npm, winget, flatpak and runtime binaries

Kept deliberately, because licences require it:
`LICENSE`, `TRADEMARKS.md`, `CHANGELOG.md`, `THIRD_PARTY_NOTICES.txt`,
`build/ffmpeg-package/NOTICE.txt`, and the MIT copyright lines in
`packages/*/LICENSE`.

## Still to do

| # | Item | Notes |
|---|------|-------|
| ~~1b~~ | ~~Real icon~~ | **Done.** Built from the official kit's lime master: `build/icon.{png,ico,icns}`, `build/icon-tray.png`, `src/renderer/public/favicon.ico`, `src/renderer/src/assets/App-icon-HQ.png`. Lime rather than the dark master because a dark plate vanishes into a dark taskbar; see `brand/README.md` |
| ~~2~~ | ~~Regenerate banners~~ | **Done.** `build/banners/` holds 50 banners and the hero image is back in `readme-src/template.md`, so every README leads with one again. The banner script used to demand screenshots for all fifty locales, which meant no locale got a banner, English included; it now falls back to the English screenshots for a locale that has none, as the README build already did |
| ~~3~~ | ~~Regenerate screenshots~~ | **Done.** `bun run screenshots:readme --locales en` wrote 16 WebP files to `build/screenshots/en/` for the READMEs and 5 English PNGs to `build/` for the AppStream metainfo, which takes no WebP. The other 49 locales fall back to the English images |
| 4 | yt-dlp pins | FFmpeg now comes from this fork's own `creelbox-runtime-binaries`, mirrored byte for byte from upstream's bucket with upstream kept in `mirrors`. yt-dlp still resolves by provider, which is upstream's arrangement and not a per-repo dependency |
| 5 | Runtime manifest key | `RuntimeBinaryTrust.ts` bundles upstream's public key. `bun run runtime-manifest:local` makes your own for dev |
| 6 | `release.yml` publish targets | Not broken: the deleted `flatpak.yml` was a standalone validation workflow, and `build-flatpak` lives inside `release.yml`. But its publish jobs want a Flatpak GPG key, a Scoop bucket and a Homebrew tap this fork has none of. Tag-triggered, so it is a first-release decision |
| ~~7~~ | ~~Translated READMEs~~ | **Done.** All 16 image references resolve across `README.md` and `docs/readme/*`. Two that no harness can take -- the composed global-hotkey figure and a macOS Gatekeeper dialog from a signed build this fork does not produce -- were removed rather than faked |
| 8 | Trademark search | npm, GitHub and DNS are clear for "Creelbox"; USPTO/EUIPO not checked |
| 9 | Website | `WEBSITE_URL` is `https://creelbox.com/`, which is unregistered |
| 10 | Feedback | No destination. Either add your own Tally form ids in `src/renderer/src/components/system/feedbackForms.ts` and set `FEEDBACK_CONFIGURED` true, or point the button at this repo's GitHub issues. The nudge's timing and Tally tests are in history at `ce01463a~1` |
| 11 | Deferred dependency majors | Dependabot raised, and this fork closed, PRs for `@testing-library/jest-dom` 7→8, `jsdom` 30→31, `entities` 8→9 and `gettext-parser` 9→10. A closed Dependabot PR is not recreated, so bump these by hand once the ordered upgrade lands |
| 12 | TypeScript 7 | Deferred, and not for the reason the plan assumed. TypeScript 7 restructured its package: the root export resolves to `lib/version.cjs`, and the compiler API moved under `typescript/unstable/*`, labelled unstable in the export path itself. 27 typechecks fail across the three files that import it — `tests/unit/no-native-title.test.ts`, `tests/unit/renderer-bootstrap.test.ts` and `tests/scripts/dev-env-preinstall.test.ts`. Closed as #5, so Dependabot will not raise it again. Picking it up means rewriting three AST walkers against `typescript/unstable/ast`, or moving them to `oxc-parser`, already in the tree via oxlint |

## Toolchain

Pinned: Node 24.21.0, Bun 1.4.2 (`mise.toml`, `.node-version`).
`bunx`, never `npx` — root `overrides` make npx fail with `EOVERRIDE`.
