# Creelbox for Android — implementation plan

Capacitor shell, Kotlin native layer, the existing React renderer reused as-is.

Every number in this document was measured against the repository at the commit this
file lands on, or read from an upstream source on 2026-12-15. Claims I could not
verify are marked **UNVERIFIED** and carry the check that would settle them. Nothing
here is estimated from memory.

---

## 1. Why this shape

The renderer is already isolated from Electron. Measured:

| Fact | Value | How to re-check |
| --- | --- | --- |
| Renderer files importing `electron` | **0** | `grep -rl "from 'electron'" src/renderer` |
| Renderer `.ts`/`.tsx` files | 379 | `find src/renderer -name "*.ts*" \| wc -l` |
| Main-process `.ts` files | 241 | `find src/main -name "*.ts" \| wc -l` |
| Main files importing `electron` | 38 | `grep -rl "from 'electron'" src/main \| wc -l` |
| Main files using Node builtins | 64 | `grep -rlE "from 'node:(fs\|child_process\|path\|os\|net)" src/main` |
| Methods on `AppApi` | 90 | `grep -cE "^\s+[a-zA-Z]+\(\|: \(" src/shared/api.ts` |
| IPC channels bridged in preload | 128 | `grep -c "IPC_CHANNELS\." src/preload/createPreloadApi.ts` |
| `src/shared/api.ts` | 223 lines | `wc -l src/shared/api.ts` |

The single exception is `src/renderer/src/main.tsx:1`, which imports
`electron-log/renderer.js`. That is one line behind one platform guard.

So the port is: **reimplement `AppApi` on Android.** The UI, the 20 Zustand stores,
the design tokens, and the 50-locale catalogue come across untouched.

### The swap point already exists

`src/renderer/src/bootstrapBridge.ts` already chooses at boot between the real preload
bridge and a mock, and throws `BridgeUnavailableError` if neither installs
`window.appApi`:

```
14  installBrowserMock: () => Promise<void> | void
21  return Promise.resolve(options.installBrowserMock()).then(() => {
23    throw new BridgeUnavailableError('Browser mock mode did not install window.appApi.')
27  throw new BridgeUnavailableError('Electron preload bridge did not expose window.appApi.')
```

`src/renderer/src/browserMock.ts` is a **765-line working implementation of the whole
API** against fixtures, already driving the mock dev server and the Playwright suite.

This changes the project's risk profile. The renderer does not merely avoid Electron --
it already runs against a non-Electron backend every day in CI. A Capacitor build is a
third implementation behind the same switch. Phase 2 below is therefore largely
configuration, not construction.

---

## 2. The hard constraint nobody can engineer around

**The app has never rendered below 720 px.**

```
src/shared/constants.ts:96  export const WINDOW_MIN_WIDTH = 720
src/shared/constants.ts:97  export const WINDOW_MIN_HEIGHT = 760
```

A phone viewport is 360–430 CSS px. Every layout in the app was designed, built and
visually reviewed against a floor nearly twice that. Tailwind breakpoint usage is
concentrated in a handful of components (`QuickProfileControl.tsx` alone accounts for
64 of the `md:`/`lg:`/`xl:` hits), and there are only 9 `@container` queries in the
whole renderer.

**This is not a responsiveness pass. It is a second layout for every screen.**
Treat any estimate that assumes otherwise as wrong. Section 7 handles it.

---

## 3. Verified external facts

| Thing | Status on 2026-12-15 | Source |
| --- | --- | --- |
| `@capacitor/core`, `@capacitor/android` | **9.2.0** | npm registry `/latest` |
| `arthenica/ffmpeg-kit` | **archived 2026-07-02**, 5 859 stars | GitHub API `archived: true` |
| `arthenica/ffmpeg-kit-next` | **alive**, pushed 2026-12-13, 220 stars, **LGPL-3.0**, releases to v9.0.2, self-described "Official continuation of FFmpegKit" | GitHub API |
| `chaquo/chaquopy` | alive, pushed 2026-12-10, 1 278 stars | GitHub API |
| `ffmpegkit-maintained/yt-dlp-android` | alive, pushed 2026-12-08, **4 stars** | GitHub API |
| Google OAuth in embedded WebViews | **blocked since 2021-09-30**; `403 disallowed_useragent` | Google Developers Blog |
| `dataSync` foreground service | **~6 h per 24 h** on targetSdk ≥ 35; then `onTimeout()` → `stopSelf()` or `RemoteServiceException` | developer.android.com |
| yt-dlp JS runtime requirement | JS runtime (QuickJS) needed since **2025.11.12** for full YouTube support | multiple 2026 projects, self-reported — **UNVERIFIED**, confirm against yt-dlp's own release notes before pinning |

