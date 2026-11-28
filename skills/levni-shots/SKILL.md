---
name: levni-shots
description: Make short looping motion pieces (a launch card, a logo sting, a typed headline, a quote, a story, a stat, a chart, a riso print run) from ready-made Levni shots with the user's own words, drawing and colours. Use when asked to "make an animated post", "logo animation", "launch GIF", "animated story", "a moving banner", "animate this headline", "a loop for X or Instagram", or for any short brand motion where a template fits. Picks the shot, fills its slots, renders GIF, WebP, MP4 or PNG locally with no image model.
license: MIT
metadata:
  author: Ortak Alan
  version: "0.1.0"
  levni: "0.5.0"
---

# Levni shots

A shot is a ready-made piece of motion with slots. You pick the shot that fits the message, fill the slots with the
user's words, a drawing from the Levni Folio and their colours, and render it. Every shot lays itself out for every
format, so the same call makes a cover, a square post and a story.

Needs Levni 0.5.0 or newer: `npx @levni/levni shot --list` must list the shots, or the MCP tool list must contain
`render_shot`. See them all moving at https://levni.dev/shots/.

## House rules

1. **One message per shot.** A shot carries one headline. Two ideas make two shots.
2. **Short words.** Titles of one to five words read in a loop; a quote can be one sentence.
3. **Real drawings only.** `mark` is a Folio name: find it with `list_props` or `npx @levni/levni list <word>`. Never invent one.
4. **The user's colours or none.** Pass `inks` only from the brand (hex). Without them the house riso inks are right.
5. **Format from the destination.** Story for Instagram and TikTok stories, square for feed posts, youtube or hd for video, readme for a GitHub README, og for link previews, cover for blogs.
6. **Look before you ship.** Render the PNG still first, or read the frame strip `render_shot` returns. Fix words that crowd before making the loop.

## Pick a shot

| shot | kind | what moves | slots it uses |
| --- | --- | --- | --- |
| `typed-headline` | text | The headline types itself while the mark pops in and floats. |  |
| `headline-slide` | text | Headline and subtitle slide in from the left on a blue ground. |  |
| `kicker-wipe` | text | A coral bar wipes in, the headline is uncovered, the mark is drawn on. |  |
| `quote` | text | A quote types itself in serif; the attribution fades in after. | title, subtitle, mark |
| `big-number` | data | A number types itself; a row of drawings sways underneath. | title, subtitle, mark |
| `list-stagger` | text | A title, then a list whose lines slide in one after another. | title, items |
| `cta-pop` | text | A headline, then a button that pops in and pulses. | title, subtitle, cta |
| `logo-sting` | mark | A disc and the mark pop in, the name types itself, a line fades in. | title, subtitle, mark |
| `mark-float` | mark | The mark floats over a breathing disc, the title below. |  |
| `mark-draw` | mark | The mark is drawn on line by line, then coloured in. |  |
| `mark-print` | mark | The mark is printed like a riso run, one ink plate at a time. |  |
| `seal-spin` | mark | A seal with the mark at its centre turns slowly. | title, subtitle, mark |
| `error-wiggle` | mark | A big title and a mark that shakes: 404s, empty states. | title, subtitle, mark |
| `confetti-launch` | scene | Confetti falls on a dark card; the mark pops in and the title types. | title |
| `rain` | scene | Rain falls past a drifting cloud: weather, mood, a slow day. | title, subtitle, mark |
| `snow` | scene | Snow falls over a still drawing on pale hills. | title, subtitle, mark |
| `night` | scene | Stars blink out of step over dark hills; the moon floats. | title, mark |
| `sunburst` | scene | Rays turn behind the mark; a bright hero for good news. | title, mark |
| `mesh-breathe` | scene | A dark mesh gradient breathes behind a typed title. | title |
| `ascii-globe` | scene | A globe of text characters turns beside a typed title. | title |
| `turntable` | scene | The mark as a 3D object, turning once a loop. | title, mark |
| `camera-push` | scene | A cover where the view slowly pushes in while the mark floats. | title, mark |
| `bars-grow` | data | Bars rise one after another; the last one is the news. | title, subtitle, values |
| `palette-rise` | data | Brand colour swatches rise one after another, then their codes. | title, inks |
| `print-run` | mark | Three drawings printed like a riso run, one after another. | title, extra, mark |

Every shot also takes `title`, `subtitle`, `kicker`, `mark`, `inks`, `format` and `seed`. Left-out slots keep the
shot's sample, so check that no sample text is left in what you deliver.

## Do

CLI:

```bash
npx @levni/levni shot logo-sting sting.png  --title "Lale Studio" --mark tulip --format square   # look first
npx @levni/levni shot logo-sting sting.gif  --title "Lale Studio" --mark tulip --format square --width 800
npx @levni/levni shot list-stagger notes.mp4 --title "v2.0" --items "Dark mode,Faster search" --format story
```

MCP: `render_shot` with `name`, `fields` and `out`; with no name it lists the shots.

Need something a shot does not do? Write the scene out (`out.json`), change it, and render it with
`levni animate` (the `levni-motion` skill covers the fields).

## Check

- No sample text left (`Ship it today`, `One JSON file, every format.`) unless the user wanted it.
- The title fits its box without crowding the drawing in the chosen format.
- The loop is under the destination's size: GIF for READMEs and chat, WebP for web pages, MP4 for X and video.

## Never

- Never put a real company's logo in `mark`; the Folio has no brand logos.
- Never use a shot to fake a product screenshot or a real person.
- Never claim the animation was made by an image or video model: Levni draws it from JSON.
