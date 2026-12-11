# Brand assets

The official Creelbox marks and the rules for using them. The app's icons are
built from these; nothing here is generated at build time.

| | |
|---|---|
| `logo/` | the six transparent master marks, as SVG |
| `guidelines/` | colours, logo usage, typography |

## What is here, and what is not

The full kit is 534 files and 115 MB, four fifths of it PDFs that nothing reads.
Git keeps every version of every binary for the life of the repository, so what
is committed is what the app and the docs actually load: the SVG masters, the
three guideline documents, and the icons already built into `build/` and
`src/renderer/`.

Deliberately left out:

- **PDF and WebP renders.** 91.75 MB and 1.69 MB respectively, and no consumer.
- **PNG copies of marks that exist as SVG.** The vector is the master; a raster
  copy is a second thing to keep in step.
- **The kit's 16 UI icons.** The app draws its interface icons from
  `lucide-react`, used in 85 files. A second icon set would mean two
  stroke weights and two sets of metrics in one interface.

The full kit lives outside this repository. If a mark is needed in a format that
is not here, render it from the SVG rather than committing another binary.

## The rules that bite

From `guidelines/logo-usage.md`, the three that are easy to break by accident:

- **Never re-typeset the marks.** The wordmark and the `ee` monogram are custom
  drawn. Setting them in Inter Tight — the app's own typeface — is prohibited;
  embed the SVG.
- **`#A7FF00` carries ink text only.** White on lime measures 1.24:1. The
  reverse, ink on lime, is 14.37:1 and is the approved pairing.
- **Never recolour or disconnect the lime flow.** The ribbon joining the two
  `e` glyphs is the mark's one moving part and reads as a single stroke.

## The app icon

Built from the kit's lime master, unmodified, at `build/icon.{png,ico,icns}`,
`build/icon-tray.png`, `src/renderer/public/favicon.ico` and
`src/renderer/src/assets/App-icon-HQ.png`.

Lime rather than the dark-green master, for one measured reason: **a dark plate
disappears into a dark taskbar.** Windows 11 and macOS both default to dark
shelves, and at 16 and 24 pixels the dark master is a smudge against them, while
its white `ee` has too little room to resolve — the mark is twice as wide as it
is tall, so a square icon gives it about a third of the height. Ink on lime
holds its contrast at every size on both light and dark backgrounds.

The ICNS carries `ic07`–`ic14`, matching the chunk set already shipped; the ICO
carries 16, 24, 32, 48, 64, 128 and 256.
