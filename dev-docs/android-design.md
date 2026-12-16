# Creelbox for Android — design plan

Companion to [android-plan.md](android-plan.md), which covers functionality. This
document covers what the app *looks and feels like* on a phone: layout, theme parity,
touch affordances and the interaction model Android imposes.

Derived from [`prototypes/android-prototype.html`](prototypes/android-prototype.html) (reviewed and corrected 2026-12-15) and
measured against the repository at the commit this file lands on.

---

## 1. The constraint everything follows from

**The app has never rendered below 720 px.**

```
src/shared/constants.ts:96  export const WINDOW_MIN_WIDTH = 720
src/shared/constants.ts:97  export const WINDOW_MIN_HEIGHT = 760
```

A phone viewport is 360–430 CSS px. Every layout was designed, built and reviewed
against a floor nearly twice that. Tailwind breakpoint usage is concentrated —
`QuickProfileControl.tsx` alone holds 64 of the `md:`/`lg:`/`xl:` hits — and there are
only 9 `@container` queries in the whole renderer.

**This is not a responsiveness pass. It is a second layout for every screen.** Any
estimate that assumes otherwise is wrong.

---

## 2. Theme parity

Non-negotiable: identical to desktop.

`src/renderer/src/styles.css` is 1 732 lines with **179 unique CSS custom properties**
(242 declarations), across `@theme` (line 21), `:root` (95, 1319), `@layer base` (100),
`@theme inline` (1262) and `.dark` (1424). Tailwind **4.3.5**.

**The stylesheet ships byte-identical.** No fork, no mobile variant, no override file.
Theme parity is therefore free, and `tests/unit/style-contract.test.ts` (WCAG AA 4.5:1
in both schemes) keeps it honest on both platforms at once.

### Build from tokens, never from hex

The prototype hand-typed `#A7FF00`. Our `--primary` is `hsl(81 100% 50%)` = `#A6FF00`.
One point off in the red channel — invisible, and exactly the kind of drift that
compounds. Anything a token can express must read the token:

| Token | Value |
| --- | --- |
| `--primary` | `hsl(81 100% 50%)` |
| `--primary-foreground` | `hsl(171 59% 7%)` |
| `--destructive` | `hsl(0, 72%, 51%)` light / `hsl(351, 95%, 71%)` dark |
| `--success` | `hsl(155, 80%, 24%)` |
| `--warning` | `hsl(32, 95%, 36%)` |
| `--radius` | `0.625rem` |

`tests/unit/cn-design-tokens.test.ts` already enforces this on the TypeScript side.

### Android-specific additions — two only

- Forward `WindowInsetsCompat` (`systemBars` + `displayCutout` + `ime`) from Kotlin into
  root CSS custom properties rather than relying on `env(safe-area-inset-*)` alone:
  Android 15 (`targetSdk 35+`) enforces edge-to-edge, and stock Android WebViews often
  report `0px` for `env()` cutouts or omit IME height changes when the bottom omnibar
  focuses.
- Status and navigation bar colours set natively from the same two values the theme
  defines, so system chrome matches rather than approximates.

Dark mode follows the **app** setting, not the system, so behaviour is identical
across platforms.

---

## 3. The interaction model Android imposes

Desktop assumptions measured in the renderer, each needing a touch answer:

