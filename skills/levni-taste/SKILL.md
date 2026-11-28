---
name: levni-taste
description: Art direction for drawn visual assets made with Levni (covers, Open Graph cards, README banners, favicons, icon sets, posters, stickers, dithered, ASCII, isometric and soft-3D art). Use when an agent must make or review an illustration, cover, icon set or brand asset as a Levni scene, when it must decide whether to draw at all, or when it must fix what the Levni critic reports. Teaches one style family per brand, a small palette with one accent, safe areas per format, text on art, banned slop patterns, and the render, critic, fix, re-render and size-check loop.
license: MIT
metadata:
  author: Ortak Alan
  version: "0.1.0"
  levni: "0.4.0"
---

# Levni taste

Art direction for pictures an agent draws with [Levni](https://levni.dev): a JSON scene in, a PNG, WebP or SVG out, drawn locally. This skill does not teach UI. It teaches when to draw, what to draw, and how to check the result before a person looks.

Every rule below maps to something Levni really has: a scene field, an element type, a style name, a format, a critic note, a CLI command or an MCP tool. If a rule needs a check Levni cannot do, it says so.

## When

Use this skill when the task is a drawn asset:

- a blog or article cover, an Open Graph card, a README banner, a social square or story;
- a favicon, an app mark or a sticker;
- a set of icons or spot illustrations that must look like one hand;
- a poster series or a brand board (`render_poster`, `render_board`);
- reviewing a Levni scene someone else wrote.

Do not use it for web pages, components or UI layout.

## Read

Before the first scene:

1. The scene format, once: MCP `scene_guide`, or `docs/scene.md` in the Levni repo. Field names in this skill come from it.
2. The brief: what the picture is for, where it will be shown, the size it ships at, the brand inks if there are any.
3. The brand, if it has one: a `brand.json` (`{ "brand": { "name", "tagline", "mark", "inks", "words" } }`) or a few hex colours.
4. For hard news (loss, disaster, illness, courts, grief): `docs/sensitive.md` in the Levni repo. It overrides the rest of this file.

Reference files in this skill:

- [references/slop-patterns.md](references/slop-patterns.md): the banned patterns, each with its fix.
- [references/formats-and-safe-areas.md](references/formats-and-safe-areas.md): sizes, safe areas and size budgets per destination.
- [references/critic.md](references/critic.md): every critic note, what it measures, and its blind spots.
- [references/style-families.md](references/style-families.md): the style families Levni draws and how to keep one per brand.

## Do

### 1. Decide whether to draw

Draw only when a drawing says something a photo, a screenshot or nothing would not. Stop and say so when:

- **A photo is better.** The story is about a real person, place, product or event. Levni draws no faces and no real people (`docs/scene.md`: "No faces, no hands"). Use the photo.
- **A screenshot is better.** The page documents a UI, a terminal output or a dashboard. Show the real thing.
- **A real chart is better.** Readers must read exact values. Levni's `bars`, `linechart`, `pie`, `donut` and `isochart` are hand-drawn for illustration; use them only with numbers you were given, never invented ones.
- **A logo is needed.** The Folio has no brand logos (`BRAND_LOGOS.md`). If you have the right to show a logo, place it with the `image` element; do not draw one.
- **Nothing is better.** A short note, a changelog line or a page that already has a strong image does not need a cover.

### 2. Pick one idea

Write three object metaphors for the story and keep the sharpest (`docs/scene.md`, "Pick an idea first"). A heart, bulb, gear, globe, handshake or rocket on its own is a cliché. Find props with `list_props` (MCP) or `levni list <word>`, and compare variants with `show_props` or `levni sheet out.png <name> ...`.

### 3. Pick one style family per brand

Choose one family and keep it for every asset of that brand. The families, with their real switches, are in [references/style-families.md](references/style-families.md). In short:

- `finish`: `crayon` (default, hand-inked, riso plates, paper grain) or `soft` (clean edges, film grain). Do not mix finishes inside one set.
- `style`: `riso` (default), `miniature`, or the brand's own inks as an object, e.g. `{ "blue": "#4B2FD6", "coral": "#FF3A44" }`. Keys must be house colour names; `brandPack` throws on an unknown name or a non-hex value.
- A look family: props in line art, `soft3d` / `extrude3d`, `iso`, `dither` / `screen`, `glyphfill`, `meshgrad`, `engrave` / `terrain`, `seal` / `stub`. Pick one as the brand's main voice and at most one more as a supporting voice.

### 4. Keep the palette small

House rule from `docs/scene.md`: at most two main inks plus paper per scene; a third colour only as a small accent. Do it with real fields:

- Name colours (`blue`, `ink`, `coral`, `mustard`, `green`, `paper`, `tone`, `tone-coral`, ...) so a `style` pack can re-ink them.
- Pull a prop into the palette with `recolor` (`{ "mustard": "tone-coral" }`) or fold it into blue with `"palette": "blue"`.
- Let the accent appear once or twice. `ticks` is meant "once or twice per scene".

### 5. Compose for the destination

Pick the canvas with `format` (`cover`, `og`, `square`, `story`, `youtube`, `poster`, `poster-tall`, `a4`) or `canvas: [w, h]`. Then:

- **One focus.** One element clearly the largest, at least ~220 px. The critic checks this.
- **Air around the focus.** Fill the frame, but leave the focus room.
- **Bleed on purpose only.** A cut-off object needs `"crop": true`, or the critic flags it.
- **Respect the safe area.** Keep text and the focus inside it. Numbers per format: [references/formats-and-safe-areas.md](references/formats-and-safe-areas.md).
- **Reuse, do not crop.** To ship one cover in several sizes, render the same scene with `--format og|square|story|youtube` (CLI) or `"format"` + `"reflow": true`. Reflow recomposes; it does not crop. Author tall formats directly when the cluster is wide and shallow.

### 6. Put text on art carefully

- Headlines go in the `title` layer (`text`, `kicker`, `brand`, `position`: `bottom`, `top`, `left`, `band`) or in `type` elements (bundled OFL fonts drawn as paths: `grotesk`, `black`, `mono`, `pixel`). `label` is a small mono label, "not for headlines".
- On busy or dark art use `title.band`, or `title.color`. Without a band the title gets only a thin halo.
- For a mesh-gradient background, keep text in a `calm` zone of the `meshgrad`.
- The `title` layer uses system fonts in PNG and WebP (librsvg ignores `@font-face`). For exact type in raster output, use `type`.
- Levni does not measure text contrast. Check it yourself: aim for at least 4.5:1 for small text and 3:1 for large display type, using the two hex values you set.
- Sensitive stories: no text in the picture at all (`docs/sensitive.md`).

### 7. Avoid slop

Read [references/slop-patterns.md](references/slop-patterns.md) once per task. Each banned pattern there names the Levni field or note that catches or fixes it.

## Check

Run this loop for every asset. Stop only when every step passes or every remaining note is explained in one line.

1. **Render.** MCP `render_scene` with `out`, or `levni render scene.json out.png`. Both return the critic's notes.
2. **Read the notes.** For quick iterations without an image, use `critique_scene`. What each note means and how to fix it: [references/critic.md](references/critic.md).
3. **Fix the scene, not the note.** Move, resize, set `crop` only when the cut is the idea. Never add an element just to silence a note.
4. **Re-render** with the same `seed`. Same scene, same seed, same picture, so any change you see is your change.
5. **Look at the picture.** The critic is "cheap and blind to meaning". Look at the preview (`render_scene` returns a 560 px preview; the CLI writes `<out>.prev.jpg` with `--preview`). Check: does the idea read, is the focus the largest thing, is any text cut, does the palette hold.
6. **Size checks.**
   - Pixel size matches the destination (table in the formats reference).
   - File size: `.webp` output steps quality down to stay under about 110 KB (`toWebp`, `budgetKB: 110`); prefer `.webp` for web covers and `.png` for crisp pixel art and favicons.
   - Favicons and marks: downscale the square render to 32 px and 16 px and look. If the mark is a blob, use a simpler prop, a bolder `diecut`, or fill more of the square.
   - Icon sets: render the whole set in one scene and compare stroke, fill and size side by side.
7. **Optional second opinion.** `levni judge score` rates an image for a brief with the user's own OpenRouter key. Do not auto-reject calm images on sensitive topics; judges under-rate them (`docs/sensitive.md`).

### Known critic gaps to work around

- The MCP tools `render_scene` and `critique_scene` measure against the default 1200 × 673 canvas, even for `og`, `square`, `story` or custom canvases (Levni 0.4.0). For those formats, confirm with the CLI (`levni render`), which passes the real canvas.
- The critic does not see the `title` layer. A left title with a right-side drawing reports "weight is lopsided"; that note is expected.
- The focal-symbol check counts only some element types (list in [references/critic.md](references/critic.md)). A big `seal`, `glyphfill`, `type` or `meshgrad` hero gets "no clear focal symbol" even when it is the focus.
- `levni check` checks Folio props, not scenes. Do not pass it a scene file.

## Ship

Hand back:

- the scene JSON (it is the source; keep it next to the image);
- the rendered file at the destination size and format;
- the critic's final notes, with one line per note you kept on purpose;
- for a set: every file, plus a contact image of the set;
- the credit line when Folio drawings are used: "drawings by Ortak Alan (CC BY 4.0)".

## Examples

Scenes in this repository's `examples/` folder, each rendered with Levni 0.4.0 and checked with its critic:

| scene | shows | critic |
| --- | --- | --- |
| `cover-riso.json` | one focus on a disc, two inks plus one coral accent, a label inside the card | clean |
| `og-card.json` | `format: "og"`, `title` with `position: "left"`, the drawing on the right | "weight is lopsided": expected, the critic cannot see the title |
| `icon-set.json` | four props, one size with `fit`, one ink and one fill through `recolor` | clean |
| `readme-banner.json` | 1280 × 640, `meshgrad` with a `calm` zone, `type` headline, `extrude3d` focus | clean |
| `favicon-mark.json` | `square`, one prop with `diecut`, filling most of the square for 32 px | clean |
