---
name: readme-banner
use: Repository header banner
format: 1280 x 640 (canvas), .webp
family: Gradient field + soft 3D
moves: yes
expect: 
---

# 03 README banner

![README banner](img/readme-banner.webp)

![Loop of the same scene](img/readme-banner-loop.webp)

Loop: `levni animate recipes/scenes/readme-banner.json out.webp --width 480 --frames 16` (16 frames, 12 fps).

## Intent

A mesh-gradient background with a quiet zone on the left for the name, a 3D icon on the right, one lime tagline.
The name is `type`, drawn as paths, so it is the same everywhere.

## Scene

Saved as [`scenes/readme-banner.json`](scenes/readme-banner.json).

```json
{ "seed": 2, "canvas": [1280, 640], "finish": "soft", "background": "#14122B", "elements": [
  { "type": "meshgrad", "x": 0, "y": 0, "w": 1280, "h": 640, "base": "#1B1745", "blur": 110, "drift": 0.1,
    "stops": [{ "x": 0.85, "y": 0.3, "color": "#4B2FD6", "r": 0.7 }, { "x": 0.95, "y": 0.9, "color": "#FF3A44", "r": 0.45 }],
    "calm": [[0, 0, 0.55, 1]] },
  { "type": "extrude3d", "name": "rocket", "x": 960, "y": 320, "size": 380, "rotate": [-14, -24, 4], "spin": 1 },
  { "type": "type", "text": "pocketlint", "x": 80, "y": 230, "size": 96, "font": "black", "color": "#F3F1EA" },
  { "type": "type", "text": "A tiny linter for config files", "x": 80, "y": 360, "size": 30, "font": "grotesk", "weight": 400, "color": "#D6E521" }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `canvas` | 1280 x 640 is the GitHub social preview size |
| `meshgrad.stops` | colours and where they sit (box units 0..1) |
| `meshgrad.calm` | rectangles kept quiet for text: `[x, y, w, h]` in 0..1 |
| `extrude3d.name`, `rotate` | the icon and its angle |
| `type.text`, `size` | project name; nothing under 28 px at this width |
| `spin`, `drift` | whole-number turns of the icon, share of the short side the blobs move |

## Pitfalls

1. `extrude3d` thickens every filled shape of a prop; props with thin floating strokes (sparkles, rays) fall apart. Check the front before you commit to a prop.
2. With `finish: "soft"` the grain is the film grain (`grain`); too much of it turns small text to mush.
3. A name set in `label` is a small mono label, not a headline: use `type`.

## Check

Render with `levni render recipes/scenes/readme-banner.json out.webp`. Clean (the soft 3D shape counts as the focus). Expected notes: none.
