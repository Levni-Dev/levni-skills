---
name: soft3d-icon
use: One library drawing turned into a 3D icon
format: square, 1080 x 1080, .webp or .png
family: Soft 3D (extrude3d)
moves: yes
expect: 
---

# 13 Soft 3D icon

![Soft 3D icon](img/soft3d-icon.webp)

![Loop of the same scene](img/soft3d-icon-loop.webp)

Loop: `levni animate recipes/scenes/soft3d-icon.json out.webp --width 480 --frames 16` (16 frames, 12 fps).

## Intent

A single prop extruded into a thick object with raised ink lines, centred on a pale ground with a soft shadow.
Use the same `rotate` and `depth` for every icon in a set.

## Scene

Saved as [`scenes/soft3d-icon.json`](scenes/soft3d-icon.json).

```json
{ "seed": 4, "format": "square", "finish": "soft", "background": "#E4EEF9", "elements": [
  { "type": "extrude3d", "name": "trophy", "x": 540, "y": 520, "size": 640, "rotate": [-12, -28, 4], "spin": 1 }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `name` | the prop; pick one with a closed silhouette |
| `rotate` | `[rx, ry, rz]` degrees |
| `depth` | thickness as a fraction of size (default 0.16) |
| `lines` | `raised` or `none` |
| `spin` | whole turns per loop |
| `background` | pale ground; the shadow is on by default |

## Pitfalls

1. The first prop (a lightbulb) fell apart: its detached rays became loose slabs. A trophy has one connected body and works.
2. Tiny white nicks can show at sharp corners of the base; a larger `size` or a different `rotate` hides them.
3. `extrude3d` needs `"finish": "soft"`.

## Check

Render with `levni render recipes/scenes/soft3d-icon.json out.png`. Clean. Expected notes: none.