The FFmpeg situation is **better than the retirement headline suggests**: the original
author shipped an official continuation that is releasing. That removes the
"build FFmpeg for four ABIs yourself, forever" burden I would otherwise have costed in.

`yt-dlp-android` at 4 stars is **not** a dependency to build on. Use Chaquopy and pip
`yt-dlp` directly — it is also the licence-clean route (yt-dlp is Unlicense).

---

## 4. The native layer: what the 90 methods become

Mapped from `src/shared/api.ts` in full. Every domain is listed; none is skipped.

### 4.1 Ports cleanly — Kotlin reimplementation, same contract

| Domain | Methods | Android implementation |
| --- | --- | --- |
| `downloads` | probe, probeCancel, probeCancelOwned, start, cancel, pause, resume | Chaquopy → yt-dlp, one Python thread per job |
| `queue.cmd` | 16 methods | Kotlin `QueueService` + Room for persistence |
| `queue.events` | 6 listeners | Capacitor plugin events over the bridge |
| `intake` | 8 methods | straight port; logic is platform-free |
| `settings` | get, update | DataStore replaces `electron-store` |
| `siteRequests` | 5 methods | pure logic, no platform surface |
| `signIns` | 3 methods | pure logic |
| `playlist` | scanFolder, registerManifest | SAF tree enumeration for `scanFolder` |
| `diagnostics` | logWizardStep | no-op → Logcat |
| `events` | onStatus, onProgress, onProbeProgress, onWarmupProgress | bridge events |

### 4.2 Changes meaning

| Domain | What happens |
| --- | --- |
| `window` | **Deleted.** 4 methods + listener. Only 2 renderer files touch it — guard behind a `platform` flag and render no titlebar. |
| `app.installYtDlpWith{Homebrew,Winget}`, `installFfmpegWith*` | **Deleted.** 4 methods. Both engines ship inside the APK. |
| `dialog.chooseFolder` | SAF `ACTION_OPEN_DOCUMENT_TREE`, persisted tree URI. |
| `dialog.chooseFile`, `chooseExecutable`, `chooseBrowserProfileFolder` | **Deleted.** No user-supplied binaries on Android. |
| `shell.openFolder` | `ACTION_VIEW` on the tree URI, or the system Files app. |
| `shell.openBinariesDir` | **Deleted.** |
| `logs.openDir` | In-app log viewer instead; no user-visible filesystem. |
| `logs.saveDiagnostics` | Writes to SAF, then share-sheet. |
| `updater` | In-app APK download + `REQUEST_INSTALL_PACKAGES`. 6 methods, all reimplemented. |
| `events.onClipboardUrl` | **Cannot work.** Android 10+ blocks background clipboard reads. Replaced by the share-sheet intake (§5.2). |
| `events.onMenuAction` | Android has no app menu bar. Rewire to the existing in-app actions. |
| `events.onOpenedLink` | Works — `creelbox://` becomes an intent filter, plus `ACTION_SEND` from the share sheet. |
| `hotkey` | **Cannot work.** No global hotkeys on Android. 3 methods deleted; the share sheet is the replacement. |
| `localClients` | Out of scope for v1 — it is already behind the `agentControl` release flag. |

### 4.3 The one that does not survive intact: `explore`

14 methods, backed by **13 files** in `src/main/services/explore/`, built on Electron's
`WebContentsView` with its own session partition.

What ports:
- Browsing, tabs, navigation policy, ad-blocking (the engine is pure logic),
  idle unload, last-page memory, the link long-press menu, page capture.
