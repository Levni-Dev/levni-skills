---
name: blog-cover
use: A cover for a blog post or article
format: cover, 1200 x 673, .webp
family: Riso line art (crayon, riso)
moves: no
expect: 
---

# 01 Blog cover

![Blog cover](img/blog-cover.webp)

## Intent

One prop on a disc inside a blue card, a mono label top left. Two inks plus paper, one coral accent from the prop and `ticks`.
The reader gets one idea (a lighthouse for "field notes") and a lot of air.

## Scene

Saved as [`scenes/blog-cover.json`](scenes/blog-cover.json).

```json
{ "seed": 12, "background": "paper", "clip": [48, 44, 1104, 585], "elements": [
  { "type": "panel", "x": 48, "y": 44, "w": 1104, "h": 585, "color": "blue" },
  { "type": "waves", "x": 90, "y": 480, "w": 1020, "h": 110, "gap": 24, "color": "tone" },
  { "type": "disc", "x": 640, "y": 300, "r": 215, "color": "tone" },
  { "type": "prop", "name": "lighthouse", "x": 640, "y": 320, "size": 400, "shadow": true },
  { "type": "label", "text": "Field notes / 07", "x": 100, "y": 112, "size": 18, "color": "paper" },
  { "type": "ticks", "x": 830, "y": 150, "angle": -40, "colors": ["coral", "coral", "coral"] }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `elements[1]` waves `y`, `h`, `gap` | where the water sits and how dense it is |
| `elements[3]` `name` | the prop: find another with `levni list <word>` |
| `elements[3]` `size` | focus size; keep it at 380 or more (the critic wants about 220 px) |
| `elements[2]` `r` | size of the disc behind the prop |
| `elements[4]` `text` | the series label: short, mono, upper-cased by Levni |
| `seed` | all hand wobble; change it only on purpose |

## Pitfalls

1. The `clip` card cuts everything to its rectangle: a prop larger than the card is cut and the critic reports it unless you set `"crop": true`.
2. A third bold colour next to blue and coral makes the cover loud; recolour the prop instead (`recolor`).
3. `ticks` belong in one corner, once. Three sets read as confetti.

## Check

Render with `levni render recipes/scenes/blog-cover.json out.webp`. Clean. Any note here is a real problem. Expected notes: none.
