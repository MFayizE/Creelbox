# Phase 3 — Console in, Arroxy out

Working plan. Not committed; delete once the phase lands.

Everything below was re-checked against `main` at `7e52fb90` on 2026-12-11.
Where this plan and an older note disagree, the code wins.

---

## 0. What has already landed

Four steps from the first draft of this plan are merged. They are listed so the
remaining work is not re-planned around problems that no longer exist.

| PR | What it did |
|---|---|
| #30 | Settings survive an unknown `uiStyle` — the migration that must precede any enum change |
| #31 | The mascot is gone: 7 images, 9 components, the boot splash |
| #32 | The changelog is marked as Arroxy's inherited release history |
| #33 | FFmpeg serves from this fork's own bucket, upstream kept as a mirror |

Two things changed since that draft and reshape what is left:

- **The design direction is Console**, chosen from three prototypes in
  `design/prototypes/`. It is an architecture, not a skin: an icon rail, a dense
  queue table with an inspector, and a status strip.
- **An official brand kit exists** (`brand/`, 534 files) with the real marks,
  palette and icons. It supersedes the teal that Phase 2 derived, and it closes
  the placeholder-icon item on its own.

---

## 1. What the audit found

Six facts shape the plan. Each was measured, not assumed.

### 1.1 There is no dead code to remove

`knip` reports **configuration hints only** — no unused files, exports or
dependencies. The request to "remove unwanted and unused code" has no existing
target. Everything removed in this phase is code that *this phase orphans*,
chiefly Aurora's WebGL subsystem. Said plainly so that nobody goes looking for a
cleanup that is not there.

### 1.2 Half the renderer bundle is translations

```
renderer JS total                        8.8 MB
  useAppStore-*.js                       5.4 MB   ← 52 JSON.parse blocks
  index-*.js                             1.7 MB
  everything else                        1.7 MB
```

`src/shared/i18n/resources.ts` statically imports all 50 locale JSONs — 5.0 MB
on disk, ~4.5 MB landing in one eager chunk. Every user parses 50 languages to
read one. This is the single largest measurable win in the phase.

### 1.3 `schemas.ts` is at exactly 800 of 800 lines

`scripts/check-ts-max-loc.mjs` hard-caps at 800; the soft target is 700. Seven
more files sit within 20 lines of the cap:

```
800  src/shared/schemas.ts                    ← zero headroom
797  src/renderer/src/browserMock.ts
797  src/main/services/QueueService.ts
797  src/main/services/BinaryManager.ts
790  src/main/index.ts
787  src/shared/types.ts
784  src/main/services/YtDlp.ts
782  src/main/services/explore/ExploreViewHost.ts
```

Swapping an enum member is line-neutral and fits. **Anything that adds a line to
these files must split the file in the same PR.** This is a constraint on the
work, not a task of its own.

### 1.4 The design system is already clean, and ratcheted

38 shadcn/ui primitives exist in `components/ui`. The consistency ratchet's
baseline is **5 files, 8 violations** (`raw-control` 6, `arbitrary-color` 1,
`arbitrary-radius` 1), and it never raises a count.

So "make use of reusable components" is not a rescue job — it is a rule the
rebuild must not break. Every Console screen uses the primitives or adds one;
raw `<button>`, arbitrary colours, arbitrary radii and palette colours all fail
CI. That is the measurable form of the request, and it is already enforced.

### 1.5 `minimal` is already a flat, backdrop-free base style

```ts
minimal: {labelKey: …, descriptionKey: …, backdrop: null}
export const BASE_STYLE = 'minimal' satisfies UiStyle
```

Console is flat, so Console is what `minimal` becomes. Per decision 6.1 the
registry around it is then deleted too, leaving one appearance and no chooser.

### 1.6 Arroxy is nearly gone from the product, and still present in the shell

`src/` holds three mentions, and **all three are legitimate**: upstream mirror
URLs in `FfmpegPackagePins.ts`, the fork disclaimer in `AboutDialog.tsx`, and
the upstream repo name in `runtimeBinaryManifest.ts`. Nothing to clean there.

What is left is real and user-visible:

| Where | What | Count |
|---|---|---|
| `src/shared/i18n/locales/*.json` | `about.licenseLine` = `"GPLv3 · by Antonio Orionus"` | 50 files |
| `AboutDialog.tsx:36` | fork disclaimer hardcoded in English, not translated | 1 |
| `readme-src/locales/*.mjs` | `discord.gg/ueGvXwQH8y`, `x.com/OrionusAI` | 50 files |
| `docs/readme/*` | the same, plus 294 name mentions | 49 files, **generated** |

