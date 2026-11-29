---
name: levni-motion
description: Make motion from Levni scenes - looping GIFs, animated WebP, frame sequences and layers for Remotion, Motion Canvas or plain HTML/CSS. Use when an agent must animate a Levni illustration, cover, sticker, seal, mesh gradient or soft-3D shape, render frames from a scene's time field `t`, add a hand-drawn shimmer with `boil`, make a seamless loop, or pick a format that plays where the asset will be shown. Covers `levni animate` and the MCP tool `render_animation` (Levni 0.5.0 and newer), motion on any element, and frames from code for video tools.
license: MIT
metadata:
  author: Ortak Alan
  version: "0.2.0"
  levni: "0.6.0"
---

# Levni motion

Levni draws a scene at one moment in time. Motion is many moments: the same scene rendered with a different `t` for each frame. Because Levni is deterministic, a frame is fully described by its scene, its `seed` and its `t`. That makes loops exact and renders repeatable.

## When

Use this skill when the task is:

- a looping sticker, seal, badge or cover for a README, a chat app or a social post;
- frames or transparent layers of a Levni drawing for a video tool (Remotion, Motion Canvas) or a web page;
- a hand-drawn "boil" shimmer on a still drawing;
- choosing GIF, animated WebP, MP4 or a frame sequence for a destination.

Do not use it to make a still: use `levni-taste` for art direction, then come back here for motion.

## Read