- **Cookie handoff works.** The app already writes a Netscape jar and passes
  `--cookies <path>` (`src/main/services/netscapeCookieJar.ts`,
  `src/main/services/YtDlp.ts:262,277`). Android's `CookieManager.getCookie(url)`
  returns the same header, including HttpOnly cookies. The mechanism is already the
  right shape — this is the single luckiest fact in the port.
- **PO tokens port.** `TokenService.ts` mints them by loading youtube.com in a hidden
  window and scraping visitor data. An offscreen `WebView` does exactly that.

What does not port:
- **Google account sign-in inside the app.** Blocked since 2021 (§3). User-agent
  spoofing is a losing arms race and violates Google's terms. **Do not ship it.**

The honest consequence: Explore on Android browses, detects and downloads public
media. It cannot sign you into Google. Sites that are not Google (and there are many)
still work, because the cookie jar mechanism is generic.

Mitigation, in order of preference:
1. **Cookie import from the desktop app.** Creelbox desktop already holds a working
   signed-in session. Export an encrypted jar, import on the phone by QR or file.
   This is the only route that preserves the headline feature, and it is a genuinely
   good one — it also makes the desktop app more valuable, not less.
2. Per-site manual cookie paste for advanced users.
3. Accept the loss for Google properties, and say so in the UI rather than failing
   mysteriously. The `signIns.getNotWorking` plumbing (ADR 0022) already exists for
   exactly this kind of message.

---

## 5. Architecture

### 5.1 Repository layout

Same repo. It is already a Bun workspace (`workspaces: ["packages/*"]`, 4 packages)
and CI already path-filters via `.github/actions/app-changes/action.yml`.

```
packages/
  shared/              ← extracted from src/shared (step 1, ships before any Android work)
  renderer/            ← extracted from src/renderer
apps/
  desktop/             ← the Electron app, consuming both
  android/             ← Capacitor shell + Kotlin plugins
```

Step 1 is worth doing **whether or not Android happens**: it turns the API contract
from a convention into a compiler-enforced boundary.

### 5.2 Intake on Android

Desktop has three doors: paste, Explore, global hotkey. Android replaces the third
and gains a better one:

- **Share sheet** (`ACTION_SEND` for `text/plain`) — the native pattern. Share from
  YouTube, Chrome, anywhere. This is strictly better than a hotkey on a phone.
- **`creelbox://` deep links** — already handled by `links.rendererReady`.
- **Paste** — unchanged.
- **Explore** — unchanged, minus Google sign-in.

### 5.3 Storage

yt-dlp needs a real filesystem path; SAF gives you a document URI. So:

1. Download into app-private storage (`context.filesDir`) — fast, no permissions.
2. On completion, copy to the user's SAF tree.
3. Delete the private copy.

Costs one extra write per file. Budget for it: a 4 GB download touches 8 GB of IO.
On low-end storage this is noticeable, so surface it as "Finishing…" in the row
rather than letting the row look stuck at 100 %.

`DEFAULT_QUEUE_COLUMN_WIDTHS` and the output-dir column become a tree-URI label.

### 5.4 Background execution

Downloads run in a `dataSync` foreground service with a progress notification.

**The 6-hour budget is a real constraint** (§3). A long 4K queue can exceed it.
Handle it properly:

- Implement `Service.onTimeout()` → pause the queue, post a notification saying
  downloads paused and why, resume when the app is next foregrounded (which resets
  the budget).
- Do **not** let it reach `RemoteServiceException`. That is a crash.
- The FFmpeg merge stage can run as `mediaProcessing`, which has its own separate
  6-hour counter — splitting the two stages buys headroom for free.
- Test with `adb shell am compat enable FGS_INTRODUCE_TIME_LIMITS <pkg>`.

---

## 6. Theme parity

Non-negotiable per the brief: identical to the desktop app.

Measured: `src/renderer/src/styles.css` is 1 732 lines with **238 custom properties**,
across `@theme` (line 21), `:root` (95, 1319), `@layer base` (100), `@theme inline`
(1262) and `.dark` (1424). Tailwind **4.3.5**.