`docs/readme/*` is not edited by hand. It is fixed by regenerating in Track F.

---

## 2. Scope

### In

- Console authored and made the only style; Aurora and its WebGL subsystem removed
- The official brand palette replacing Phase 2's derived teal
- The five Console screens built against the real feature set
- Locale lazy-loading
- New `components/ui` primitives the rebuild needs
- Removal of what the above orphans
- Branding close-out, then screenshots, banners and READMEs

### Out

- **New features.** This phase redesigns, removes and rebrands. It adds nothing.
- Touching files the rebuild does not open, for tidiness alone.
- `FORK_SETUP.md` items 6, 8, 9, 11, 12 — release targets, trademark search,
  domain, deferred majors, TypeScript 7. All unrelated and already recorded.

### The feature floor

Nothing below may be lost. Checked against `schemas.ts` and the component tree.

**Tabs today:** URL · Explore · Downloads · Profiles · Settings

**Wizard steps (10):** `url`, `playlistItems`, `playlistPresets`,
`playlistProfiles`, `formats`, `sponsorblock`, `output`, `folder`, `confirm`,
`error`

**Component areas:** wizard 94 files · ui 39 · shared 24 · system 20 ·
queue 20 · explore 15 · layout 12

**Settings:** downloads-at-once, links-checked-at-once, download-connections,
speed limit, gentle downloads, auto-retry, auto-remove-completed, native audio
preference, playlist scope, playlist probe limit, proxy, cookies, profiles,
hotkey, clipboard, close-to-tray, reports

**The safety net:** 638 test files. Every step keeps them green; a step that
changes a test says why in its PR.

---

## 3. Order

Four hard constraints:

1. **A2 before any screen work.** Screens built against the old teal would be
   rebuilt twice.
2. **B2 before C.** Deleting Aurora while screens are mid-rebuild means two
   moving targets in `styles.css`.
3. **F last.** Screenshots need the finished app; banners need screenshots;
   translated READMEs need banners.
4. **D is independent** and can land at any point.

```
A  brand foundation ──> B1  tokens + rebuilt contrast gate
                             │
                             └──> B2  delete Aurora, backdrop, uiStyle
                                       │
                                       └──> C  five screens ──> E  structure ──> F  docs

D  performance ──────────────────────────────────────────────────────────────┘  (independent)
```

**B1 before B2 is now a hard constraint, not a preference.** B2 deletes the file
the current contrast gate lives in. If B1 has not already rebuilt that gate
elsewhere, there is a window where the app has no automated AA enforcement at
all — and C's five screens would be built inside it.

`AGENTS.md`: one concern per PR, every PR branches from `main`, no stacking.
Phase 2 showed the cost of ignoring shared files — #28 and #29 collided in
`DESIGN.md`. **Steps touching `styles.css`, `DESIGN.md` or `en.json` run one at
a time.**

---

## 4. The steps

### Track A — Brand foundation

**A1 · Vendor the kit and replace the placeholder icon.**

The full kit is **115 MB across 534 files**, and git keeps every version of
every binary forever. The breakdown decides the scope:

```
.pdf     10 files    91.75 MB   ← 80% of the kit, nothing reads them
.png    281 files    21.12 MB
.webp    88 files     1.69 MB
.svg    146 files      .43 MB   ← the actual masters
```

Per decision 6.4: the SVG masters, the app icon sizes electron-builder and the
renderer need, and the three guideline documents. **Under 2 MB.** The PDFs,
WebP and the PNG duplicates of SVG marks stay out.

Replace `build/icon.*`, `src/renderer/public/favicon.ico` and `App-icon-HQ.png`
from `brand/03-Application-Icons/`. Closes `FORK_SETUP.md` item 1b.

**A2 · Retoken to the official palette.**
`styles.css` holds **218 custom properties** built on `hsl(188 …)`. Replace with
Ink `#071B18`, Primary `#0A1F1B`, Secondary `#0E3D2E`, Accent `#A7FF00`, Subtle
`#E7FFE9`, Surface `#F8FAF8`.

The structures differ, and this is the one place the swap is not mechanical:
today `--primary` is a mid-tone that carries white text, and **this palette has
no mid-tone that does**. A primary button becomes either `Secondary` with light
text (11.60) or `Accent` with ink (14.37). Pick one, apply it everywhere.

Non-negotiable: **white on lime is 1.24 and the kit prohibits it.** The accent
carries ink only. The contrast gate in `style-contract.test.ts` must pass for
both schemes before this merges.

### Track B — Console the style

**B1 · Author Console's tokens, and keep the gate that checks them.**

