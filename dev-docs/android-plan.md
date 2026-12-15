# Creelbox for Android — functionality plan

Capacitor shell, Kotlin native layer, the existing React renderer reused as-is.

**Scope: functionality only.** Layout, theme parity and the touch-affordance work are
deliberately out: they live in [android-design.md](android-design.md). This plan covers what the
app must *do* on Android and how each capability gets there.

Every number here was measured against the repository at the commit this file lands
on, or read from an upstream source on 2026-12-15. Claims I could not verify are
marked **UNVERIFIED** and carry the check that would settle them.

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
| Zustand stores | 20 | `ls src/renderer/src/store/ \| wc -l` |

The single exception is `src/renderer/src/main.tsx:1`, which imports
`electron-log/renderer.js`. One line behind one platform guard.

So the port is: **reimplement `AppApi` on Android.** The UI, the stores and the
50-locale catalogue come across untouched.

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

This changes the project's risk profile. The renderer does not merely avoid Electron —
it already runs against a non-Electron backend every day in CI. A Capacitor build is a
third implementation behind the same switch.

---

## 2. Verified external facts

| Thing | Status on 2026-12-15 | Source |
| --- | --- | --- |
| `@capacitor/core`, `@capacitor/android` | **9.2.0** | npm registry `/latest` |
| `arthenica/ffmpeg-kit` | **archived 2026-07-02**, 5 859 stars | GitHub API `archived: true` |
| `arthenica/ffmpeg-kit-next` | **alive**, pushed 2026-12-13, 220 stars, **LGPL-3.0**, releases to v9.0.2, self-described "Official continuation of FFmpegKit" | GitHub API |
| `chaquo/chaquopy` | alive, pushed 2026-12-10, 1 278 stars | GitHub API |
| `ffmpegkit-maintained/yt-dlp-android` | alive, pushed 2026-12-08, **4 stars** | GitHub API |
| Google OAuth in embedded WebViews | **blocked since 2021-09-30**; `403 disallowed_useragent` | Google Developers Blog |
| `dataSync` foreground service | **~6 h per 24 h** on targetSdk ≥ 35; then `onTimeout()` → `stopSelf()` or `RemoteServiceException` | developer.android.com |
| yt-dlp JS runtime requirement | JS runtime (QuickJS) needed since **2025.11.12** for full YouTube | multiple 2026 projects, self-reported — **UNVERIFIED**, confirm against yt-dlp's release notes before pinning |

Two consequences:

- **FFmpeg is not the burden the retirement headline implies.** The original author
  ships an official continuation that is releasing. No four-ABI self-build forever.
- **Do not depend on `yt-dlp-android`** (4 stars). Chaquopy with pip `yt-dlp` is safer
  and licence-cleaner — yt-dlp is Unlicense, that wrapper is GPLv3.

---

## 3. The native layer: what the 90 methods become

Mapped from `src/shared/api.ts` in full. Every domain listed; none skipped.

### 3.1 Ports cleanly — Kotlin reimplementation, same contract

| Domain | Methods | Android implementation |
| --- | --- | --- |
| `downloads` | probe, probeCancel, probeCancelOwned, start, cancel, pause, resume | Chaquopy → yt-dlp, one Python thread per job |
| `queue.cmd` | 16 | Kotlin `QueueService` + Room for persistence |
| `queue.events` | 6 listeners | Capacitor plugin events over the bridge |
| `intake` | 8 | straight port; the logic is platform-free |
| `settings` | get, update | DataStore replaces `electron-store` |
| `siteRequests` | 5 | pure logic, no platform surface |
| `signIns` | 3 | pure logic |
| `playlist` | scanFolder, registerManifest | SAF tree enumeration for `scanFolder` |
| `diagnostics` | logWizardStep | Logcat |
| `events` | onStatus, onProgress, onProbeProgress, onWarmupProgress | bridge events |

### 3.2 Changes meaning

