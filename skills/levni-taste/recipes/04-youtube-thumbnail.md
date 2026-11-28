---
name: youtube-thumbnail
use: Video thumbnail that reads at 160 px wide
format: youtube, 1280 x 720, .webp or .png
family: Flat, flat colour and type
moves: no
expect: 
---

# 04 YouTube thumbnail

![YouTube thumbnail](img/youtube-thumbnail.webp)

## Intent

Two words in heavy type, one bright disc with one prop. High contrast, three colours, nothing small except a single line.
If the words do not read at the size of a search result, the thumbnail failed.

## Scene

Saved as [`scenes/youtube-thumbnail.json`](scenes/youtube-thumbnail.json).

```json
{ "seed": 5, "format": "youtube", "finish": "soft", "background": "#4B2FD6", "elements": [
  { "type": "disc", "x": 1000, "y": 370, "r": 235, "color": "#D6E521" },
  { "type": "prop", "name": "lightbulb", "x": 1000, "y": 380, "size": 410, "shadow": true },
  { "type": "type", "text": "NO\nPLAN", "x": 70, "y": 150, "size": 205, "font": "black", "leading": 0.95, "color": "#F3F1EA" },
  { "type": "type", "text": "what happened next", "x": 74, "y": 590, "size": 36, "font": "grotesk", "weight": 600, "color": "#D6E521" }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `background` | the main ink (here indigo) |
| `elements[0]` `color`, `r` | the disc that frames the prop |
| `elements[2]` `text`, `size` | the two words; 2 to 3 words at most |
| `elements[1]` `size` | the prop, about 400 px |
| `font` | `black` is the heavy face |
| `leading` | line spacing of the two words (0.95) |

## Pitfalls

1. At `size: 230` the word PLAN ran into the disc. Measure the widest word against the free width before you pick `size`.
2. Small text below 36 px is lost at thumbnail size; keep one line, or none.
3. `finish: "soft"` keeps flat colour clean; the crayon finish adds texture that can look dirty on a bright ground.

## Check

Render with `levni render recipes/scenes/youtube-thumbnail.json out.png`. Clean. Expected notes: none.