Decision 6.1 removes `uiStyle` entirely, so there is no registry to register
with. That costs something real, and B1 is where it is paid back.

The WCAG contrast gate works today only because a style stylesheet is
**constrained**: `style-contract.test.ts` parses it with postcss and throws on
anything that is not one rule per scheme holding custom properties. That
constraint is what makes contrast machine-checkable. `styles.css` is 53 KB of
ordinary CSS and could not be parsed the same way.

So the constraint moves rather than dies. Console's colour tokens land in their
own file — `styles/theme.css`, `:root` and `.dark`, custom properties only —
and the gate is rewritten to read that one file instead of iterating
`UI_STYLES`. Same 11 pairs, same 4.5:1 threshold, same postcss strictness, two
schemes instead of four combinations.

**This is not optional and not a follow-up.** B1 does not merge with the gate
red or deleted. Losing automated AA enforcement is the one way this phase could
quietly ship something worse than what it replaced.

**B2 · Aurora, the backdrop subsystem and `uiStyle` all go.**

Per decision 6.1 this is the larger deletion: not just Aurora, but the whole
notion of a selectable style.

```
CanvasSceneHost.tsx        316      aurora.css                  82
lightOcean/shader.ts       227      registry entry
darkAurora/shader.ts       164      schemas.ts enum member
webgl.ts                   113      en.json style keys
frameBudget.ts              48      StyleToggle, appMenu
backdropLogger.ts           45
AppBackdrop.tsx + types     21
scene.ts ×2                  8
───────────────────────────────
                           942  +  82
```

Plus the graphics-policy plumbing that exists only to decide whether a backdrop
may draw. It is **more entangled than it looks — 15 files across all three
processes**, and it was counted by hand because the first draft of this plan
guessed eight:

```
main      index.ts · services/GraphicsPolicy.ts · ipc/appHandlers.ts
          ipc/registerIpcHandlers.ts
preload   createPreloadApi.ts
shared    graphicsPolicy.ts · api.ts · ipc.ts · schemas.ts · types.ts
renderer  App.tsx · browserMock.ts · store/uiSlice.ts · store/systemSlice.ts
          store/types.ts · components/layout/background/webgl.ts
```

Two consequences:

- `App.tsx` is the only renderer file outside `background/` that reads it, so
  the renderer side unpicks cleanly.
- It reaches into **`schemas.ts`, `types.ts` and `api.ts`** — the IPC contract.
  Removing it therefore *frees* lines in the file that has none to spare (§1.3),
  which is the one place in this phase where a deletion creates headroom rather
  than consuming it.

**Checked, 2026-12-11: it is backdrop-only, so all of it goes.** The type has
exactly one field —

```ts
export interface GraphicsPolicy {
	backdrop: {webglBlocked: boolean; softwareWebglAllowed: boolean; …}
}
```

— and every reader of `webglBlocked`, `softwareWebglAllowed` or `fallbackReason`
feeds `AppBackdrop`, `CanvasSceneHost` or `uiSlice`'s `backdropAvailability`.
`main/index.ts` builds it only to answer the IPC the renderer uses for the
backdrop. So the chain goes whole, which is **more** than the first count:

```
main/services/GraphicsPolicy.ts   129      shared/graphicsPolicy.ts        8
```

plus the IPC channel, the preload method, the store field and the types.
Deletion totals roughly **1,268 source lines and 713 test lines**.

One blind spot found on the way, not worth its own fix: `App.tsx:215` names
Aurora as `STYLES.aurora.backdrop`. The isolation test looks for a *quoted*
style id, so property access slips past it. It sits in `BackdropStage`, a
browser-mock-only tool behind `?backdrop=1`, and both it and the test die here.

And `uiStyle` itself — enum, registry, toggle, and the #30 migration that
taught settings to survive an unknown value. Ten test files reference it:

```
tests/renderer   app.test.tsx · style-toggle.test.tsx
                 startup-appearance-picks.test.tsx · wizard-cookies-config.test.tsx
tests/unit       style-contract.test.ts · style-registry.test.ts · schemas.test.ts
                 settings-store.test.ts · settings-unknown-ui-style.test.ts
                 settings-legacy-backdrop-key.test.ts
```

`style-registry.test.ts` (75) , `style-toggle.test.tsx` (90) and
`app-backdrop.test.tsx` (480) go whole. The three backdrop tests inside
`app.test.tsx` are removed, not repaired — with no backdrop there is nothing
for them to assert.

**Correction: the two settings tests stay.** An earlier draft had
`settings-unknown-ui-style.test.ts` going with them. It is the opposite — it is
the test that proves a stored style cannot take a user's language, zoom and
output directory down with it, and after this step *every* stored style is one
the build does not know. It is adjusted, not deleted, and so is
`settings-legacy-backdrop-key.test.ts`, which guards the same thing for
`backdropRenderMode`, a setting retired the same way before.

