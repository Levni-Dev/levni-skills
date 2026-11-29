---
name: levni-looks
description: Choose and apply a Levni look, the scene field that redraws every drawing in another illustration style (halftone, one-line, marker, cutout, airy, stamp, mono), then check the result. Use when someone asks for "a different style", "make it look like a print", "flat illustration", "line art", "black and white", "screen print look", "a calmer style for this page", "match our brand's illustration style", or when one set of drawings has to serve several products that each need their own feel.
license: MIT
metadata:
  author: Ortak Alan
  version: "0.1.0"
  levni: "0.6.0"
---

# Levni looks

A look changes the hand, not the drawing. Pick it for the place the picture will live, keep one look per page, and check that the scene still reads in it.

## When

- One product, one look: a docs site in `airy`, a print run in `stamp`, a newsletter in `halftone`.
- A brand wants its own illustration language without new drawings.
- Not for one picture that just needs better colours: change `style` instead.

## Read

- The scene field `look` and what each look does: Levni's `docs/looks.md`, or levni.dev/looks to see one scene in all of them.
- The critic notes: `render_scene` or `critique_scene` return them.

## Do

1. **Pick by the job, not by taste.** Use the table below. Ask where the picture will be seen and what sits next to it.
2. **Write the scene with colour names only** (`ink`, `blue`, `coral`, `tone-mustard`…). A look reprints names; a raw hex stays as it is and the critic will flag it.
3. **Set the look**: `"look": "stamp"`. If the brand has colours, add them as `style` inks: they win over the look's palette, colour by colour.
4. **Render and read the critic.** Fix every "outside the look" note by naming a colour.
5. **Check the four things a look can break** (below), then render the set.

| the job | look | why |
| --- | --- | --- |
| docs, empty states, onboarding, a calm app | `airy` | thin line and white shapes stay out of the way of the text |
| a newspaper, a newsletter, anything printed in one colour | `halftone` | it has no colour to lose, and it photocopies well |
| a playful product, stickers, social posts | `marker` | a strong line and one fresh ink read at small sizes |
| a landing page, a poster, a bold brand | `cutout` | flat shapes without outlines carry big areas of colour |
| a gallery, an editorial feature, a slow brand | `one-line` | the single line and soft patches feel drawn, not produced |
| merch, packaging, a riso or screen print | `stamp` | two inks are what the press will print anyway |
| a dashboard, a technical product, a series that must stay quiet | `mono` | one hue keeps many pictures from fighting on one page |

## Check

- **Small drawings.** At 120 px or less a thin-line look (`airy`, `one-line`) can lose details: make the drawing bigger or use `marker`.
- **Drawings on drawings.** In `cutout` there are no outlines, so two drawings of the same colour touching become one shape: separate them or put one on a disc.
- **Text contrast.** Type keeps its colour name, so check it against the look's ground: `ink` on `airy` white is indigo, on `halftone` it is black.
- **Dark grounds.** `marker` and `stamp` turn `blue` and `ink` panels into near-black: keep light drawings on them, or use the tone colours for grounds.
- One look per page and per series. Mixing two looks reads as two products.

## Ship

The rendered files, the scene with its `look` (so the next picture matches), and the credit line `Drawings: Levni Folio, CC BY 4.0`.

Inspired by illustration-style skill sets that give each style its own palette and lint. Levni does it with one scene field over the same open drawings.
