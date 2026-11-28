---
name: story
use: Vertical story or reel cover
format: story, 1080 x 1920, .webp
family: Riso line art + type
moves: no
expect: 
---

# 06 Story

![Story](img/story.webp)

## Intent

Authored directly for the tall canvas: label in the top safe area, the picture in the middle third, the headline above the bottom 14 %.
Reflowing a wide cover would leave empty ground; this card is written tall on purpose.

## Scene

Saved as [`scenes/story.json`](scenes/story.json).

```json
{ "seed": 6, "format": "story", "background": "paper", "elements": [
  { "type": "panel", "x": 0, "y": 0, "w": 1080, "h": 1920, "color": "tone" },
  { "type": "label", "text": "Boğaz / 05", "x": 90, "y": 250, "size": 26, "color": "blue" },
  { "type": "disc", "x": 540, "y": 760, "r": 380, "color": "paper" },
  { "type": "waves", "x": 0, "y": 1060, "w": 1080, "h": 230, "gap": 30, "color": "blue" },
  { "type": "prop", "name": "ferry", "x": 540, "y": 880, "size": 700, "shadow": true },
  { "type": "type", "text": "The 7.40\nferry", "x": 90, "y": 1390, "size": 150, "font": "black", "leading": 0.95, "color": "#14181F" }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `label.y` | keep it below about 192 px (10 % top) |
| `disc.r`, `prop.size` | the picture block |
| `waves.y`, `h` | water band; keep it above the headline |
| `type.y` | keep the last line above 1650 px |
| `type.text` | two short lines |
| `format` | `story` |

## Pitfalls

1. The first draft put the headline on top of the waves. Waves are a texture: keep them out of the text area (shorter `h`, text lower).
2. App bars cover 10 % at the top and 14 % at the bottom; the critic does not check this, you do.
3. A wide cluster reflowed to `story` leaves empty bands (docs/scene.md, "Formats and reflow"); author tall instead.

## Check

Render with `levni render recipes/scenes/story.json out.webp`. Clean. Expected notes: none.
