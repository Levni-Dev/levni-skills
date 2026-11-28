# Taste rules

The long form of the house rules in [`SKILL.md`](../SKILL.md). Each rule has the rule, why it exists, and a self-check question: answer it ✓ or ✗ with where. A ✗ means fix the scene, then render again. Field names come from Levni's `docs/scene.md`.

Other references: [slop-patterns.md](slop-patterns.md) (banned patterns), [formats-and-safe-areas.md](formats-and-safe-areas.md), [critic.md](critic.md), [style-families.md](style-families.md).

## Deciding

### T1. Draw only when a drawing says more than the alternative

**Rule.** Stop and say so when a photo, a screenshot, a real chart, a logo or nothing at all does the job. A photo: the story is about a real person, place or product (Levni draws no faces and no real people). A screenshot: the page documents a UI or a terminal. A real chart: readers need exact values (`bars`, `linechart`, `pie`, `donut` and `isochart` are drawn for illustration, from numbers you were given). A logo: place one you may use with the `image` element; the Folio has none (`BRAND_LOGOS.md`). Nothing: a short note or a page that already has a strong image.
**Why.** A drawing that fills a slot adds weight, not meaning.
**Self-check.** Could a photo, screenshot, real chart or nothing replace this picture without loss? ✓ no / ✗ yes (say which).

### T2. One idea, written down first

**Rule.** Write three object metaphors for the story and keep the sharpest (`docs/scene.md`, "Pick an idea first"). A heart, bulb, gear, globe, handshake or rocket on its own is a cliché; combine two props with slots (`"in": { "ref": ..., "slot": ... }`). Find props with `levni list <word>` or MCP `list_props`, compare with `levni sheet out.png <names>` or `show_props`.
**Why.** The first metaphor is the average one.
**Self-check.** Can I name the idea in one sentence, and is it not a lone cliché? ✓ / ✗

### T3. Hard news is drawn calmly, or not at all

**Rule.** For loss, disaster, illness, courts and grief, read `docs/sensitive.md` first: one object at 35 to 50 % of the height, `"palette": "blue"`, a calm `tone` or `blue` panel, no text, no flags, no logos. Do not auto-reject calm images on score alone.
**Why.** Judges reward energy; the story needs restraint.
**Self-check.** One object, blue only, no text? ✓ / ✗

## Style

### T4. One style family per brand

**Rule.** Choose one family and keep it for every asset: `finish` (`crayon` or `soft`), `style` (`riso`, `miniature`, or brand inks as an object with house colour names; `brandPack` throws on an unknown name or a non-hex value) and one look family (props in line art, `soft3d`/`extrude3d`, `iso`, `dither`/`screen`, `glyphfill`, `meshgrad`, `engrave`/`terrain`, `seal`/`stub`). One main voice, at most one supporting voice. Table: [style-families.md](style-families.md).
**Why.** Consistency is what makes a series look designed.
**Self-check.** Would this asset sit next to the brand's last one without a second look? ✓ / ✗

### T5. Two inks plus paper, one accent

**Rule.** At most two main inks plus paper per scene; a third only as a small accent that appears once or twice (`ticks` "once or twice per scene"). Name colours (`blue`, `ink`, `coral`, `mustard`, `green`, `paper`, `tone`, `tone-coral`, ...) so a `style` pack can re-ink them. Pull a prop in with `recolor` (`{ "mustard": "tone-coral" }`) or `"palette": "blue"`.
**Why.** Four strong colours fight; two plus an accent hold.
**Self-check.** Count the strong colours in the picture: three or fewer, the third small? ✓ / ✗

### T6. One ground texture per scene

**Rule.** Pick one of `glyphs`, `halftone`, `dither`, `flowfield`, `confetti`, `amtone`, `camo`. `grain` goes last and once. Fill empty space with rhythm (`waves`, pictogram rows) or leave it empty on purpose.
**Why.** Texture soup reads as noise.
**Self-check.** Is there exactly one ground texture, and `grain` at most once? ✓ / ✗

### T7. A set is one hand

**Rule.** One scene, one row. Same `size` with `fit: true`, same finish, same look family, one `recolor` map; props with a similar amount of line. Never some `extrude3d` and some flat. Downscale the whole set to its shipping size and look again.
**Why.** One odd icon breaks the set.
**Self-check.** Is any icon heavier, lighter, bigger or in another finish than the rest? ✓ none / ✗ which

## Composition

### T8. One focus, at least about 220 px

**Rule.** One element clearly the largest. The critic checks counted types only (`icon`, `draw`/props, `ascii`, `disc`, `shape`, `sheet`, `window`, `crowd`, `isotype`, `skyline`, charts, soft 3D types). A `seal`, `glyphfill`, `type`, `meshgrad`, `dither`, `engrave`, `terrain` or `iso` hero gets the note even when it is the focus: look, then keep the note with a one-line reason.
**Why.** Two equal things have no focus.
**Self-check.** Can I point at the one thing the eye lands on first? ✓ / ✗

### T9. Air around the focus

**Rule.** Fill the frame but leave room. The focus does not touch the title or the edge unless it bleeds on purpose.
**Why.** A crowded focus loses its shape.
**Self-check.** Is there at least a third of the focus size in clear space around it? ✓ / ✗

### T10. Bleed on purpose only

**Rule.** A cut-off object needs `"crop": true`, or the critic reports "is cut ... by the frame" or "is mostly outside the frame". Fix an accidental cut by pulling the object in, not by setting `crop`.
**Why.** A sliver of cut looks like a mistake.
**Self-check.** Is every cut deliberate and marked `crop`? ✓ / ✗

### T11. Keep inside the safe area

