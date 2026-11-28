# The press

## Drums and inks

- One drum prints one ink. Ask how many drums the printer has and which inks are loaded or available.
- Levni reads every pixel as "this much of one ink on paper". Inks close in colour share a drum; a pale colour on the line between the paper and an ink becomes that ink at a lower density; overlaps go onto both plates.
- When the scene has more inks than drums, the least used ink folds into the nearest plate. That is where small type in a fourth colour goes wrong: a coral date folded into the mustard plate prints mustard on cream and nearly vanishes. Plan the inks so this never decides anything.
- A tint whose full ink is not in the scene (`tone` with no `blue`) is not a lighter blue: it is its own ink and takes a drum. Either add the full ink, or count the tint as a drum.
- Put the printer's real ink colours in the scene's `style`, so the screen shows the print you will get: `{ "blue": "#3255A4", "coral": "#FF665E", "mustard": "#FFB511" }` (use the shop's values, these are examples).

### A worked example

A portrait fair poster: a `tone` sky, a `mustard` sun, a ferry outlined in `ink`, the headline in `ink` and the date in `coral`, separated for three drums. Result: mustard, tone and ink plates; the coral date folded into the mustard plate and printed mustard on cream, barely readable.

Replanned for two drums: the headline and date in `blue`, the sky left as `tone`. Result: a mustard plate and a blue plate. The sky prints as blue at part density, the ink outlines share the blue drum, and the date sits on the dark plate. Same picture, one drum fewer, every word readable.

## Order

Plates are numbered lightest ink first, darkest last: the key line goes on top. Load them in the order of the file names.

## Sizes and dpi

| canvas | `scale` | pixels | about |
| --- | --- | --- | --- |
| 874 × 1240 (A-series portrait) | 2 | 1748 × 2480 | draft; A4 at 150 dpi |
| 874 × 1240 | 3 | 2622 × 3720 | A4 at 224 dpi |
| 874 × 1240 | 4 | 3496 × 4960 | A4 at 300 dpi, A3 at 212 dpi |
| 1200 × 673 (cover) | 3 | 3600 × 2019 | about 300 dpi across A4 landscape |

The run reports the dpi at A4 and A3 for the size it made. Higher scales take longer: a portrait page at `scale: 3` with three plates took about 30 seconds in our test, so draft at 2.

## Type on plates

- Small type (under about 30 px on an 874 px page) belongs on the darkest ink.
- Big headlines can sit on any ink that has contrast with the paper.
- White type is paper showing through: it needs a solid ink around it on one plate, not a tint.

## Halftone

Most riso printers screen gray images themselves. Leave `halftone` out for those. Use it when the printer prints gray as solid, or when you want the dots to be part of the look: the value is the dot cell in pixels at the final size.

## Reading print.json

```json
{ "width": 2622, "height": 3720, "dpi": { "a4": 224, "a3": 159 }, "paper": "#F4F2EC",
  "plates": [ { "order": 1, "ink": "mustard", "hex": "#F2C232", "file": "plate-1-mustard.png", "coverage": 11.4 } ] }
```

`coverage` is the share of the sheet that plate inks, counting tints by their density.

## The note for the printer

```
Riso, 3 drums, A3, paper: natural cream.
1 plate-1-mustard.png  → mustard
2 plate-2-blue.png     → medium blue
3 plate-3-ink.png      → dark blue (key, last)
Gray in the plates is ink density, not screened: please screen.
```

## Zines

- Eight pages give the fold-up: `fold.pdf`, one landscape A4, printed one side at 100%. The top row is upside down; dashed lines fold; the red line is the only cut.
- `zine.pdf` has A5 pages for a booklet printer or reading on screen.
- A zine page is a scene too: pass any page scene through `render_print` to get its plates.
