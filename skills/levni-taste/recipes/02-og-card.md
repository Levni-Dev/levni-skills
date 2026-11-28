---
name: og-card
use: Open Graph and link preview card
format: og, 1200 x 630, .webp (or .png)
family: Riso line art + title layer
moves: no
expect: weight is lopsided
---

# 02 OG card

![OG card](img/og-card.webp)

## Intent

A left column for the headline (the `title` layer), a tone panel and one prop on the right. It must survive being shown at a third of its size.
The critic cannot see the title, so the drawing looks right-heavy on purpose.

## Scene

Saved as [`scenes/og-card.json`](scenes/og-card.json).

```json
{ "seed": 4, "format": "og", "background": "paper", "elements": [
  { "type": "panel", "x": 700, "y": 0, "w": 500, "h": 630, "color": "tone" },
  { "type": "prop", "name": "magnifier", "x": 950, "y": 315, "size": 360, "shadow": true }
],
  "title": { "text": "What a search log says about your docs", "kicker": "Notes", "position": "left", "font": "serif", "brand": "example.com" } }
```

## Parameters

| field | what it changes |
| --- | --- |
| `title.text` | the headline, up to 3 lines, auto-sized |
| `title.kicker` | small upper-case line above it |
| `title.font` | `serif`, `sans` or `mono` (system fonts in PNG and WebP) |
| `elements[0]` `x`, `w` | where the panel starts and how wide the drawing area is |
| `elements[1]` `name`, `size` | the prop and its size (about 360 on this canvas) |
| `title.position` | `left`, `bottom`, `top` or `band` |

## Pitfalls

1. Using the MCP `render_scene` on an `og` scene measures it against 1200 x 673, not 1200 x 630 (Levni 0.4.0). Confirm with the CLI.
2. The title layer ignores `@font-face` in raster output; name a font the machine has.
3. A long headline shrinks to fit three lines; cut the words, do not rely on the shrink.

## Check

Render with `levni render recipes/scenes/og-card.json out.png`. `weight is lopsided (right heavy)` is expected: the critic does not see the title layer. Expected notes: weight is lopsided.
