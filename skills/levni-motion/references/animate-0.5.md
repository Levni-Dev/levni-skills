# `levni animate` (PLANNED for Levni 0.5.0)

> **Status: planned, not shipped.** Levni 0.4.0 has no animate command, no `animate()` export and no `render_animation` MCP tool. Everything in this file is the planned API and may change. Before you use it, confirm it exists:
>
> - CLI: `npx @levni/levni --help` lists `levni animate`;
> - code: `import { animate } from '@levni/levni'` is not `undefined`;
> - MCP: the tool list contains `render_animation`.
>
> If none of these is true, use the 0.4.0 frame loop in SKILL.md step 3.

This is the only file in this repository that describes the planned API. Update it here when 0.5.0 ships.

## CLI (planned)

```bash
levni animate scene.json out.gif  [--frames 24] [--fps 12] [--boil N]
levni animate scene.json out.webp [--frames 24] [--fps 12] [--boil N]
```

- `out.gif` or `out.webp`: the extension picks the format.
- `--frames`: frames per loop.
- `--fps`: playback rate.
- `--boil N`: a hand-drawn shimmer by stepping the crayon filter's seed. The exact meaning of `N` is not fixed yet; read `--help` when it ships.

## Code (planned)

```js
import { animate } from '@levni/levni';
await animate(spec, 'out.gif', { frames: 24, fps: 12, boil: 3 });
```

## MCP (planned)

Tool name: `render_animation`. Expect a scene plus frames, fps, boil and an `out` path, like `render_scene`. Read its input schema from the tool list before calling it; do not guess field names.

## Rules that hold whatever the final API

- Same scene + seed + t = same frame.
- A loop ends where it starts: the frame after the last one is `t = 0` again.
- Only use elements that loop (see `time-fields.md`); `spin` values must be whole numbers.
- Run the `levni-taste` loop on the `t = 0` still before animating.
- Check that the first frame works alone, and check the file size for the destination.
