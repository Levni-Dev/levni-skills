---
name: square-post
use: Instagram or LinkedIn square, one tip or one claim
format: square, 1080 x 1080, .webp or .png
family: Print texture + type
moves: no
expect: 
---

# 05 Square social post

![Square social post](img/square-post.webp)

## Intent

A halftone glow with a die-cut prop, and a dark band at the bottom with one sentence and one small line.
The sentence is the post; the picture only carries the eye to it.

## Scene

Saved as [`scenes/square-post.json`](scenes/square-post.json).

```json
{ "seed": 8, "format": "square", "finish": "soft", "background": "#F3F1EA", "elements": [
  { "type": "amtone", "source": "radial", "cx": 540, "cy": 420, "radius": 400, "x": 0, "y": 0, "w": 1080, "h": 760, "cell": 16, "color": "#FF3A44" },
  { "type": "prop", "name": "key", "x": 540, "y": 400, "size": 520, "fit": true, "diecut": { "offset": 22 } },
  { "type": "block", "x": 0, "y": 780, "w": 1080, "h": 300, "color": "#14122B" },
  { "type": "type", "text": "Rotate your keys.", "x": 70, "y": 850, "size": 84, "font": "grotesk", "weight": 700, "tracking": -0.03, "color": "#F3F1EA" },
  { "type": "type", "text": "Security tip 04", "x": 72, "y": 975, "size": 30, "font": "mono", "weight": 500, "color": "#D6E521" }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `amtone.cx`, `cy`, `radius` | where the halftone glow sits and how far it reaches |
| `amtone.cell` | dot size (16) |
| `prop.name`, `diecut.offset` | the prop and its sticker outline |
| `block.y`, `h` | where the text band starts |
| `type.text`, `size` | the sentence: 3 to 6 words at 84 px |
| `color` values | the three inks; keep two plus paper |

## Pitfalls

1. An `amtone` radial with `radius: 520` was cut by the region edge and showed a flat cut at the top; keep the radius inside the region (400 here).
2. The prop needs `fit: true` or its visible ink is smaller than `size`.
3. Keep the text band 60 px or more from every edge.

## Check

Render with `levni render recipes/scenes/square-post.json out.png`. Clean. Expected notes: none.
