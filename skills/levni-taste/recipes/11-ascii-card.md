---
name: ascii-card
use: Dev-tool OG card with art drawn in characters
format: og, 1200 x 630, .webp
family: Glyph art
moves: yes
expect: no clear focal symbol
---

# 11 ASCII / glyph card

![ASCII / glyph card](img/ascii-card.webp)

![Loop of the same scene](img/ascii-card-loop.webp)

Loop: `levni animate recipes/scenes/ascii-card.json out.webp --width 480 --frames 16` (16 frames, 12 fps).

## Intent

A shaded sphere made of characters with a few coral accents, a heavy mono headline and one command line.
The globe turns once per loop.

## Scene

Saved as [`scenes/ascii-card.json`](scenes/ascii-card.json).

```json
{ "seed": 9, "format": "og", "background": "paper", "finish": "soft", "elements": [
  { "type": "glyphfill", "shape": "sphere", "x": 880, "y": 315, "size": 520, "cell": 7, "color": "ink", "accent": "coral", "land": 0.42, "light": { "angle": 215, "elev": 28 } },
  { "type": "type", "text": "hello,\nworld", "x": 70, "y": 170, "size": 150, "font": "mono", "weight": 700, "leading": 0.95, "color": "#14181F" },
  { "type": "label", "text": "$ npx hello-world --global", "x": 70, "y": 540, "size": 20, "upper": false, "color": "blue" }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `glyphfill.shape` or `prop` | the silhouette: `sphere`, `circle`, `ring`, `star`, or a prop name |
| `cell` | character size (7); larger is coarser and faster |
| `land` | continents on a sphere, 0..1 |
| `light.angle`, `elev` | where the light comes from |
| `accent`, `accentShare` | colour and share of accent characters |
| `type.text` | the headline; mono, about 150 px |

## Pitfalls

1. A smaller `cell` makes a denser grid and a bigger file; grids over 30k cells are coarsened by Levni (docs/scene.md).
2. Light colours glow and dark colours ink; on a paper ground use `color: "ink"`.
3. The glyph grid is drawn above the crayon filter so it stays exact; the title is separate.

## Check

Render with `levni render recipes/scenes/ascii-card.json out.webp`. `no clear focal symbol` is expected: `glyphfill` is not a counted type. Expected notes: no clear focal symbol.
