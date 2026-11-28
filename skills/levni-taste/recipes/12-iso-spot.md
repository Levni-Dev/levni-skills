---
name: iso-spot
use: Small diorama for an explainer or a section header
format: canvas default 1200 x 673, .webp
family: Little worlds (iso, soft)
moves: no
expect: no clear focal symbol
---

# 12 Isometric spot scene

![Isometric spot scene](img/iso-spot.webp)

## Intent

One preset world (a desk) with soft shading and a pastel palette, fitted into a box on the right, with one label on the left.
One line of JSON gives the whole scene.

## Scene

Saved as [`scenes/iso-spot.json`](scenes/iso-spot.json).

```json
{ "seed": 5, "finish": "soft", "background": "#F3F1EA", "elements": [
  { "type": "iso", "preset": "desk", "seed": 3, "style": "soft", "palette": "pastel", "fit": [250, 0, 850, 673] },
  { "type": "label", "text": "Work from anywhere", "x": 70, "y": 110, "size": 24, "color": "ink" }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `preset` | `room`, `desk`, `street`, `city`, `cafe`, `office`, `classroom` |
| `seed` | picks the layout and colours |
| `palette` | `house`, `pastel`, `warm`, `blue` |
| `style` | `soft` or the inked default |
| `fit` | `[x, y, w, h]` box the world is fitted into |
| `objects` | add or override preset objects by `id` |

## Pitfalls

1. The world is a 2:1 diamond: fitting it into a tall box leaves it small. Give it width.
2. Use `"style": "soft"` together with `"finish": "soft"` or the two looks fight.
3. Do not mix `iso` and flat props as the main subject; one look per picture.

## Check

Render with `levni render recipes/scenes/iso-spot.json out.webp`. `no clear focal symbol` is expected: `iso` is not a counted type. Expected notes: no clear focal symbol.
