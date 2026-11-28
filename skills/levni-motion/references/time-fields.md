# What moves with `t` (Levni 0.4.0)

`t` is a scene field, 0..1, default 0 ("animation time; trees sway, clouds drift, flags wave"). `compose()` passes it to every procedural element. Props from the Folio (`prop`, `draw`), panels, labels, `iso` worlds and `person` do not move with `t`.

"Loops" below was measured: each element was rendered alone at `t = 0` and `t = 1` with Levni 0.4.0 and the pixels compared. "Exact" means zero difference.

| element | field(s) | what `t` does (source) | loops |
| --- | --- | --- | --- |
| `tree` | none extra | branches sway, `sin(2πt)` | yes, exact |
| `plant` | none extra | leaves sway, `sin(2πt)` | yes, exact |
| `cloud` | `drift` (px, default 0) | moves sideways by `sin(2πt) × drift`; without `drift` it does not move | yes, exact |
| `flag` | none extra | a travelling wave along the stripes | yes, exact |
| `flowfield` | none extra | the noise field shifts on a small circle | yes, exact |
| `halftone` | none extra | dot sizes breathe, `sin(2πt + x)` | yes, exact |
| `confetti` | `kind`: `confetti`, `rain`, `stars` | every piece falls one full height `h` per loop; `confetti` pieces also turn once | yes, exact |
| `meshgrad` | `drift` (share of the short side, default 0.06, max 0.5) | each colour blob moves on its own small circle ("t=0 and t=1 match") | yes |
| `seal` | `spin` (turns per loop) | ring text turns `spin × 360°` | yes, with whole-number `spin` |
| `ringtext` | `spin` (turns per loop) | text turns `spin × 360°`; "whole numbers loop" | yes, with whole-number `spin` |
| `glyphfill` (sphere) | `spin` (a fixed start angle in radians, default 0.9), `land`, `light` | the land turns one full turn per loop and the light ramp sweeps | yes, exact |
| `soft3d`, `ribbon3d`, `tube3d`, `torus3d`, `sphere3d`, `capsule3d`, `blob3d`, `cubes3d`, `extrude3d` | `spin` ("turns per animation loop") | the shape turns about its vertical axis `spin × 360°` | yes, with whole-number `spin` (exact for `torus3d` with `spin: 1`) |
| `spiro` | `animate: true` | the curve draws itself in, from 15 % to 100 % | no: a one-shot build |
| `sunburst` | `rays` | rays turn by one ray step per loop | **no**: rays alternate long and short, so at `t = 1` long and short have swapped and the loop jumps |
| `rose` | `petals` | turns 0.4π per loop | **no**: the drawn hand-wobble does not match at `t = 1`, even with the default 5 petals |

Note the two meanings of `spin`: on `seal`, `ringtext` and the soft 3D types it is **turns per loop**; on `glyphfill` it is a **fixed angle in radians** and the turn comes from `t` itself.

## Brand boards

`levni board` / `render_board` take `t` at the board level: "animation time 0..1 passed to every scene tile" that does not set its own `t`. A board can be rendered as frames the same way as a scene.

## `boil`

`boil` (integer, default `seed`) is "seed of the crayon filter only (animate it for a hand-drawn shimmer)". With `finish: "soft"` it seeds the film grain instead. It does not move anything; it re-draws the texture. Cycle it with a short period that divides the frame count.

## Keep the rest still

Between frames change only `t` and `boil`. Changing `seed` re-draws every hand-drawn line and reshuffles every procedural element, which reads as flicker, not motion.
