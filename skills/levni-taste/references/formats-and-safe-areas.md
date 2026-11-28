# Formats, safe areas and size checks

## Levni canvases

From `src/formats.mjs` (`FORMATS`), Levni 0.4.0:

| `format` | size (px) | typical use |
| --- | --- | --- |
| `cover` (default) | 1200 × 673 | blog and article cover |
| `og` | 1200 × 630 | Open Graph and link previews |
| `square` | 1080 × 1080 | social square; source for favicons and marks |
| `story` | 1080 × 1920 | vertical stories |
| `youtube` | 1280 × 720 | video thumbnail |
| `poster` | 1200 × 1600 | portrait poster (`levni poster` uses this) |
| `poster-tall` | 1200 × 1800 | tall poster |
| `a4` | 1240 × 1754 | print-ish page |

Any other size: `"canvas": [w, h]` (64..8192 each). A README banner or GitHub social preview is 1280 × 640 (the size of Levni's own `levni-github-social-preview.png` and its README banner maker).

## Safe areas

Levni's title layer and reflow use these insets (`safeInsets` in `src/formats.mjs`):

- **Side margin:** 5.5 % of the short side (about 37 px on `cover`, 35 px on `og`, 59 px on `square`).
- **Tall canvases** (height / width ≥ 1.5, e.g. `story`): 10 % clear at the top and 14 % at the bottom for app bars.
- **Reflow on tall canvases without a title** keeps the bottom 26 % free for text.

Keep the focus and every word inside these insets. Things that are not text may bleed past them with `"crop": true`.

Extra rules by destination:

- **Open Graph / link previews.** Chat and social apps may show the card small or cropped (not verified per app). Keep the focus and the title in the middle 60 % of the width, and make the title readable at about a third of full size.
- **README banners.** GitHub shows them at the README width and much smaller on phones. Use one short name and one line; nothing smaller than about 28 px at 1280 wide.
- **Favicons and marks.** Author on `square`. Let the mark fill most of the square (use `fit: true` and a large `size`). No text, no thin lines. Check at 32 px and 16 px.
- **Covers that will be reused in other sizes.** Keep the important cluster compact so `reflow` can move it; author `story` directly when the cluster is wide and shallow.

## File size

- `.webp` from `levni render` or `render_scene` targets about 110 KB: quality starts at 84 and steps down by 4 to no lower than 68 (`toWebp` in `src/export.mjs`). Grain and crayon noise compress badly, so a busy crayon cover may stay above the budget at the lowest quality.
- `.png` is lossless. Use it for pixel art, `dither`, `screen` passes and favicons where blur would hurt. A full-size crayon PNG is often 300 KB to 2 MB; convert for the web.
- `.svg` keeps vectors, but the crayon and soft finishes are filters; browsers render them, other tools may not. Use `.svg` when the destination can scale it and you have looked at it there.

## Size check commands

Levni depends on `sharp`, so it is already installed wherever Levni runs:

```bash
node -e "const s=require('sharp');s('mark.png').resize(32).png().toFile('mark-32.png')"
node -e "const s=require('sharp');s('cover.png').metadata().then(m=>console.log(m.width,m.height))"
ls -l cover.webp
```

Run `node` from a folder where `sharp` resolves (a project with `@levni/levni` installed).
