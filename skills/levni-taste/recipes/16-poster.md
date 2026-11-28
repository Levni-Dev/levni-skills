---
name: poster
use: Portrait poster with a module grid and one big word
format: poster, 1200 x 1600, .png
family: Posters and boards (shapegrid)
moves: no
expect: no clear focal symbol
---

# 16 Poster

![Poster](img/poster.webp)

## Intent

A Bauhaus module grid, a free slot kept for the word, heavy type, and small mono furniture in the corners.
Flat colour, no hand wobble.

## Scene

Saved as [`scenes/poster.json`](scenes/poster.json).

```json
{ "canvas": [1200, 1600], "finish": "soft", "background": "#EFE9DC", "elements": [
  { "type": "shapegrid", "x": 70, "y": 110, "w": 1060, "h": 1200, "cols": 5, "rows": 6, "gap": 14, "seed": 4,
    "colors": ["#14181F", "#F2603F"], "weights": [10, 2],
    "spans": [ { "col": 0, "row": 3, "cols": 5, "rows": 3, "module": "blank" } ] },
  { "type": "type", "text": "OPEN\nHOUSE", "x": 90, "y": 870, "size": 250, "font": "black", "leading": 0.9, "color": "#14181F" },
  { "type": "furniture", "color": "#14181F", "corners": { "style": "squares", "inset": 36 },
    "tag": { "text": "NT0407", "corner": "tl", "inset": 54 },
    "credits": { "left": "Studio / Poster 01", "right": "12 June", "edge": "bottom", "inset": 60 } }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `shapegrid.cols`, `rows` | the grid (5 x 6) |
| `colors`, `weights` | inks and how often each appears |
| `spans` | `module: "blank"` keeps a slot free for the word |
| `type.text`, `size` | the word; check its width |
| `furniture.tag`, `credits` | the corner marks |
| `seed` | changes the module layout |

## Pitfalls

1. At `size: 300` the word HOUSE ran off the canvas and the critic reported `type ... runs off the canvas`; 250 fits.
2. The blank span must match where the type sits or the word overlaps modules.
3. Use `finish: "soft"`; crayon wobble breaks the grid edges.

## Check

Render with `levni render recipes/scenes/poster.json out.png`. `no clear focal symbol` is expected: `shapegrid` and `type` are not counted types. Expected notes: no clear focal symbol.
