# Console completion — C2 to F, one plan

The chassis landed in #45: a rail down the edge, a top bar per screen, a status
strip along the foot. Inside that frame the five screens are still the old
layout. This plan finishes them, then does the structure, performance and
branding work that depends on them being finished.

Source of truth is `design/prototypes/console/src/`. Each screen there is one
`<style>` plus one `<main>`; `_shell.css` is the chassis the app already has.

---

## 0. Two rules that shape every step

**No feature leaves.** The prototypes were drawn before Profiles was measured at
5,306 LOC, and they show less than the app does. Where a prototype has no home
for something the app has, the prototype gains a home — the feature does not go.
Every step below names what the prototype omits and where it goes instead.

**One concern per PR, every PR from `main`.** `AGENTS.md` forbids stacking.
`styles.css`, `DESIGN.md` and `en.json` are shared by every step, so the steps
run one at a time rather than in parallel sessions.

---

## 1. Primitives first (E1)

The prototype repeats five surfaces that the app has no component for. Building
the screens first and extracting later means writing each one five times, so
these come first, in one PR, each with its own renderer test.

| Primitive | What it is | Prototype |
|---|---|---|
| `Stepper` | − / value / + in one bordered group | `.stepper` |
| `StatePill` | running / waiting / finished / stopped pill | `.state`, `.s-*` |
| `KeyValue` | label left, value right, rule under | `.kv` |
| `Inspector` | header / scrolling body / footer, 348px column | `.side` |
| `SectionNav` | icon + label vertical nav with a current item | `.snav`, `.steps` |

`Hint`, `Panel`, `SettingRow`, `SettingSwitch`, `table.tsx` and `toggle-group`
already exist and are used as they are. The ui-consistency ratchet counts raw
controls, so each primitive is built on the shadcn `Button`/`Input` rather than
bare elements.

Also in this PR, because it is the same concern and is a real defect found in
#45: the `Button` primitive sets `outline-none` and marks focus with a ring.
Forced colours throws box-shadows away, so **every button in the app loses its
focus marker under a high-contrast theme**. Fix it in `button.variants.ts` and
drop the local workaround the rail carries.

---

## 2. C2 · Queue

`grid-template-columns: 1fr 348px` under the top bar, status strip below both.

**Table.** Sticky header, uppercase label type, rows 11px/14px, hover and
`aria-selected` backgrounds. Columns: Title (36%, icon tile + ellipsised name),
State, Progress (112px track + percentage), Size, Speed, Format, and a
single-icon action. The 20 files in `components/queue` already model columns,
progress, metadata and attention rows — this is presentation over existing
state, not new state.

**Inspector.** Header (title, uploader · duration), a Details / Log / Files
segmented control, then key-value rows: Source, Video, Audio, Subtitles,
SponsorBlock, Saving to, Elapsed, Remaining. Footer: Open, Copy link, Delete.

**What the renderer does not have yet**, and what to do about it:

| Field | Where it is | Plan |
|---|---|---|
| Elapsed, Remaining | main only | add to the queue snapshot |
| Speed (`speedBps`) | main only | same |
| SponsorBlock segment count | main only | same |
| Log lines | main only | IPC `queue.log(id)`, fetched when the Log tab opens |
| File list | main only | IPC `queue.files(id)`, same |
| yt-dlp / FFmpeg version, disk free | main only | one `app.runtimeFacts()` call at startup, cached in the store |

The status strip currently shows only counts because of exactly this. The IPC
work is part of C2, not a follow-up — the inspector is the feature, and an
inspector with six empty rows is not it.

**Kept from today that the prototype omits:** attention rows, the artifacts row,
the list offer, column resize and reorder with its stored preferences, virtual
rows, the multi-select interactions. All stay; the table is restyled around
them.

---

## 3. C3 · Download wizard

**Done.** Three columns (step nav, step, running summary) and the format picker
rebuilt as a table, video and audio both.


`grid-template-columns: 208px 1fr 320px`.

**Left — steps.** The 7 prototype steps map onto the app's 11 step components;
playlist steps appear only for a playlist, as now. Done steps carry a tick, the
current one is accented. This replaces the horizontal `step-indicator`.

**Middle — pane.** A URL row pinned at the top (link, ellipsised URL, probe
state pill, re-probe button), a scrolling body, and a footer with Back, the
running summary sentence, and the primary Next.

**Format step becomes a table.** Resolution / Codec / FPS / Size / Bitrate /
Notes, with a radio in the first column and a Video+audio / Audio only / All
streams segmented control above. Today it is `FormatLine` chips in a
`4.5rem minmax(0,1fr)` grid. The chip component is retired here, and with it the
`min-w-0` workaround #45 needed.

**Right — summary.** Thumbnail, then Format, Audio, Quality, Subtitles,
SponsorBlock, Saving to, Estimated. "Review and start", disabled until the
required steps are done.

**Kept that the prototype omits:** every one of the 11 steps including the three
playlist steps and the error step, bulk paste, profile editing from the wizard,
cookies configuration, the advanced auto-open behaviour.

---

## 4. C4 · Explore

**Done.** The toolbar is two rows (address row, then action row), the address
field carries its scheme on the lead edge, and the dead `--color-status-info`
is gone. **Not done:** the right-click menu is a native Electron menu drawn by
the OS, so the renderer cannot restyle it; only the browser-mock copy is DOM.

Top bar: title, "Right-click to download" count pill, zoom group, Explore
settings. Address row below it: back, forward, reload, a pill-shaped URL field
with a lock, search icon. The view fills what is left.

The right-click menu, the download callout, the notice screen and the error
states are restyled to the prototype's menu and callout.