1. The scene format (MCP `scene_guide`, or `docs/scene.md`): the scene fields `t` and `boil`, the element fields that move, and the `motion` field any element takes (`float`, `sway`, `pulse`, `spin`, `pop`, `fade`, `slide`, `wipe`, `typewriter`) plus a scene `camera`. Every preset as a small loop with its JSON: [levni.dev/motion](https://levni.dev/motion/).
2. [references/time-fields.md](references/time-fields.md): every element that reacts to `t` on its own, and which ones loop seamlessly. Measured on Levni 0.4.0, not guessed; elements added since then are in the motion catalogue.
3. [references/compositing.md](references/compositing.md): how to use frames and layers in Remotion, Motion Canvas and HTML/CSS.
4. [references/animate-0.5.md](references/animate-0.5.md): the `levni animate` command (Levni 0.5.0 and newer). On an older Levni, use the frame loop in step 3.
5. [references/where-formats-play.md](references/where-formats-play.md): which format plays where.

## The rules

1. **Same scene + seed + t = same frame.** Never change `seed`, element order or any field other than `t` (and `boil`, below) between frames. Procedural elements get their own random stream per element, so moving one does not reshuffle the others.
2. **Loops end where they start.** `t` runs 0..1. For a loop of N frames, render `t = i / N` for `i = 0 .. N-1`. Do not render `t = 1`: it equals `t = 0` and would show twice.
3. **Only use motion that loops.** Use elements marked "loops" in `time-fields.md`. `spin` values must be whole numbers (`1`, `-1`, `2`) to close the loop.
4. **Boil in a cycle.** `boil` is the seed of the crayon filter (with `finish: "soft"`, of the film grain). Step it through a short cycle, e.g. `seed + (i % 3)`, and pick N divisible by the cycle length, so the last frame flows into the first.
5. **Motion serves the still.** The first frame must work as a still on its own (it is what email clients, link previews and reduced-motion users may see). Run the `levni-taste` check loop on `t = 0` first.
6. **Small and slow.** Few frames (12 to 24), a low frame rate (8 to 12 fps) and small canvases keep files light. Hand-drawn motion reads better slow.

## Do

### 1. Make the still

Write the scene and run the `levni-taste` loop at `t: 0` until the critic is clean or every note is explained.

### 2. Choose what moves

Pick one or two moving things, not everything. Good pairs:

- a `seal` or `ringtext` with `"spin": 1` (or `-1`) plus a `meshgrad` background with `drift`;
- a `soft3d` shape or `extrude3d` icon with `"spin": 1`;
- `tree`, `plant`, `cloud` (with `drift`) or `flag` swaying in a landscape;
- `confetti` with `kind: "rain"` or `"stars"` falling one full height per loop;
- a `glyphfill` sphere turning once;
- a still drawing with only `boil` stepping, for the hand-drawn shimmer.

Avoid `sunburst` and `rose` in loops: they do not end where they start (see `time-fields.md`; checked again on 0.6.0). `spiro` with `animate: true` draws itself in once; use it for a one-shot, not a loop.

### 3. Render the frames

**Levni 0.5.0 and newer: use `levni animate`.** `levni animate scene.json out.gif|out.webp|out.mp4` with `--frames`, `--fps`, `--boil`, `--width` and `--strip frames.png` (look at the strip), `animate()` in code, and the MCP tool `render_animation`, which returns the critic's notes and a strip of four frames. MP4 needs ffmpeg. Confirm it exists first: `npx @levni/levni --help` lists it, or the MCP tool list contains `render_animation`. Details: [references/animate-0.5.md](references/animate-0.5.md). For ready-made motion with the person's words, use `levni-shots`; for shots joined into one video, `render_reel`.

**Frames from code** (Levni 0.4.0, or when a video tool wants a PNG sequence; `levni animate --frames-dir` also writes one). Render each frame with the real API:

```js
import { render } from '@levni/levni';
import { readFileSync, mkdirSync } from 'node:fs';

const scene = JSON.parse(readFileSync('loop.json', 'utf8'));
const N = 24;                                   // frames per loop
mkdirSync('frames', { recursive: true });
for (let i = 0; i < N; i++) {
  const t = i / N;                              // never 1
  const boil = (scene.seed ?? 1) + (i % 3);     // N is divisible by 3
  const { notes } = await render({ ...scene, t, boil }, `frames/${String(i).padStart(4, '0')}.png`);
  if (i === 0 && notes.length) console.log(notes);
}
```

Then join the frames with a tool you already have (ffmpeg, an image editor, or Remotion). Each crayon frame takes a few tenths of a second on a laptop; measure one frame first and multiply before a long run.

### 4. Pick the format

| destination | ship |
| --- | --- |
| GitHub README, Slack, email | GIF |
| web pages you control | animated WebP, or a frame sequence / CSS, or a video |
| X (Twitter) | MP4 or GIF |
| a video edit | PNG frame sequence or transparent layers |

The reasons and what was not verified: [references/where-formats-play.md](references/where-formats-play.md).

### 5. Composite, if needed

For video tools and web pages, render stills or transparent layers with Levni and move them there. Recipes: [references/compositing.md](references/compositing.md). A transparent layer needs `"finish": "soft"`, `"background": "none"` and `"grain": 0` (tested on 0.4.0; the crayon finish always paints its paper).

## Check

1. **Loop check.** Render `t = 0` and `t = 1` and compare the pixels; they must match (a difference of 1 in a colour channel is rounding). This repository's `scripts/build-images.mjs` does it for `examples/motion-loop.json`.
2. **Repeat check.** Render `t = 0` twice; the buffers must be identical.
3. **First frame check.** The `t = 0` frame passes the `levni-taste` loop.
4. **Look at a strip.** Lay 4 frames side by side (`t = 0, 0.25, 0.5, 0.75`) and look: the motion should be visible but calm, and nothing should jump, clip or leave the safe area.
5. **Size check.** Check the file size for the destination; cut frames, fps or canvas size before you cut quality.
6. **Reduced motion.** On the web, honour `prefers-reduced-motion` by showing the first frame.

## Ship

- the scene JSON and the frame count, fps and boil cycle you used;
- the animated file, or the frame folder, at the destination size;
- the `t = 0` still as a fallback;
- the loop check result (max pixel difference between `t = 0` and `t = 1`).

## Example

`examples/motion-loop.json` in this repository: a `seal` with `"spin": 1`, a `ringtext` with `"spin": -1` and a `meshgrad` with `drift: 0.12`, `finish: "soft"`. Rendered with Levni 0.4.0: `t = 0` rendered twice is identical, and `t = 0` against `t = 1` differs by at most 1 in one colour channel. `examples/motion-loop-frames.webp` shows `t = 0, 0.25, 0.5, 0.75`. The critic notes "no clear focal symbol" because it does not count a `seal` as a focus; the seal is the focus, so the note is kept on purpose.