**The stylesheet ships byte-identical.** No fork, no mobile variant, no overrides
file. Theme parity is therefore free, and the `style-contract` guard test (WCAG AA
4.5:1 in both schemes) keeps it honest on both platforms at once.

Two Android-specific additions only:
- `env(safe-area-inset-*)` padding on the root shell for notch and gesture bar.
- Status/navigation bar colours set natively from the same two hex values the theme
  already defines, so the system chrome matches rather than approximates.

Dark mode follows the existing app setting, not the system, to keep behaviour
identical across platforms.

---

## 7. The layout work (the real cost)

Per §2, nothing has rendered below 720 px. Each screen needs a phone layout designed,
not derived. Ordered by difficulty, measured against the components that exist today.

| Screen | Desktop form | Phone form | Difficulty |
| --- | --- | --- | --- |
| **Downloads** | table, 10 columns, drag-reorder, virtualised | `QueueCards.tsx` **already exists** and already has 16 `sm:` rules — promote it to the only phone view, drop the table below 720 px | **Low.** The hard work was done in the Downloads rebuild. |
| **URL** | one-column wizard | mostly works; needs sheet-based format picker | Low–medium |
| **Profiles** | two-pane editor | full-screen editor pushed as a route | Medium |
| **Explore** | tab strip + omnibar + native view | tab switcher sheet; omnibar collapses to a single field | Medium–high |
| **Settings** | wide forms | list → detail navigation | Medium |

Hidden desktop assumptions found by measurement, each needing a touch answer:

| Assumption | Files | Answer on touch |
| --- | --- | --- |
| Tooltips (`Hint`) | **40** | No hover on touch. Tooltip content must be reachable another way — either always-visible labels or long-press. This is the single most widespread change. |
| Keyboard shortcuts | 20 | Keep for keyboard users; never the only route. |
| Context menus | 10 | Long-press. |
| `group-hover` reveals | 5 | Always visible on touch, or move into the row's own actions. |
| `dnd-kit` drag | 5 | Column reorder is meaningless without the table; drag-to-reorder the queue needs a touch sensor with an activation delay so it does not fight scrolling. |
| Virtualiser | 4 | Keep — essential on phones. Re-tune `overscan` for touch fling. |

---

## 8. Performance

The queue already has a virtual-row performance test with a budget
(`queue-virtual-rows.spec.ts`), and this session's own history shows it catching a
real 57 s → 108 s regression that `memo` on the row components brought back to 66 s.
That harness is the model for Android.

Known WebView jank sources, measured in our own stylesheet:

| Property | Occurrences | Action |
| --- | --- | --- |
| `animate-*` | 41 | Audit on device; drop any that animate layout rather than transform/opacity. |
| `transition-all` | 7 | Replace with explicit properties — `all` forces the compositor to watch everything. |
| `blur()` / `filter:` | 7 | Measure; these are the classic low-end WebView killers. |
| `shadow-{lg,xl,2xl}` | 6 | Cheap when static, expensive on scrolling content. |
| `backdrop-blur` | 3 | Measure first; likely the most expensive three classes in the app. |

Rules for the port:
- Profile on a **real low-end device**, not an emulator and not a flagship.
- WebView version varies independently of Android version. Check with
  `adb shell dumpsys webviewupdate`; set `android.minWebViewVersion` knowing it only
  shows an error page and updates nothing.
- `await` every `addListener` and call `remove()` on unmount — the Capacitor handle is
  a promise, and leaked listeners are the standard Capacitor memory bug. The renderer's
  existing `() => void` unsubscribe convention maps onto this cleanly.
- Bundle: renderer source is 3.4 MB today. Ship it as a local asset, no dev server.

---

## 9. Build and release

- `targetSdk` 35+ (required for the FGS rules to apply as designed).
- ABIs: `arm64-v8a` primary; `armeabi-v7a` and `x86_64` optional. Chaquopy and
  ffmpeg-kit-next both carry per-ABI payloads — an all-ABI universal APK will be large.
  Ship **split APKs per ABI** plus one universal fallback.
