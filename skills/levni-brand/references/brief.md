# The brief

## Five questions

Ask only what you do not know yet. Short answers are fine.

1. **Name.** As it should appear on a card. Up to 40 characters; the board reads best at 14 or fewer, so ask for a short form when the name is long.
2. **One line.** What it is or does, in the person's words (90 characters at most). This becomes `tagline`, and the poster words come from it unless you give `words`. On the board's wordmark tile a line over about 50 characters wraps to two lines (Levni 0.6.0); on older versions it runs to the tile's edges, so keep it shorter there.
3. **What it makes or sells, in two or three nouns.** These pick the mark: bread, figs, tea; a terminal, a cat; a guitar, a ticket.
4. **Colours.** Hex values, a site to read them from, or a feeling ("warm, like a bakery"; "night, neon"). For a feeling, call `route_design` with the feeling plus `palette` and offer its palettes.
5. **Where it will live.** The web, GitHub, Instagram, print. This decides which assets to draw first and whether to set `posters: 8`.

## Picking the mark

- Search with the nouns from question 3: `route_design` with `kinds: ["drawing"]`, or `list_props`. Turkish words work too (`kahve`, `kedi`).
- Prefer a drawing with a clear outline and two or three shapes: it has to read at favicon size and in one ink on the cards.
- Avoid drawings of real brands or faces; the Folio has none on purpose, so this mostly means: do not ask for one.
- Show three and let the person choose. Write the name into `brand.mark`.

## How the inks resolve

- The darkest ink becomes the primary (type and the mark on light grounds).
- A very light ink becomes the paper.
- Missing accents get defaults that sit well with the rest; the kit records the four it used (primary, accent, highlight, paper) in `brand.json`.
- One ink is enough for a first kit. Five is the limit.

## From a website

- `url` is fetched once, that page only: no stylesheets, no images, no other pages.
- It reads the site name, the meta description, `theme-color`, CSS custom properties and colours in inline styles.
- A site whose colours live only in an external stylesheet gives too few inks. The result then says it fell back to a seeded palette (`source.inks`, `source.notes`). Ask the person for two or three hex values, or read them from the stylesheet yourself if they agree, and pass them as `brand.inks`.
- Always show what was read before drawing.

## Speed

A full kit is about 15 MB and 15 CPU seconds; the board and posters are most of it. Draft with `only`, render everything once the person agrees.

| asset | name in `only` | size |
| --- | --- | --- |
| mark | `mark` | 1024 px, transparent, plus SVG |
| favicons | `favicon` | 32 and 180 px |
| palette | `palette` | the inks with hex values |
| OG card | `og` | 1200 × 630 |
| cover | `cover` | 1200 × 673 |
| square post | `social-square` | 1080 × 1080 |
| story | `story` | 1080 × 1920 |
| README banner | `readme-banner` | 1280 × 640 |
| brand board | `board` | nine tiles |
| posters | `posters` | 4, or 8 with `posters: 8` |
| loop | `loop` | 600 px WebP, 30 frames |