| Domain | What happens |
| --- | --- |
| `window` | **Deleted.** 4 methods + listener; only 2 renderer files touch it. |
| `app.installYtDlpWith{Homebrew,Winget}`, `installFfmpegWith*` | **Deleted.** 4 methods. Both engines ship inside the APK. |
| `dialog.chooseFolder` | SAF `ACTION_OPEN_DOCUMENT_TREE`, persisted tree URI. |
| `dialog.chooseFile`, `chooseExecutable`, `chooseBrowserProfileFolder` | **Deleted.** No user-supplied binaries on Android. |
| `shell.openFolder` | `ACTION_VIEW` on the tree URI, or the system Files app. |
| `shell.openBinariesDir` | **Deleted.** |
| `logs.openDir` | In-app log viewer; no user-visible filesystem. |
| `logs.saveDiagnostics` | Writes via SAF, then share-sheet. |
| `updater` | 6 methods reimplemented: in-app APK download + `REQUEST_INSTALL_PACKAGES`. |
| `events.onClipboardUrl` | **Cannot work.** Android 10+ blocks background clipboard reads. Share-sheet intake replaces it (§4.2). |
| `events.onMenuAction` | No app menu bar on Android; rewire to in-app actions. |
| `events.onOpenedLink` | Works — `creelbox://` intent filter, plus `ACTION_SEND`. |
| `hotkey` | **Cannot work.** No global hotkeys. 3 methods deleted. |
| `localClients` | Out of scope for v1 — already behind the `agentControl` release flag. |

### 3.3 `explore` — 14 methods, 13 backing files

`src/main/services/explore/` holds 13 files built on Electron `WebContentsView` with
its own session partition. Covered in §5.

---

## 4. Architecture

### 4.1 Repository layout

Same repo. Already a Bun workspace (`workspaces: ["packages/*"]`, 4 packages), and CI
already path-filters via `.github/actions/app-changes/action.yml`.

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

### 4.2 Intake

Desktop has three doors: paste, Explore, global hotkey. Android replaces the third:

- **Share sheet** (`ACTION_SEND`, `text/plain`) — the native pattern. Share from
  YouTube, Chrome, anywhere.
- **`creelbox://` deep links** — already handled by `links.rendererReady`.
- **Paste** and **Explore** — unchanged.

`intake` (8 methods) already models placement, probe-retry, needs-choice answers and
list offers independently of platform. It ports as-is; only the entry points change.

### 4.3 Storage

yt-dlp needs a real filesystem path; SAF gives a document URI. So:

1. Download into app-private storage (`context.filesDir`) — fast, no permissions.
2. On completion, copy into the user's SAF tree.
3. Delete the private copy.

One extra write per file: a 4 GB download touches 8 GB of IO. Surface it as a
"Finishing…" state so a row does not appear stuck at 100 %.

`queue.cmd.changeOutputTarget` and the output-dir column carry a tree-URI label
instead of a path.

### 4.4 Background execution

Downloads run in a `dataSync` foreground service with a progress notification.

**The 6-hour budget is a real constraint** (§2). A long 4K queue can exceed it:

- Implement `Service.onTimeout()` → pause the queue, notify why, resume when the app
  is next foregrounded (which resets the budget).
- Never let it reach `RemoteServiceException`. That is a crash.
- Run the FFmpeg merge stage as `mediaProcessing`, which has its **own separate**
  6-hour counter — splitting the stages buys headroom for free.
- Test with `adb shell am compat enable FGS_INTRODUCE_TIME_LIMITS <pkg>`.

---

## 5. The download engine

### 5.1 yt-dlp

Chaquopy embeds CPython and pip-installs `yt-dlp` at build time. Pin the version
explicitly; the build machine needs the matching Python minor.

**The JS-runtime requirement is the one unresolved engine question.** If confirmed,
ship a QuickJS binary alongside and point yt-dlp at it, or YouTube extraction degrades.
Settle this before phase 4 (§2, UNVERIFIED).

