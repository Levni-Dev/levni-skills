# The Levni critic

`compose()` returns a box for everything it drew. `critique(used, canvas)` turns those boxes into at most six short notes (`src/critic.mjs`). Repeats are grouped as `×N`. It is cheap and blind to meaning: it measures boxes, it does not see the picture.

Where the notes come from:

- CLI: `levni render scene.json out.png` prints them, or `- critic: no layout problems found`.
- MCP: `render_scene` (with an image) and `critique_scene` (notes only).
- Code: `const { notes } = await render(scene, 'out.png')`, or `critique(used, canvas)` after `compose`.

## Notes and fixes

| note (start of the text) | what it measures | fix |
| --- | --- | --- |
| `<type> at (x,y) runs off the canvas` / `card` | a non-object element whose box passes the frame by more than 20 px | move or shrink it; mark it `"crop": true` if it bleeds on purpose |
| `<type> "<name>" ... is cut Npx by the frame` | a `draw` / prop, `icon`, `sheet`, `window` or `disc` cut by less than 12 % of its size: a sliver | pull it in, or bleed it boldly and set `"crop": true` |
| `... is mostly outside the frame, only N% shows` | less than 60 % of the object is visible | move it in, or set `"crop": true` if the cut is the idea |
| `... is cut by the frame, N% shows` | a bigger accidental cut | pull it in, or set `"crop": true` |
| `weight is lopsided (left/right heavy)` | ink area on the lighter half is under 35 % of the heavier half (panels are ignored) | balance it, or keep the empty side because text or a title goes there |
| `no clear focal symbol: one element should be at least ~220px` | the largest counted element is under 200 × 200 px | make one thing clearly the largest; see the counted types below |
| `two icons overlap heavily near (x,y)` | two `icon` elements overlap more than 35 % | space them out |

The frame is the `clip` card when the scene has one, else the canvas.

## Blind spots

1. **Counted focal types.** Only these count for "focal symbol": `icon`, `draw` (every prop), `ascii`, `disc`, `shape`, `sheet`, `window`, `crowd`, `isotype`, `skyline`, `bars`, `linechart`, `pie`, `donut`, `isochart`, and the soft 3D types (`soft3d`, `ribbon3d`, `tube3d`, `torus3d`, `sphere3d`, `capsule3d`, `blob3d`, `cubes3d`, `extrude3d`). A hero made of `seal`, `glyphfill`, `type`, `meshgrad`, `dither`, `engrave` or `terrain` gets the note even when it is clearly the focus. Look at the picture, then keep the note with a one-line reason.
2. **The title layer is invisible to it.** A `title` with `position: "left"` and a drawing on the right reads as "right heavy". Expected.
3. **MCP canvas (Levni 0.4.0).** `render_scene` and `critique_scene` call `critique(used)` without the canvas, so they measure against 1200 × 673 whatever the `format` or `canvas`. On `og`, `square`, `story` or custom canvases, trust `levni render` (CLI) or `render()` in code, which pass the real canvas.
4. **Meaning.** It cannot tell a cliché from an idea, a clash from a palette, or unreadable text from readable text. That is what looking is for.

## Rules for the loop

- Fix the scene, not the note. Never add a hidden or decorative element just to silence a note.
- Keep `seed` fixed while fixing layout, so the only change between renders is yours.
- Stop when the notes are empty, or when every remaining note has a one-line reason in your report.