**The migration already exists; it only gets simpler.** #30 left
`migrateRetiredUiStyle` in `SettingsStore.ts`, which drops a `uiStyle` the enum
does not know:

```ts
if (style === undefined || (UI_STYLES as readonly unknown[]).includes(style)) return common
```

With no enum left, every stored style is retired, so the guard collapses to
"drop `uiStyle` if present" and the function stays — as `migrateCookiesMode`
does for its own dead field. `AGENTS.md:22` makes user data the standing
exception to "no backward compatibility".

So the risk this step looked to carry is already paid for. What remains is to
keep the two tests above honest, and to check whether `updateSettingsSchema`
still rejects a caller that writes `uiStyle` once the field is gone.

### Track C — The five screens

This is the bulk of the phase. Each screen has a prototype in
`design/prototypes/console/`; each PR is one screen.

**C1 · The shell.** Icon rail, top bar, status strip. **This is an IA change,
not a restyle.** Per decision 6.2 the rail carries five destinations — Download,
Queue, Explore, Profiles, Settings — matching today's five tabs one for one. The
prototypes show four because they were drawn before Profiles was measured at
5,306 LOC; the rail gains a destination, and no feature moves house.

That makes C1 markedly safer than first written: the navigation changes shape,
not contents. Nothing has to be found somewhere new.

**C2 · Queue.** Dense sortable table, inspector panel, status strip. The 20
files in `components/queue` already model columns, progress, metadata and
attention rows — this is a presentation change over existing state.

**C3 · Download wizard.** Three columns: step list, step body, running summary.
The format step becomes a real table (resolution, codec, FPS, size, bitrate,
notes) rather than cards. All 10 steps keep their behaviour.

**C4 · Explore.** Address bar, zoom control, the right-click download menu,
error states. `components/explore` is 15 files and already holds each piece.

**C5 · Settings.** Sectioned left nav, grouped rows. Every setting in the floor
above appears. Needs a `Stepper` primitive the app does not have yet.

**C6 · States.** Empty queue, first run, probing, needs-cookies, load failure,
finished, update ready, splash. Eight screens, each already prototyped.

### Track D — Performance

**D1 · Lazy-load locales.** `resources.ts` moves from 52 static imports to
dynamic `import()` per language, English kept eager as the fallback; i18next
takes late bundles through `addResourceBundle`.

Target: the startup chunk drops from **5.4 MB to roughly 1.0 MB**. Record the
real before and after in the PR — the claim is worthless unmeasured.

**D2 · Confirm the deletion.** After B2, verify the WebGL code actually left the
bundle rather than merely the source tree.

Anything beyond these two needs a measurement showing a problem first.
Speculative optimisation is how the slop gets in.

### Track E — Structure

Scoped, not open-ended. **Rule: refactor a file the rebuild already opens.**

- Extract repeated Console surfaces into `components/ui` primitives rather than
  repeating class strings. The ratchet makes this measurable: counts only fall.
- `components/wizard` holds 94 files flat. Group by step where C3 touches them.
- Delete what B2 and D1 orphan. `knip` is the arbiter; it passes on CI even
  where it OOMs locally on Windows.
- Split any file the work pushes against the 800 cap (§1.3), in the same PR.

### Track F — Branding and docs, last

**F1 · The two user-visible mentions.** `about.licenseLine` becomes Creelbox's
own; the `AboutDialog` disclaimer moves into `en.json` so it can be translated
rather than sitting hardcoded in English. ADR 0017 applies: English only, other
locales fall back until a release sync.

**F2 · Contact points.** Two lines, both generated from `readme-src`:

- `README.md:45` — the Discord badge. Per decision 6.3 it becomes a GitHub
  Issues link. Issues are already enabled on `MFayizE/Creelbox`; Discussions are
  not, and turning them on for a fork with no users yet buys moderation work
  rather than community.
- `readme-src/locales/en.mjs:467` — `footer_credit`, currently
  `GPLv3 · Made with care by @OrionusAI`. It becomes Creelbox's own **and keeps
  naming Arroxy and Antonio Orionus as the original.** A README credit is not a
  GPL obligation — that lives in the source headers and `LICENSE` — but removing
  the upstream author's name while keeping their code reads badly, and costs
  nothing to get right.

The same treatment applies to `about.licenseLine` in F1, which is the in-app
version of the same sentence.