The existing spawn layer already shapes the arguments the Android side must reproduce.
`src/main/services/YtDlp.ts:277` builds the cookie arguments; `networkPacing.ts` maps
settings onto `concurrentFragments`. Reuse the argument-building logic by moving it
into `packages/shared` rather than rewriting it in Kotlin.

### 5.2 Concurrency

These ceilings are defined in `src/shared/settingLimits.ts` and must hold on Android,
though the sensible *defaults* are lower on a phone:

| Setting | Max | Note for Android |
| --- | --- | --- |
| `CONCURRENT_DOWNLOADS_MAX` | 8 | Default lower; thermal and radio cost. |
| `DOWNLOAD_CONNECTIONS_MAX` | 16 | Per-video fragments; aggressive on mobile data. |
| `CONCURRENT_PROBES_MAX` | 4 | Keep. |
| `AUTO_RETRY_ATTEMPTS_MAX` | 10 | Keep. |

Add a metered-connection check: pause or warn on mobile data by default. Desktop has
no equivalent, so this is new behaviour, not a port.

### 5.3 Queue semantics

Eight statuses — `queued`, `probing`, `needs-choice`, `running`, `paused`, `done`,
`error`, `cancelled` — and two lanes (`normal`, `priority`) come from
`src/shared/schemas.ts`. All platform-free; Room persists them.

Pause/resume must survive process death, which Electron never had to handle. A job
killed mid-flight resumes from yt-dlp's own `.part` file in private storage.

### 5.4 FFmpeg

`ffmpeg-kit-next`, LGPL-3.0. Keep the **LGPL-flavoured** build unless x264/x265
encoding is genuinely needed — merging and remuxing do not need it. If a GPL build is
ever linked, `THIRD_PARTY_NOTICES.txt` must say so.

---

## 6. Explore

What ports: browsing, tabs, navigation policy, ad-blocking (the engine is pure logic),
idle unload, last-page memory, the link menu, page capture.

**Cookie handoff works.** The app already writes a Netscape jar and passes
`--cookies <path>` (`src/main/services/netscapeCookieJar.ts`, `YtDlp.ts:262,277`).
Android's `CookieManager.getCookie(url)` returns the same header, HttpOnly cookies
included. The mechanism is already the right shape — the luckiest fact in the port.

**PO tokens port.** `TokenService.ts` mints them by loading youtube.com in a hidden
window and scraping visitor data; an offscreen `WebView` does exactly that.

**Google account sign-in does not port.** Blocked since 2021 (§2). User-agent spoofing
is a losing arms race and violates Google's terms. **Do not ship it.**

Consequence: Explore browses, detects and downloads public media. Non-Google sites
that need a sign-in still work, because the cookie mechanism is generic.

Mitigation, in order of preference:

1. **Cookie import from the desktop app.** Desktop already holds a working signed-in
   session. Export an encrypted jar, import by QR or file. The only route that
   preserves the headline feature — and it makes the desktop app more valuable.
2. Per-site manual cookie paste for advanced users.
3. Accept the loss for Google properties and say so in the UI. The
   `signIns.getNotWorking` plumbing (ADR 0022) already exists for this message.

---

## 7. Runtime performance

UI and CSS performance belong to the design document. What stays here is the runtime:

- **Bridge discipline.** `await` every `addListener` and call `remove()` on unmount —
  the Capacitor handle is a promise, and leaked listeners are the standard Capacitor
  memory bug. The renderer's existing `() => void` unsubscribe convention maps cleanly.
- **Event volume.** `queue.events.onTransfer` already sends whole-state payloads on a
  timer. Over a JS bridge this is the highest-frequency traffic in the app; batch or
  throttle it natively before it crosses.
- **Bundle.** Renderer source is 3.4 MB. Ship as a local asset; no dev server.
- **WebView version varies independently of Android version.** Check with
  `adb shell dumpsys webviewupdate`. `android.minWebViewVersion` only shows an error
  page — it updates nothing.
- **Profile on a real low-end device**, not an emulator, not a flagship.

The existing `tests/browser/queue-virtual-rows.spec.ts` is the model for a device-side
budget test.

