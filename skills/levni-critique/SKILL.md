---
name: levni-critique
description: Review a Levni picture or loop before a person sees it. Two passes: the layout critic's notes, each with its fix, then eight checks the critic cannot make (edges, contrast of type, drawings on top of each other, the phone-size read, one focal point, words, credits, sensitive subjects), plus loop seams for motion. Ends with a short keep, fix, or redraw report and re-renders until it passes. Use after any render_scene, render_shot, render_animation, brand kit or poster, and when asked to "check this design", "review the cover", "is this good", "QA the assets", or "why does this look off".
license: MIT
metadata:
  author: Ortak Alan
  version: "0.1.0"
  levni: "0.5.0"
---

# Levni critique

The critic reads geometry. It does not see that pale blue type vanishes on cream, or that two drawings sit on top of each other. Look for both before you hand anything over.

## When

- After every render, before showing it: the person should never be the first to spot a cut-off mark.
- When someone asks whether a design is good, or why it looks wrong.
- Not as a taste debate: this checks whether the picture works, not whether it is the person's style.

## Read

- `critique_scene` (MCP) returns the critic's notes without rendering; `render_scene` returns them with a preview.
- [references/checks.md](references/checks.md): every critic note with its fix, the eight eye checks with how to test each, loop checks, and the report format.
- For news and other hard subjects, Levni's `docs/sensitive.md`.

## Do

1. **Machine pass.** Run `critique_scene` on the scene. For each note, apply the fix from the table in the reference, in the scene, not in an image editor.
2. **Eye pass.** Render a preview and go through the eight checks. Render it a second time at 360 px wide for the phone check.
3. **Motion pass**, for loops: look at a strip of frames (`render_animation` with a strip, or `levni animate --strip`). The first and last frames must match; entrances must finish before the loop ends.
4. **Fix and re-render** until both passes are clean or every remaining point is a choice you can name (an intended crop, a deliberately empty side).
5. **Compare** the before and after when the change was large: the Hub diff at levni.dev/hub/diff/ shows both and lists what changed.

## Check

The skill is done when the critic returns no notes or only notes you have answered on purpose (`"crop": true`, an empty side kept for text), and all eight eye checks pass.

## Ship

A short report above the files:

```
Review: cover.png
Keep: one focal drawing, headline reads at phone size, credits in place.
Fixed: rocket was cut 8 px at the right edge (moved in); headline was tone on paper (now ink).
Choice: right side left empty for the title overlay.
```

Inspired by the gate and lint steps that page-design skills run before they finish. This one reviews drawn pictures with Levni's own critic.
