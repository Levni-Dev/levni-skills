---
name: levni-brand
description: Make a first, consistent brand kit with Levni from a name, a short brief or a website URL. One brand spec becomes a mark, favicons, a palette, OG and cover images, a square post, a story, a README banner, a brand board, a poster series and a short loop, then a ten-second promo, all in the same inks, drawn locally with no image model. Use for "make a brand kit", "brand identity for my project", "social assets for our launch", "a logo and colours for X", "use the colours from our site", "assets for a new repo", or any request for several matching assets at once.
license: MIT
metadata:
  author: Ortak Alan
  version: "0.2.0"
  levni: "0.6.0"
---

# Levni brand

A kit is one decision made once and repeated everywhere: one name, one drawing, a few inks. Get those right with the person, then let Levni draw every file from them.

## When

- A project, shop, event or repo needs its first set of matching assets.
- The person gives a website and wants assets in its colours.
- Not for a single image (use `render_scene` or `render_shot`), and not for a vector logo to trademark: the mark here is a drawing from the open Folio, CC BY 4.0, which anyone can also use.

## Read

- `render_brand_kit` with `guide: true` returns the field list and the files a kit makes. Read it once.
- [references/brief.md](references/brief.md): the five questions, how to pick the mark, how inks resolve, and what to do when a website hides its colours.

## Do

1. **Get the brand.** Either ask the five questions in the brief, or, when the person names a site, pass it as `url` to `render_brand_kit` (fetched once, that page only). Show what was read (name, tagline, inks, and `source.notes`) and let the person correct it before drawing.
2. **Pick the mark on purpose.** Call `route_design` (or `list_props`) with two or three words about what the brand makes, show the person three candidates, and put the chosen name in `brand.mark`. A mark picked from the name alone is a guess.
3. **Settle the inks.** One to five `#RRGGBB`. Put the brand's main colour first; include a very light one if the brand has a paper colour. Leave out greys: the kit adds its own paper and ink.
4. **Draft small.** Render with `only: ["board", "og"]` first. Look at the board: is the name readable, does the mark read in one ink, do the inks sit well together? Fix the spec, not the files.
5. **Render the kit.** Drop `only` (and set `posters: 8` if the person wants the whole series). It takes about 15 seconds.
6. **Add the promo** (Levni 0.6.0 and newer): `render_promo` with the same `brand` (or `levni promo brand.json promo.mp4`) plays the mark, the line, the words, the inks and the address in about ten seconds. It prints what it read; check the name and line before you hand it over. Give `brand.url` as a bare host (`kumru.coffee`) or a full URL.
7. **Change one asset later** by editing its scene in `kit.json` and rendering it again with `render_scene`, `levni board` or `levni poster`, never by re-drawing it from scratch, so it stays in the family.

## Check

- Read every note the kit returns. A note that the name was shortened on the board means choose a shorter display name or accept it knowingly.
- Look at `story.png` and `og.png` at phone size: the name must still read.
- On the board's wordmark tile, the tagline must sit inside the tile. Levni 0.6.0 wraps a long one to two lines; before 0.6.0 it runs to the edges, so shorten it in the spec.
- The mark should be the same drawing everywhere; if the person dislikes it on the board, change `brand.mark`, not one file.
- `brand.json` holds what the kit resolved. If the inks it chose are not what the person said, the spec was ambiguous: fix it there.

## Ship

Hand over the folder and point at `index.html`, which shows the whole kit in the brand's inks. Say which files to use where (favicon, OG, README banner, story), include `brand.json` so the next kit or poster uses the same decisions, and add the credit line for the mark: `Mark: Levni Folio, CC BY 4.0`.

Inspired by brand-kit skills and the open requests to build a kit from a URL alone. Levni answers both by drawing, with no image model.