---

## 8. Build and release

- `targetSdk` 35+ (required for the FGS rules to apply as designed).
- ABIs: `arm64-v8a` primary; `armeabi-v7a` and `x86_64` optional. Chaquopy and
  ffmpeg-kit-next both carry per-ABI payloads, so a universal APK will be large.
  Ship **split APKs per ABI** plus one universal fallback.
- **Tag namespace must change.** The release workflow reads the CHANGELOG section
  matching the pushed tag. Desktop `v1.0.0`, Android `android-v0.1.0` — teach the
  workflow before the first Android tag, or that release fails or publishes desktop
  notes.
- Sideload updates: in-app check against GitHub releases, download, prompt install via
  `REQUEST_INSTALL_PACKAGES`. Users see "install unknown apps" once.
- **Licence:** app is GPL-3.0-or-later; ffmpeg-kit-next is LGPL-3.0 — compatible.

---

## 9. Quality gates

The existing gates are TypeScript-wide and will fight Kotlin and Gradle on every PR.
Scope each before `apps/android/` exists:

`check:static`, `check:shell`, `check:tooling-parity`, `check:tooling-contract`,
`knip`, `check:loc`, `check:selection-parity`, `check:filename-parity`, `check:pins`,
`check:i18n`, `check:changelog`, `test`.

- `check:loc` (800-line cap) — exclude `.kt`, or pick a Kotlin equivalent deliberately.
- `knip` — Kotlin is invisible to it; ensure it does not flag bridge entrypoints as unused.
- `check:pins` — must learn Gradle and Chaquopy pins, or it enforces half the
  dependency surface while appearing to enforce all of it.
- `check:filename-parity` — Kotlin naming will not match TS conventions. Scope it.
- Add `ktlint`/`detekt` and an instrumented test run on one emulator ABI.

---

## 10. Order of work

Nothing starts before desktop 1.0 ships. Layout work runs in parallel from its own
document; the phases below do not depend on it beyond phase 2 proving the shell boots.

| Phase | Work | Ends with |
| --- | --- | --- |
| **0** | Desktop 1.0 ships. | Unblocks everything. |
| **1** | Extract `packages/shared` + `packages/renderer`; desktop consumes them. No Android code. | Contract compiler-enforced. Valuable alone; reversible. |
| **2** | Capacitor shell. Renderer boots in a WebView against the existing `browserMock.ts` through the `bootstrapBridge.ts` switch. | Real UI on a real phone, no Kotlin written. |
| **3** | Kotlin engine: Chaquopy + yt-dlp + ffmpeg-kit-next. Probe and single download, no queue. Settles the JS-runtime question. | One real download on a phone. |
| **4** | Queue, Room persistence, foreground service, `onTimeout()`, SAF, resume-after-kill. | Real queue surviving backgrounding and process death. |
| **5** | Explore: WebView tabs, cookie jar → yt-dlp, ad-block engine, PO token. | Explore minus Google sign-in. |
| **6** | Share sheet, deep links, in-app updater, notifications, metered-data handling. | Feature-complete v1. |
| **7** | Device-matrix runtime pass (§7), instrumented tests, split APKs, release workflow. | First APK. |

**Phase 2 is the decision point.** Cheap, and it puts the real UI on a real phone
before any Kotlin is written.

---

## 11. What this plan does not promise

- **Google account sign-in in Explore.** Blocked at Google's end (§6). The desktop
  cookie-import route is a mitigation, not a restoration.
- **Clipboard watching and the global hotkey.** Platform-forbidden. The share sheet
  replaces them and is better on a phone, but it is a different interaction.
- **Anything about layout, theme or touch affordances.** Out of scope by design; see
  [android-design.md](android-design.md).

Two claims in §2 need confirming before anything is pinned: yt-dlp's JS-runtime
requirement, and what ffmpeg-kit-next's release artefacts actually contain (the API
confirms releases exist, not their contents). Both block phase 3, not phase 1.
