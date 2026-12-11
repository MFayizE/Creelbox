# Creelbox has one look

Creelbox shipped two styles, Aurora and Minimal, as token layers over one
contract (ADR 0009). Aurora painted glass over a WebGL backdrop; Minimal was
the flat base and the fallback for machines that could not draw it. Creelbox
now ships Minimal's descendant alone, and the choice is gone from settings and
from the menu bar.

Two styles cost more than the second look was worth. Aurora needed a WebGL
backdrop, so it needed a graphics policy in the main process to decide whether
this machine could draw one, an IPC channel to carry the answer, a store field
to hold it, a fallback path for when the answer was no or the context was lost,
and a notice in settings explaining why the user's choice was not on screen.
About 1,900 lines served the question "which of two looks is this?", and the
app's own answer, for anyone without a capable GPU, was "the other one".

A second look also halves the attention the first one gets. Every screen had to
be drawn, checked and kept honest twice, in two schemes each, and every new
contract token had to be given a value in both. The fork's design work (Phase 3)
rebuilds the interface around a single console look; carrying Aurora through
that would mean designing a glass variant of every new screen, to be seen by
whoever both has the GPU and went looking for the switch.

Light and dark stay. They are the thing users actually reach for, they cost one
stylesheet rather than a subsystem, and they are what the schemes in the token
contract were always for.

The contract itself stays, and so does the gate on it. `styles/minimal.css`
holds the values under `:root` and `.dark`, one rule per scheme, custom
properties only, and `tests/unit/style-contract.test.ts` still reads the
stylesheets from disk and fails on a pair that misses WCAG AA. That gate stopped
needing the style registry first, so retiring the registry did not take the
contrast check with it.

Settings files from older builds still name `uiStyle`, and some carry
`styleHintDismissed` and `backdropRenderMode` from before that. `common` is
parsed as one block, so a key the schema no longer knows would take the
language, theme, output directory and hotkeys with it. `SettingsStore` drops
the retired keys on read instead, the way it already does for `cookiesEnabled`.
AGENTS.md's "no backward compatibility" rule makes user data the standing
exception, so this one is kept and tested.

Adding a second look later means adding a token layer again, not reviving the
backdrop: the contract and its gate are still here, and a flat second style
needs no graphics policy at all.
