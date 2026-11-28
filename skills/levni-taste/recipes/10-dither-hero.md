---
name: dither-hero
use: Pixel-art sunset or hero for an OG or a landing page
format: og, 1200 x 630, .png preferred
family: Pixel and print (dither)
moves: yes
expect: no clear focal symbol
---

# 10 Dithered hero

![Dithered hero](img/dither-hero.webp)

![Loop of the same scene](img/dither-hero-loop.webp)

Loop: `levni animate recipes/scenes/dither-hero.json out.webp --width 480 --frames 16` (16 frames, 12 fps).

## Intent

Two inks in a Bayer-dithered sky, a dithered sun, scanline water and a pixel-font line. One cell size (8) everywhere.
Prefer PNG when the destination allows it: dither is the first thing lossy compression ruins.

## Scene

Saved as [`scenes/dither-hero.json`](scenes/dither-hero.json).

```json
{ "seed": 11, "format": "og", "finish": "soft", "background": "dark", "elements": [
  { "type": "dither", "x": 0, "y": 0, "w": 1200, "h": 440, "colors": ["blue", "coral"], "mode": "linear", "angle": 90, "from": 0.05, "to": 1.05, "cell": 8, "matrix": 8 },
  { "type": "dither", "x": 820, "y": 380, "r": 190, "colors": ["coral", "mustard"], "mode": "radial", "cx": 820, "cy": 240, "radius": 330, "from": 1, "to": 0.42, "cell": 8, "matrix": 8 },
  { "type": "dither", "x": 0, "y": 440, "w": 1200, "h": 190, "color": "blue", "mode": "linear", "angle": 90, "from": 0.55, "to": 0, "cell": 8, "matrix": 8, "pattern": "line" },
  { "type": "type", "text": "dusk, 8 px at a time", "x": 64, "y": 70, "size": 40, "font": "pixel", "color": "#F3F1EA" }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `cell` | pixel size; the same for every dither element |
| `dither.colors` | the two inks walking from sky to horizon |
| `from`, `to` | coverage at each end of the gradient |
| `mode` | `linear`, `radial`, `noise`, `flat` |
| `matrix` | 2, 4 or 8: the Bayer pattern size |
| `finish` | `soft` keeps pixels sharp; crayon blurs them |

## Pitfalls

1. With the crayon finish the cells blur; use `"finish": "soft"` for razor-sharp pixels.
2. Mixing two `cell` sizes looks like a mistake.
3. A scene-level `screen` dithers the finished picture; `dither` elements draw the field. Use one of them, not both.

## Check

Render with `levni render recipes/scenes/dither-hero.json out.png`. `no clear focal symbol` is expected: dither fields are not counted as a focus. Expected notes: no clear focal symbol.
