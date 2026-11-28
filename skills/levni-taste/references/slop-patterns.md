# Banned slop patterns

Each pattern has a name, how to spot it, and the Levni field, element or critic note that fixes it. If you find one in your scene, fix it before you render again.

| # | pattern | how to spot it | fix in Levni |
| --- | --- | --- | --- |
| 1 | **Lonely cliché** | the whole picture is one heart, bulb, gear, globe, handshake or rocket | write three object metaphors first and keep the sharpest (`docs/scene.md`, "Pick an idea first"); combine two props with slots (`"in": { "ref": ..., "slot": ... }`), e.g. a chart on a TV screen |
| 2 | **Rainbow palette** | four or more strong colours fighting | two main inks plus paper, a third only as an accent; pull props in with `recolor` or `"palette": "blue"`; give a brand its inks once through `style` |
| 3 | **Texture soup** | `glyphs`, `halftone`, `dither`, `flowfield`, `grain` and `confetti` all in one scene | one ground texture per scene; `grain` goes last and once |
| 4 | **Tiny centred thing** | a small object floating in the middle of an empty canvas | critic note "no clear focal symbol"; make the focus at least ~220 px, add scale contrast or rhythm (`waves`, `crowd`, `isotype`) |
| 5 | **Accidental crop** | an object sliced a few pixels by the edge | critic notes "is cut ... by the frame" / "is mostly outside the frame"; pull it in, or bleed it boldly with `"crop": true` |
| 6 | **Gradient as the idea** | a `meshgrad` field with nothing on it, or a purple-to-pink blur that is not the brand's | use the brand's inks in `colors` / `stops`; put a real focus on top; the critic reports "no clear focal symbol" because `meshgrad` is not counted as a focus |
| 7 | **Fake faces and hands** | a drawn face, a hand, a real person | Levni draws people only as faceless pictograms (`person`, `people`, `crowd`, `isotype`); draw an object that stands for the person, or use a photo |
| 8 | **Invented numbers** | a chart or `isotype` share that nobody gave you | charts take numbers you were given; `isotype` "take the share from the story, never invent numbers" |
| 9 | **Fake logos and flags** | a drawn brand mark, a flag that looks like a real country's by accident | no logos in the Folio; place a logo you may use with `image`; `flag` stripes must not imitate a real flag |
| 10 | **Headline as label** | a long sentence set with `label` | `label` is a small mono label; headlines go in `title` or `type` |
| 11 | **Mixed hands in one set** | some icons `finish: "soft"`, some crayon; some `extrude3d`, some flat; different `size` | one finish, one look family, one `size` with `fit: true`, one `recolor` map for the whole set; render the set in one scene and compare |
| 12 | **Sparkle confetti** | `marks`, `ticks` or `confetti` sprinkled to fill space | `ticks` once or twice per scene; fill empty space with rhythm (`waves`, glyph fields, pictogram rows) or leave it empty on purpose |
| 13 | **Energy for the judge** | a sad story drawn loud because an automatic judge scored the calm version low | follow `docs/sensitive.md`: one object, `"palette": "blue"`, a calm panel, no text; do not auto-reject calm images |
| 14 | **Text under the art** | a title over a busy area, a kicker crossing a prop | `title.band`, `title.position`, a `calm` zone in `meshgrad`, or move the focus; with `reflow` the title is kept clear automatically |
| 15 | **One-off style** | each article of a site gets a different look family | one style family per brand, one `style` pack, a fixed `seed` range; see `style-families.md` |
