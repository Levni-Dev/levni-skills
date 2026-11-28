---
name: favicon-mark
use: Square mark that survives 32 px and 16 px
format: square, 1080 x 1080, .png
family: Riso line art, die-cut
moves: no
expect: 
---

# 07 Favicon or app mark

![Favicon or app mark](img/favicon-mark.webp)

## Intent

One bold prop filling most of the square, with a thick paper outline on a flat ink ground. No text, no thin lines.
Export the square, then look at 32 px and 16 px.

## Scene

Saved as [`scenes/favicon-mark.json`](scenes/favicon-mark.json).

```json
{ "seed": 11, "format": "square", "background": "blue", "elements": [
  { "type": "prop", "name": "bolt", "x": 540, "y": 540, "size": 930, "fit": true, "diecut": { "offset": 26 } }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `prop.name` | pick a prop with one clear silhouette |
| `prop.size` with `fit` | how much of the square the ink fills (930 of 1080) |
| `diecut.offset` | thickness of the outline (26) |
| `background` | flat colour behind the mark |
| `seed` | texture only |
| `format` | `square` |

## Pitfalls

1. A leaf with fine inner lines and a pale fill turned to mud at 32 px; the bolt has one shape and holds.
2. The crayon finish adds paper streaks to the die-cut outline; for the sharpest edge at 16 px use `"finish": "soft"` and check.
3. Never put a word in a favicon.

## Check

Render with `levni render recipes/scenes/favicon-mark.json out.png`. Clean. Expected notes: none.
