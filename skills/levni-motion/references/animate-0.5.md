# `levni animate` (Levni 0.5.0)

> **Status: built for 0.5.0, not on npm yet.** Levni 0.4.0 has no animate command, no `animate()` export and no `render_animation` MCP tool. Before you use this file, confirm the installed Levni has it:
>
> - CLI: `npx @levni/levni --help` lists `levni animate`;
> - code: `import { animate } from '@levni/levni'` is not `undefined`;
> - MCP: the tool list contains `render_animation`.
>
> If none of these is true, use the 0.4.0 frame loop in SKILL.md step 3.

This is the only file in this repository that describes the 0.5.0 API. The full reference is `docs/animate.md` in the Levni repo.

## CLI

```bash
levni animate scene.json out.gif  [--frames 24] [--fps 12] [--boil 3] [--width 800] [--strip frames.png]
levni animate scene.json out.webp [--frames 24] [--fps 12] [--boil 3] [--width 800] [--format og|square|story|youtube]
```

- `out.gif` or `out.webp`: the extension picks the format. Nothing else is accepted.
- `--frames`: frames per loop, 1 to 240, default 24. Frame `i` is drawn at `t = i / frames`, so `t = 1` is never drawn and the loop closes.
- `--fps`: playback rate, default 12. GIF stores delays in 1/100 s, so 12 plays as 12.5.
- `--boil N`: `N` crayon textures (2 to 8) take turns, about six changes a second, for a hand-drawn shimmer. `0` (default) keeps the paper steady. Boil roughly doubles a GIF's size.
- `--width`: output width in px. Default is the canvas width; 800 suits a README.
- `--strip out.png`: also writes a few frames side by side. Look at it.
- The command prints the frame count, size and weight, then the critic's notes for the first frame.

## Code

```js
import { animate, renderFrames, frameStrip } from '@levni/levni';

const r = await animate(scene, 'out.gif', { frames: 24, fps: 12, boil: 3, width: 800 });
// r: { notes, bytes, frames, distinct, width, height, moving, buffer, stills }

const { frames } = await renderFrames(scene, { frames: 24, width: 800 }); // PNG buffers, for Remotion or a video encoder
const strip = await frameStrip(frames, { count: 4 });                     // one PNG to look at
```

Other options: `loop` (0 = forever), `colours` (GIF palette, 2 to 255, default 128; raise it for gradients), `quality` (WebP, default 80).

## MCP

Tool: `render_animation`. Input: `scene`, `out` (must end in `.gif` or `.webp`, required), `frames`, `fps`, `boil`, `width`, `preview`. It returns the critic's notes, a line with frame count, size and weight, and a strip of four frames as an image.

## Motion on any element (0.5.0)

In 0.4.0 only some procedural elements follow `t`. In 0.5.0 every element takes `motion`, and the scene takes `stagger` and `camera`.

```json
{ "type": "prop", "name": "rocket", "x": 900, "y": 336, "size": 320, "motion": ["pop", { "type": "float", "amp": 12 }] }
{ "type": "type", "text": "Ship it", "x": 80, "y": 200, "w": 540, "h": 150, "fit": "box", "motion": { "type": "typewriter", "delay": 0.1, "cursor": "_" } }
```

- Loops (close on their own): `float`, `drift`, `orbit`, `sway`, `wiggle`, `pulse`, `spin`, `blink`. Fields: `amp`, `turns` (whole cycles), `phase`.
- Entrances (play once, then hold): `pop`, `fade`, `slide` (`from`, `distance`), `wipe` (`from`), `typewriter` (`cursor`). Fields: `delay`, `dur` (shares of the loop), `ease`, `out: true` to leave the same way at the end.
- Scene: `"stagger": 0.06` (each moving element starts later than the one before), `"camera": { "zoom": 1.08 }` (pushes in and returns; `x`, `y`, `once`).
- A still render ignores all of it, so one scene serves both the still and the loop.

Use at most two kinds of motion in one picture: one entrance for the headline, one loop for the mark. Everything moving reads as noise. When a scene has entrances the critic reads the settled picture at mid-loop.

README banner: `bannerScene({ ..., motion: true })` then `animate(scene, 'banner.gif', { frames: 36, width: 800 })`, about 0.25 MB.

## More outputs (0.5.0)

- `levni animate scene.json out.mp4` (needs ffmpeg on the PATH), `--frames-dir dir` (frame-0001.png… plus frames.json, for Remotion), `--sprite sheet.png` (sprite sheet plus atlas JSON).
- `levni render scene.json out.png --transparent` (clear ground, soft finish) and `--tile 512` (a seamless square texture; for textures, not pictures with objects).
- `levni storyboard shots.json board.png [--frames-dir dir]`: a shot list as a numbered sheet with timecodes, plus full-size frames and shots.json. MCP: `render_storyboard`.

## What it tells you

- `moving: false`, and a note starting `animation:`, when every frame is the same. Nothing in the scene follows `t` and boil is off. Add a moving element or set boil; do not ship a still as a GIF.
- `distinct`: how many different frames were drawn. Identical frames are drawn once.

## Changed in 0.5.0

- `sunburst` and `rose` now close their loops (two ray steps, one petal step). In 0.4.0 they do not: see `time-fields.md`.
- MCP `render_scene` and `critique_scene` measure the critic against the scene's own canvas. In 0.4.0 they use 1200 × 673 for every format.

## Measured (Apple M4, 24 frames, 800 px wide)

- README banner with motion: GIF 0.25 MB.
- Line art on paper: GIF 0.5 MB, WebP 0.4 MB, about 6 s.
- ASCII globe: GIF 0.7 MB. Mesh gradient: GIF 1.4 MB, about 15 s.
- `boil` changes every pixel each step, so it costs the most.

GIF handles flat colour well and gradients badly. For gradients and grain use WebP, a smaller width or fewer frames.

## Rules

- Same scene + seed + t = same frame.
- A loop ends where it starts: the frame after the last one is `t = 0` again.
- Only use elements that loop (see `time-fields.md`); `spin` values must be whole numbers.
- Run the `levni-taste` loop on the `t = 0` still before animating.
- Check that the first frame works alone, and check the file size for the destination.
