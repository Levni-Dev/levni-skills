---
name: icon-set
use: Four icons that look like one hand
format: canvas default 1200 x 673 (or a row), .webp
family: Riso line art
moves: no
expect: 
---

# 08 Icon set of four

![Icon set of four](img/icon-set.webp)

## Intent

Four props, one `size` with `fit`, one finish, evenly spaced on one baseline. Rendered together so differences show.
Pick props with a similar amount of line.

## Scene

Saved as [`scenes/icon-set.json`](scenes/icon-set.json).

```json
{ "seed": 3, "background": "paper", "elements": [
  { "type": "prop", "name": "clock", "x": 180, "y": 336, "size": 220, "fit": true },
  { "type": "prop", "name": "calendar", "x": 460, "y": 336, "size": 220, "fit": true },
  { "type": "prop", "name": "magnifier", "x": 740, "y": 336, "size": 220, "fit": true },
  { "type": "prop", "name": "envelope", "x": 1020, "y": 336, "size": 220, "fit": true }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `name` of each prop | the concepts (`levni list <word>`) |
| `size` | the same for all four (220) |
| `fit` | scales the visible ink to `size` so the four weigh the same |
| `x` | even spacing: 180, 460, 740, 1020 |
| `recolor` | map each prop's fills to one tone when the set must be one ink |
| `seed` | one seed for the set |

## Pitfalls

1. Props come in different fills (coral, mustard, blue). Without `recolor` the set has three accents; decide on one and map the others.
2. Without `fit` each prop keeps its own empty margin, so the same `size` does not give the same visible weight.
3. Do not mix `extrude3d` and flat props in one set.

## Check

Render with `levni render recipes/scenes/icon-set.json out.webp`. Clean. Expected notes: none.