While in this file: `readme-src/locales/en.mjs:224` describes *"Aurora or
Minimal, dark or light … switch from the footer"*. B2 deletes that choice, so
the line is wrong the moment B2 lands. It is listed here because it is the same
file, but it must not wait for F — **fix it in B2's PR**, or the README
describes a toggle that no longer exists.

**F3 · Images and READMEs, in this order.** `screenshots:readme` →
`build:readme:banners` → `build:readme`. That regenerates `README.md` and all 49
translations, clearing the 294 mentions in `docs/readme/*` and restoring the
hero image stripped from `readme-src/template.md`.
`readme-src/banner.html` is still Poppins and the old blue — it depicts a UI
that was mid-redesign, which is why it waited for this point.

**F4 · Close out `FORK_SETUP.md`** items 1b, 2, 3, 7, and 10 if §6.3 resolves it.

---

## 5. Verification

**Per PR:** `vp check`, the touched suites, `check:pins` where dependencies move.
Every design change rendered in `dev:mock` in **both schemes and looked at** —
Phase 2 proved the gate does not catch what a screenshot does.

**Per phase:**

- All 638 test files green
- Contrast gate passes for Console in both schemes
- Colour audit **by hue and saturation, not by name**. Phase 2's `#1f69ff`
  survived a name-based grep in the light-mode boot splash; a histogram found it
- Ratchet baseline no higher than 5 files / 8 violations
- No file over 800 lines
- Bundle size recorded before and after
- No `arroxy` outside `TRADEMARKS.md`, the fork disclaimer, the mirror URLs and
  the changelog's inherited history
- The feature floor in §2 walked by hand in the running app

---

## 6. Decisions, settled 2026-12-11

**6.1 · `uiStyle` is deleted entirely.** Enum, registry, `StyleToggle`, the #30
migration and the style-contract isolation tests all go. Console is not a style
the user picks; it is how the app looks.

*Consequence, carried into B1:* the WCAG contrast gate is built on the style
system and dies with it. It is rebuilt against a constrained `styles/theme.css`
in the same phase. Of the four decisions this is the only one that takes
something away, and B1 is where it is put back.

*Consequence, carried into B2:* an installed user still has `uiStyle: "aurora"`
on disk. The field must be stripped on load rather than choked on, per
`AGENTS.md:22`.

**6.2 · Profiles gets its own rail destination.** Five destinations, matching
today's five tabs one for one. The plan originally recommended a Settings
section; measuring it at 34 files, 5,306 LOC and 203 i18n keys — 15% of every
string in the app — reversed that. It is a workspace, not a preference.

*Consequence:* C1 is less risky than first written. Navigation changes shape,
not contents.

**6.3 · GitHub Issues, and credit both.** The Discord badge becomes an Issues
link, which works today and needs no new account. The footer and
`about.licenseLine` become Creelbox's own while still naming Arroxy and Antonio
Orionus as the original.

**6.4 · SVG masters, app icons and the three guidelines — under 2 MB.** The
kit's 10 PDFs are 91.75 MB of its 115 MB and nothing reads them. Git keeps every
version of every binary forever, so what goes in is what the build and the docs
actually load.

---

## 7. Honest notes

- *"It should look like a perfect app"* is not a testable condition. What this
  plan can deliver: no feature lost, both schemes AA-clean against the official
  palette, a renderer bundle roughly half its current size, no Arroxy identity
  left, and docs that match the product. Taste beyond that needs you looking at
  it, which is why §5 has the feature floor walked by hand.
- **Phase 3 is larger than Phases 1 and 2 together**, and Track C is most of it.
  Five screens, each a PR, each touching components that already work. The order
  exists so a stop at any step leaves `main` shippable.
- **The riskiest step is now B1**, and decision 6.1 made it so. Deleting
  `uiStyle` deletes the harness that proves both schemes meet AA. Rebuilding
  that gate against a constrained token file is not hard, but it is load-bearing
  for everything after it, and it is the kind of safety net that is easy to
  quietly not replace.
- **A2 is second.** A palette whose structure differs from the old one cannot be
  swapped mechanically — this one has no mid-tone that carries white text, and
  `--primary` currently is one. 218 tokens is a lot of surface for a judgement
  that has to be made once and applied everywhere.
- **C1 dropped down the list** when 6.2 gave Profiles its own destination. The
  rail now mirrors the tabs one for one, so navigation changes shape rather than
  contents. It was the top risk when the plan was written.
- Two numbers are worth repeating because they are the honest answer to two of
  the requests: there is **no dead code** to remove today, and the design system
  is **already** reusable-component-first with a ratchet enforcing it. Both
  requests are satisfied by *not regressing*, which is cheaper than it sounds
  and already automated.