**Rule.** Side margin 5.5 % of the short side. Tall canvases (`story`): 10 % clear at the top and 14 % at the bottom. Text and the focus stay inside; things that are not text may bleed with `crop`. Numbers per format: [formats-and-safe-areas.md](formats-and-safe-areas.md). The critic does not check safe areas.
**Why.** Apps cover the edges.
**Self-check.** Is every word and the focus inside the insets? ✓ / ✗ (which)

### T12. Reuse a cover by reflow, author tall directly

**Rule.** To ship one cover in several sizes, render with `--format og|square|story|youtube` (or `"format"` + `"reflow": true`). Reflow recomposes, it does not crop. When the cluster is wide and shallow, author the tall format directly.
**Why.** A reflowed wide cluster leaves empty bands on a tall canvas.
**Self-check.** Does the reflowed version look composed, not shrunk? ✓ / ✗

## Text

### T13. Headlines are `title` or `type`, never `label`

**Rule.** Headlines go in the `title` layer (`text`, `kicker`, `brand`, `position`: `bottom`, `top`, `left`, `band`) or in `type` elements (bundled OFL fonts drawn as paths: `grotesk`, `black`, `mono`, `pixel`). `label` is a small mono label. The `title` layer uses system fonts in PNG and WebP (librsvg ignores `@font-face`); for exact type in raster output use `type`.
**Why.** `label` at headline size looks like a mistake, and a `title` font may differ per machine.
**Self-check.** Is every headline in `title` or `type`? ✓ / ✗

### T14. Text sits on calm ground

**Rule.** On busy or dark art use `title.band` or `title.color`; without a band the title gets only a thin halo. On a `meshgrad` keep text inside a `calm` zone. Widest word fits the free width: measure before choosing `size` (a heavy word at 230 px ran into a disc in this repo's thumbnail card).
**Why.** Text over a texture is unreadable.
**Self-check.** Does the text sit on flat or calm ground, clear of every prop? ✓ / ✗

### T15. Contrast is yours to check

**Rule.** Levni does not measure contrast. Aim for 4.5:1 for small text and 3:1 for large display type, using the two hex values you set.
**Why.** Nothing else will catch it.
**Self-check.** Did I compute or check the ratio for each text colour? ✓ / ✗

## Truth

### T16. No faces, hands, logos or lookalike flags

**Rule.** People appear only as faceless pictograms (`person`, `people`, `crowd`, `isotype`). Draw an object that stands for the person, or use a photo. No drawn brand marks; `flag` stripes must not imitate a real flag.
**Why.** Levni cannot draw them well, and fake logos mislead.
**Self-check.** Any face, hand, logo or real flag in the picture? ✓ none / ✗

### T17. No invented numbers

**Rule.** Charts and `isotype` shares take numbers you were given. A sample chart says "sample" in the picture.
**Why.** A drawn chart looks like evidence.
**Self-check.** Where did each number come from? ✓ source named / ✗

## The loop

### T18. Render, read, fix the scene, re-render, with a fixed seed

**Rule.** Render with `levni render scene.json out.png` (prints the critic's notes) or `render()` in code. For quick iterations use MCP `critique_scene`. Fix the scene, never add an element to silence a note. Keep `seed` fixed while fixing layout, so any change you see is yours.
**Why.** Same scene, same seed, same picture.
**Self-check.** Did I re-render after the last edit and read the notes? ✓ / ✗

### T19. Look at the picture

**Rule.** The critic is cheap and blind to meaning. Open the image (`<out>.prev.jpg` with `--preview`, or the 560 px preview of `render_scene`). Does the idea read, is the focus the largest thing, is any text cut, does the palette hold? Optional second opinion: `levni judge score` with your own OpenRouter key.
**Why.** Boxes are not pictures.
**Self-check.** Did I open the final image and write what I saw? ✓ / ✗

### T20. Use the real canvas

**Rule.** The MCP tools `render_scene` and `critique_scene` measure against the default 1200 x 673 canvas, even for `og`, `square`, `story` or custom canvases (Levni 0.4.0). For those formats confirm with the CLI or `render()`. The critic does not see the `title` layer: a left title with a right-side drawing reports "weight is lopsided" and that note is expected. `levni check` checks Folio props, not scenes.
**Why.** Notes about the wrong canvas mislead.
**Self-check.** Did the final critic run use the scene's real canvas? ✓ / ✗

### T21. Check the destination

**Rule.** Pixel size matches the destination. File size: `.webp` output steps quality down to stay near 110 KB; prefer `.webp` for web covers, `.png` for pixel art, dither and favicons. Favicons and marks: downscale to 32 px and 16 px and look; if the mark is a blob use a simpler prop or a bolder `diecut`. Icon sets: compare the whole set side by side.
**Why.** A picture that fails at its real size fails.
**Self-check.** Did I see it at the size it ships at? ✓ / ✗

## Motion

### T22. Motion serves the still

**Rule.** The first frame is the still and passes this loop. Use `spin` with whole numbers, only elements that loop, and keep everything but `t` (and `boil`) fixed between frames. Details: the `levni-motion` skill.
**Why.** Email, link previews and reduced-motion users see frame 0.
**Self-check.** Does frame 0 pass T18 to T21? ✓ / ✗

## Shipping

### T23. Hand back the source with the picture

**Rule.** The scene JSON next to the image, the file at the destination size and format, the final critic notes with one line per note kept on purpose, a contact image for a set, and the credit line when Folio drawings are used: "drawings by Ortak Alan (CC BY 4.0)".
**Why.** The scene is the source; the next edit starts from it.
**Self-check.** Can someone re-render my result from what I hand over? ✓ / ✗
