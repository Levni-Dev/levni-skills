---
name: levni-print
description: Prepare a Levni picture for print: riso and screen-print plates (one grayscale file per ink, in printing order, with a proof), posters and flyers at the right resolution, and zines with a PDF and an eight-page fold-up on one A4 sheet. Plans the inks for the drums before drawing, so small type lands on a dark plate and nothing folds into the wrong ink. Use for "riso print", "risograph", "screen print", "separate into plates", "print-ready poster", "flyer for the copy shop", "make a zine", "fold-up zine", "print this at A3", or when a picture made with Levni has to go to paper.
license: MIT
metadata:
  author: Ortak Alan
  version: "0.1.0"
  levni: "0.5.0"
---

# Levni print

Paper has rules a screen does not. Count the drums, plan the inks, size for the sheet, then separate and read the proof before anyone loads a drum.

## When

- A Levni picture is going to a riso, a screen-print studio, a copy shop or a home printer.
- A zine, poster series or flyer is being made for paper first.
- Not for offset or CMYK print shops that want a single PDF: send them the PNG at full size, no plates.

## Read

- `render_print` (MCP) or `npx @levni/levni print scene.json out/` splits a scene into plates and returns the plate list. The guide is `docs/print.md` in Levni.
- `npx @levni/levni zine zine.json out/` makes a zine (`docs/zine.md`).
- [references/press.md](references/press.md): drums and inks, sizes and dpi, type on plates, reading `print.json`, and what to tell the printer.

## Do

1. **Ask how many drums and which inks.** A riso has one ink per drum, usually two to four available. Get the hex values the print shop uses for its inks if they have them.
2. **Plan the scene for those inks.** Use no more ink colours than drums. Put the shop's hex values in the scene's `style` (`{ "blue": "#…", "coral": "#…" }`). A pale tint prints as a lighter density of its ink only when that full ink is in the scene too; a tint with no parent ink takes a drum of its own.
3. **Set the type on the darkest ink.** Small text (dates, places, credits) on a light ink is hard to read and folds into the wrong drum when inks outnumber drums. Keep it on the key ink.
4. **Size for the sheet.** `scale` sets pixels per canvas unit; the result reports dpi at A4 and A3. Aim for about 300 dpi at the printed size; draft at `scale: 2`, render the final once.
5. **Separate.** `plates` = the number of drums. Add `halftone` (dot size in px) only if the printer does not screen gray images itself.
6. **Read the result** (below), fix the scene, separate again.
7. **For a zine**, write eight pages and render it: `fold.pdf` is one A4 sheet to print at 100% and fold; `zine.pdf` holds A5 pages for reading or a booklet printer.

## Check

- The plate list has exactly as many plates as drums, and each one is an ink you meant. An unexpected ink name means a colour in the scene was not planned.
- Look at each plate alone in the sheet: every small text sits on the darkest plate; nothing important lives only on the lightest.
- Coverage per plate (in `print.json`): a large full-coverage area is a lot of ink on one pass; check with the printer if a plate is mostly solid.
- The proof (`proof.png`) is what the paper should look like; run once with `shift: 3` to see it with loose registration and make sure it still reads.
- For a zine, open `fold.png`: the top row is upside down on purpose, the red line is the one cut.

## Ship

The plates in order (`plate-1-…` first, lightest ink first), `proof.png`, `sheet.png` and `print.json`, plus a short note for the printer: paper colour, size, the ink for each plate, and whether the gray tints are already screened. For a zine, `fold.pdf` with the line "print at 100%, one side, A4".

Inspired by the print-production steps that design tools usually leave to the print shop. Levni does them from the same JSON that drew the picture.