| Assumption | Files | Answer on touch |
| --- | --- | --- |
| Tooltips (`Hint`) | **39** import sites (`40` files total) | No hover on touch. Tooltip content must be reachable another way — visible labels or long-press. The most widespread single change. |
| Keyboard triggers (`onKeyDown` / shortcuts / hotkeys) | 51 | Keep for hardware-keyboard users; never the only route. |
| Context menus | 10 | Long-press (inside Explore `WebView`, resolve conflicts with Chromium's native link-preview menu via `WebView.HitTestResult`). |
| `group-hover` reveals | 5 | Always visible, or moved into the row's own actions. |
| `dnd-kit` drag | 5 | Column reorder is meaningless without the table. Queue reorder fights pull-to-scroll in `useVirtualizer`: use an explicit reorder mode or Move Up/Down actions rather than bare touch drag, and move multi-select out of permanent narrow row checkboxes into long-press / Select mode. |
| Virtualiser | 4 | Keep — essential on phones. Re-tune `overscan` for fling. |

### Back is a first-class control

**Back is the most-used gesture in Android.** It must dismiss whatever is on top, in
order. The prototype originally had no back handling at all; it now implements:

```
notification shade → bottom sheet → settings sub-page → settings root
  → expanded notices → queue search → non-root tab → finish activity
```

Every overlay added from here must join that chain. A sheet that back cannot dismiss
is a bug, not a detail.

---

## 4. Screen-by-screen

Ordered by difficulty, measured against components that exist today.

| Screen | Desktop form | Phone form | Difficulty |
| --- | --- | --- | --- |
| **Downloads** | table, 10 columns, drag-reorder, virtualised | `src/renderer/src/components/queue/QueueCards.tsx` **already exists** with 16 `sm:` rules — promote it to the only phone view, drop the table below 720 px | **Low.** The Downloads rebuild did this work already. |
| **URL** | one-column wizard | mostly works; format picker becomes a sheet | Low–medium |
| **Profiles** | two-pane editor | full-screen editor as a pushed route | Medium |
| **Settings** | wide forms | list → detail navigation | Medium |
| **Explore** | tab strip + omnibar + native view | tab switcher sheet; bottom omnibar collapses cleanly when IME opens | Medium–high |

### Navigation

Four-tab bottom bar: **Pull · Explore · Downloads · Profiles**, with a count badge on
Downloads. Bottom placement is correct for thumb reach; so is Explore's bottom omnibar.

**Naming must be settled before strings land.** The prototype shipped a tab labelled
"Queue" above a screen titled "Downloads" — now both read **Downloads**, matching
`en.json`. "Pull" remains a deliberate mobile rename of what desktop calls `url`. Both
`pull` and any other new label are **new i18n keys across 50 locales**, which is a
translation-sync event (ADR 0017), not a UI tweak. Decide now, not after.

---

## 5. Notices: one slot, never a stack

The sharpest finding from the prototype review, and the one real blocker.

Three conditions genuinely co-occur — a phone on mobile data, backgrounded overnight,
killed by the OS. Rendered as three stacked banners they consumed the entire viewport
and pushed the queue off screen. The screen became nothing but notices.

**The rule: one notice slot.** Highest priority renders expanded; the rest collapse to
a tappable `N more notices` pill that expands in place and closes on back.

Priority order:

1. `fgsTimeout` — queue stopped, needs action, and surprising
2. `metered5G` — queue stopped, needs action, expected
3. `processRecovered` — informational

Any new condition joins this list with an explicit rank. Nothing renders a banner
outside the slot.

---

## 6. Touch affordances

### Scroll affordance on chip rows

Chip rows clipped mid-glyph at the right edge in both the share sheet and the Pull
screen. **On touch, a clipped chip reads as broken rather than scrollable** — there is
no hover, no scrollbar, no cursor change to suggest otherwise. Every horizontally
scrolling row carries a trailing fade mask and right scroll padding.

### No scrollbars

Android WebView renders none. Nothing may depend on one for the affordance of "there
is more below", and nothing may reserve width for one.

### Targets

Minimum 44 px on every interactive element — chips, the notice expander, row actions,
tab bar items.

---

## 7. Performance of the surface

Runtime and bridge performance live in [android-plan.md](android-plan.md) §7. What
belongs here is what the *stylesheet* costs on a low-end WebView. Measured in our CSS:

| Property | Occurrences | Action |
| --- | --- | --- |
| `animate-*` | 41 | Audit on device; drop any animating layout rather than transform/opacity. |
| `transition-all` | 9 | Replace with explicit properties — `all` makes the compositor watch everything. |
| `blur()` / `filter:` | 22 (incl. `styles.css`) | Measure; classic low-end WebView killers. |
| `shadow-{lg,xl,2xl}` | 6 | Cheap when static, expensive on scrolling content. |
| `backdrop-blur` | 3 | Measure first; likely the three most expensive classes in the app. |

Profile on a **real low-end device**. WebView version varies independently of Android
version — check with `adb shell dumpsys webviewupdate`.

`tests/browser/queue-virtual-rows.spec.ts` is the model for a device-side budget test.
It has already caught one real regression (57 s → 108 s, recovered to 66 s by memoising
row components), so the harness is proven.

---

## 8. Order of work

Design work runs in parallel with the engine phases in [android-plan.md](android-plan.md), against the
mock backend, so it does not block on Kotlin.

| Phase | Work | Ends with |
| --- | --- | --- |
| **D0** | Settle naming (`pull`, `downloads`) and land the i18n keys. | Strings stable before layouts consume them. |
| **D1** | Root shell: safe areas, system bar colours, bottom tab bar, back chain. | The frame every screen sits in. |
| **D2** | Downloads at 360 px — promote `QueueCards`, hide the table. | The highest-traffic screen, cheapest win. |
| **D3** | Notice slot, chip scroll affordance, 44 px targets. | The cross-cutting rules, applied once. |
| **D4** | URL and Profiles phone layouts. | Intake and configuration usable. |
| **D5** | The 39 `Hint` import sites (40 files) — a touch route to every tooltip's content. | No hover-only information. |
| **D6** | Settings list → detail; Explore tab switcher and omnibar. | Every screen usable at 360 px. |
| **D7** | Device-matrix pass on the table in §7. | Measured, not assumed. |

**D2 is the proof point**, and it is deliberately early: it runs against the existing
`browserMock.ts` with no Kotlin written, so if the layout work is larger than this
document estimates, that is where it shows — while the only sunk cost is CSS.

---

## 9. What this plan does not cover

- Anything about engines, queue mechanics, storage, services or releases — see
  [android-plan.md](android-plan.md).
- Tablet and foldable layouts. The 720 px floor means desktop layouts may already serve
  large tablets; that is untested and deliberately out of scope here.
- The desktop app's own layouts, which do not change.
