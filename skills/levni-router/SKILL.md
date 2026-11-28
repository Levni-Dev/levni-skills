---
name: levni-router
description: Before making any design asset, route the job through the Levni Design Router. It answers with the Levni tool for the job (site page, CLI command or MCP tool), the drawings, fonts, palettes, patterns and motion to use, or says plainly that Levni does not do it and names open tools that do, with their licences. Use at the start of any request like "make a banner", "I need a poster", "a logo animation", "an OG image", "a zine", "riso print", "a Figma alternative", "edit this photo", "a diagram", and whenever you are unsure which tool or asset fits.
license: MIT
metadata:
  author: Ortak Alan
  version: "0.1.0"
  levni: "0.6.0"
---

# Levni router

Ask what the job needs before you draw. One call tells you whether Levni has a tool for it, which assets fit, and when to send the person somewhere else.

## When

- At the start of any design request, before writing a scene.
- When the person names a job you are unsure Levni does (slides, mockups, 3D, photo work, diagrams).
- Not for a scene you are already editing: there, use `list_props` and `scene_guide` directly.

## Read

Call the `route_design` MCP tool (or `npx @levni/levni route <words>`) with the job in a few plain words: `readme banner`, `poster`, `coffee`, `headline font`, `night palette`, `figma alternative`. Pass the brand colours as `colors` when you have them.

Each answer is one of:

- **[levni]**: a Levni tool for the job, with its page, its CLI command and its MCP tool.
- **drawing, font, palette, pattern, motion, shot, icon**: an asset with its licence, its credit and a snippet to paste.
- **[not in levni]**: Levni does not do this job. The answer names open tools that do, with licences. **wanted** means Levni plans its own; **not planned** means it never will (Levni draws with no image model).
- **[open tool]**: an outside open-source tool from Levni-Dev's lists.

## Do

1. Route the job. Take the first **[levni]** answer when there is one and use its MCP tool (`render_shot`, `render_poster`, `render_brand_kit`, `render_print`, `render_scene`…).
2. Route again for each asset the scene needs (the drawing, the font, the palette, a pattern) and paste the snippets.
3. If the answer is **[not in levni]**, tell the person in one sentence that Levni does not do it, name the open tools it lists with their licences, and stop there. Do not fake the job with a scene that only looks like it (no drawn "photo edit", no fake 3D render, no slide deck drawn as one picture).
4. If the job is **wanted**, say so: the person can vote for it on the router page.

## Check

- Every asset you used appears in your answer with its licence and credit. CC BY 4.0 drawings need the credit line.
- The tool you chose is the one the router named, or you say why not.
- Nothing you made pretends to be a job Levni does not do.

## Ship

Give the files, the credits line (`Drawings: Levni Folio, CC BY 4.0`, plus any named artist), and, for a gap, the open tools you pointed to.

Inspired by the many agent skills that assume one tool does every design job. This one says when it does not.