- **Tag namespace must change.** The release workflow reads the CHANGELOG section
  matching the pushed tag. Desktop `v1.0.0`, Android `android-v0.1.0`, and the workflow
  needs teaching before the first Android tag — otherwise the first Android release
  will either fail or publish desktop notes.
- Sideload updates: in-app check against GitHub releases, download, prompt install via
  `REQUEST_INSTALL_PACKAGES`. Users see the "install unknown apps" prompt once.
- **Licence:** app is GPL-3.0-or-later; ffmpeg-kit-next is LGPL-3.0 — compatible, GPL-3.0
  absorbs it. Keep the FFmpeg build **LGPL-flavoured** unless x264/x265 encoding is
  genuinely needed; merging and remuxing do not need it. If a GPL FFmpeg build is ever
  linked, `THIRD_PARTY_NOTICES.txt` must say so.

---

## 10. Quality gates

The existing gates are TypeScript-wide and will fight Kotlin and Gradle on every PR.
Before `apps/android/` exists, scope each one:

`check:static`, `check:shell`, `check:tooling-parity`, `check:tooling-contract`,
`knip`, `check:loc`, `check:selection-parity`, `check:filename-parity`, `check:pins`,
`check:i18n`, `check:changelog`, `test`.

- `check:loc` (800-line cap) — exclude `.kt`, or pick a Kotlin equivalent deliberately.
- `knip` — Kotlin is invisible to it; make sure it does not flag the new bridge
  entrypoints as unused.
- `check:pins` — must learn about Gradle and Chaquopy pins, or it is enforcing half
  the dependency surface while appearing to enforce all of it.
- `check:filename-parity` — Kotlin naming will not match TS conventions. Scope it.
- Add: `ktlint`/`detekt`, and an instrumented test run on one emulator ABI.

---

## 11. Order of work

Each phase ends somewhere shippable. Nothing starts before desktop 1.0 ships.

| Phase | Work | Ends with |
| --- | --- | --- |
| **0** | Desktop 1.0 ships. | Unblocks everything. |
| **1** | Extract `packages/shared` + `packages/renderer`; desktop consumes them. No Android code. | Contract is compiler-enforced. Valuable alone; reversible. |
| **2** | Capacitor shell. Renderer boots in a WebView against the **existing** `browserMock.ts` (765 lines, already a complete `AppApi`) through the `bootstrapBridge.ts` switch. | The real UI on a real phone, no Kotlin written. Answers the layout question with evidence instead of argument. |
| **3** | Phone layouts (§7). Done against the stub, so it parallelises with phase 4. | Every screen usable at 360 px. |
| **4** | Kotlin engine: Chaquopy + yt-dlp + ffmpeg-kit-next. Probe and single download, no queue. | One real download on a phone. |
| **5** | Queue, Room persistence, foreground service, `onTimeout()` handling, SAF. | Real queue, survives backgrounding. |
| **6** | Explore: WebView tabs, cookie jar → yt-dlp, ad-block engine, PO token. | Explore minus Google sign-in. |
| **7** | Share sheet, deep links, in-app updater, notifications. | Feature-complete v1. |
| **8** | Device-matrix performance pass (§8), instrumented tests, split APKs, release workflow. | First APK. |

**Phase 2 is the decision point.** It is cheap, and it puts the real UI on a real
phone before any Kotlin is written. If the layout work turns out larger than §7
estimates, that is where it becomes visible — while the only sunk cost is a shell.

---

## 12. What this plan does not promise

- **Google account sign-in in Explore.** Blocked at Google's end (§4.3). The desktop
  cookie-import route is the mitigation, not a workaround that restores it.
- **Clipboard watching and the global hotkey.** Platform-forbidden. The share sheet
  replaces them and is better on a phone, but it is a different interaction.
- **"Exactly the same app."** It will be the same design, the same theme, the same
  vocabulary, and the same downloads. It will not be the same layout, because 360 px
  is not 720 px.

Two claims in §3 still need confirming before anything is pinned: yt-dlp's JS-runtime
requirement, and ffmpeg-kit-next's prebuilt Android artefact availability (the GitHub
API confirms releases exist; it does not confirm what is in them). Both are phase-4
blockers, not phase-1 blockers.
