---
name: mesh-title
use: Background plus title for a launch note or a slide
format: cover, 1200 x 673, .webp
family: Gradient field
moves: yes
expect: no clear focal symbol
---

# 14 Mesh gradient with title

![Mesh gradient with title](img/mesh-title.webp)

![Loop of the same scene](img/mesh-title-loop.webp)

Loop: `levni animate recipes/scenes/mesh-title.json out.webp --width 480 --frames 16` (16 frames, 12 fps).

## Intent

A grainy gradient with the quiet zone where the title sits and nothing else. The type is the focus.
The blobs drift in a small loop; the first frame is the still.

## Scene

Saved as [`scenes/mesh-title.json`](scenes/mesh-title.json).

```json
{ "seed": 6, "finish": "soft", "background": "#14122B", "elements": [
  { "type": "meshgrad", "x": 0, "y": 0, "w": 1200, "h": 673, "base": "#1B1745", "blur": 100, "drift": 0.1,
    "stops": [{ "x": 0.15, "y": 0.2, "color": "#FF3A44", "r": 0.7 }, { "x": 0.9, "y": 0.2, "color": "#2FD4FF", "r": 0.55 }, { "x": 0.6, "y": 0.95, "color": "#4B2FD6", "r": 0.6 }],
    "calm": [[0, 0.5, 0.7, 0.5]] },
  { "type": "type", "text": "Launch notes", "x": 70, "y": 330, "size": 100, "font": "black", "color": "#F3F1EA" },
  { "type": "type", "text": "What shipped in March", "x": 74, "y": 470, "size": 34, "font": "grotesk", "weight": 400, "color": "#D6E521" }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `stops` | colour, position and `r` of each blob |
| `calm` | `[x, y, w, h]` in 0..1 kept quiet for text |
| `blur` | softness in px |
| `drift` | share of the short side the blobs move |
| `type.text`, `size` | the title (100 px) and its line |
| `base` | the colour under the blobs |

## Pitfalls

1. A gradient with nothing on it is the banned "gradient as the idea"; here the type is the content.
2. Text outside the `calm` zone loses contrast over a bright blob; check the colours you set.
3. Do not use the brand-less purple to pink; take the stops from the brand inks.

## Check

Render with `levni render recipes/scenes/mesh-title.json out.webp`. `no clear focal symbol` is expected: a `meshgrad` and `type` hero is not a counted type. Expected notes: no clear focal symbol.