**Zoom goes back on screen here.** #45 moved the global interface zoom into
Settings; the prototype's zoom control is Explore's *page* zoom, which is a
different setting and belongs in Explore's top bar. Both exist.

**Kept that the prototype omits:** the adblock state, the sign-in state, the
address-refused state, the idle-unload behaviour, cookie import.

---

## 5. C5 · Settings

**Done.** `grid-template-columns: 208px 1fr` with a `SectionNav` down the inside
edge, a scroll spy that marks where the reader is, and the sections themselves
in the width that was going spare. **Not done, and deliberately:** regrouping
today's five panels into the prototype's eight sections moves controls between
panels, which is a content decision rather than a design one; row search and
"Reset section" are new features, not redesigns of existing ones. `Stepper` for
the three numeric inputs is still to come.

`grid-template-columns: 200px 1fr`, body capped at 760px.

Eight sections in the left nav — Downloads, Network, Playlists, Cookies,
Profiles, Files and folders, Behaviour, About — against today's flat stack of
six panels. Each section is groups; each group is rows of label + description +
control. Search filters rows. "Reset section" in the top bar.

`Stepper` replaces the three numeric inputs the prototype shows as steppers
(downloads at once, links checked at once, download connections).

**Kept that the prototype omits:** the hotkey section, the Explore settings
panel, the input settings panel, the advanced cookies fields, and the Appearance
and app group #45 added (theme, interface size, language, About, Share,
Feedback) — that becomes the About section's neighbour, not a deletion.

---

## 6. C6 · States

**Done:** the empty states. `Empty` asked for a dashed border and never set a
width, so it had never drawn one; it is a variant now (`stage` draws the frame,
`plain` does not), the Downloads table answers an empty queue with an icon and
a line about where downloads come from, and Explore's load error and the two
playlist screens take the frame. **Not done:** probing, needs cookies,
finished, update ready and splash were left as they are -- they already use
Alert and Progress correctly, and restyling them further is polish rather than
the Console structure.

Eight screens: empty queue, first run, probing, needs cookies, Explore load
failed, finished, update ready, splash. Each already exists in the app; this is
restyling them onto the prototype's frame/stage, the accent spinner and the
`flow-track` progress bar. The existing `empty.tsx` primitive carries most of
it.

---

## 7. Track E · Structure

Rule from `PHASE3_PLAN.md` §4: refactor a file the rebuild already opens.

- `components/wizard` is 79 files flat. C3 opens them; group by step there.
- `schemas.ts` is at **795 of 800 lines**. The next enum forces a split — do it
  in whichever step needs the enum, in that step's PR.
- `store/types.ts` is at 604 and grows with every IPC added in C2.
- Delete what the rebuild orphans. `knip` is the arbiter; it passes on CI even
  where it OOMs locally on Windows.
- The ratchet counts raw controls; the count only falls.

---

## 8. Track D · Performance

D1 (lazy locales) shipped in #38. What is left:

- **D2.** Confirm the Aurora and WebGL deletion left the *bundle*, not just the
  source tree. Measure, do not assume.
- **D3.** Re-measure the startup chunk after C2–C6, and record before and after
  in the PR. The queue table and the format table both add rendering work.

Anything beyond this needs a measurement showing a problem first.

---

## 9. Track F · Branding and docs, last

- **F1.** `about.licenseLine` becomes Creelbox's own; the `AboutDialog`
  disclaimer moves into `en.json` so it can be translated.
- **F2.** `readme-src/locales/en.mjs` `footer_credit` becomes Creelbox's own and
  **keeps naming Arroxy and Antonio Orionus as the original**. Not a GPL
  obligation — that lives in the source headers and `LICENSE` — but removing the
  upstream author's name while keeping their code reads badly.
- **F3.** `screenshots:readme` → `build:readme:banners` → `build:readme`.
  Regenerates the README and all 49 translations, clearing the 294 mentions in
  `docs/readme/*`.
- **F4.** Close out the `FORK_SETUP.md` items the above resolves.

---

## 10. Order

```
E1 primitives ──> C2 queue ──> C3 wizard ──> C4 explore ──> C5 settings ──> C6 states
                                                                              │
                                                     E2 structure <───────────┘
                                                              │
                                                     D2/D3 measure
                                                              │
                                                     F branding and docs
```

E1 first because every screen uses it. F last because screenshots need the
finished app, banners need screenshots, and translated READMEs need banners.

---

## 11. Verification, every step

1. `bun run check` — the full quality gate, not `check:static`.
2. `bun run test` — expect the four known local failures (`readme-relative-links`,
   `agents-sync`, `ffmpeg-package-materializer`, `startup-provision-profile`);
   all four pass on CI.
3. `bun run test:browser` — **the full sweep, ~1,100 tests, about 40 minutes.**
   CI runs only `test:browser:smoke`, so this gate exists nowhere else. It is
   what caught both real bugs in #45.
4. Contrast measured in both themes: 4.5:1 body, 3:1 large.
5. The geometry test in `console-chassis.spec.ts` across all 50 locales.

**Three failures are pre-existing on `main`** and are not to be chased: two in
`scenario-gallery`, one `playlist-profile-layout` ru Duration header.

---

## 12. Known defects to fix along the way

| Defect | Where | Step |
|---|---|---|
| Every button loses its focus marker under forced colours | `button.variants.ts` | E1 |
| ~~`--color-status-info` is defined nowhere, so `.explore-new-dot` renders transparent~~ fixed in C4: it names `--color-info` now | `styles.css` | done |
| The full browser sweep is not in CI | `.github/workflows` | with E2 |
