---
name: levni-storyboard
description: Plan a short video or animated piece as a shot list, draw it as a Levni storyboard sheet for the person to approve, then turn the approved shots into full-size frames for a video tool or straight into a Levni reel with transitions. Use for "storyboard this ad", "plan a 15 second teaser", "shot list for a launch video", "an explainer in five scenes", "reel for Instagram from this brief", "animatic", or before any video longer than one shot.
license: MIT
metadata:
  author: Ortak Alan
  version: "0.1.0"
  levni: "0.5.0"
---

# Levni storyboard

Agree on the shots before anything moves. A sheet of drawn frames is cheap to change; a finished video is not.

## When

- A brief for a short video, ad, teaser, explainer or social reel with more than one shot.
- A person wants to see the plan before the render.
- Not for one looping shot: use `render_shot` or `render_animation`.

## Read

- `render_storyboard` (MCP) or `npx @levni/levni storyboard spec.json board.png` draws the sheet; the guide is `docs/storyboard.md` in Levni.
- `render_reel` joins scenes into one MP4, GIF or WebP with transitions (`docs/reel.md`).
- [references/beats.md](references/beats.md): a five-beat outline, timing, cameras, grounds, and the steps from sheet to frames to reel.

## Do

1. **Outline the beats** in one line each before choosing pictures (the reference has a five-beat outline that fits 10 to 30 seconds).
2. **Write the shots.** For each: `id`, `title`, one `prop` (or up to four `props`), a `camera`, the on-screen `text` (short: it has to read in two seconds), a `duration`, and a `note` for anything the frame cannot show.
3. **Pick the drawings** with `route_design` or `list_props`. An unknown prop name does not fail: it draws a crossed-out placeholder and adds a warning. Read the warnings.
4. **Brand it.** `brand: { name, mark, inks }`, and give every shot a `background` from the brand's inks, alternating two grounds, so no frame falls back to a colour outside the brand.
5. **Draw the sheet** and show it. Change the spec, not the image, until the person agrees.
6. **Make the frames**: `--frames-dir` writes every shot at full size plus `shots.json` with each shot's start time, ready for a video editor's timeline.
7. **Or make the reel** in Levni: each shot's scene (from `expandStoryboard`, or written by hand) becomes a clip of its `duration` in `render_reel`, with one transition style throughout.

## Check

- No warnings left, or each one answered (a placeholder kept on purpose).
- Every frame's text reads at the sheet's size; if it does not on the sheet, it will not on a phone.
- The camera changes from shot to shot: two identical framings in a row read as a mistake.
- Durations add up to the brief's length, and the reel's length is that sum minus one transition per cut.
- Run the `levni-critique` checks on the hero frame and the last frame: those are the ones people screenshot.

## Ship

The sheet first (for approval), then the frames folder with `shots.json`, or the reel file, and the spec, so the next version starts from it.

Inspired by code-video skills that plan shots as cards. This one draws the plan first, in the same inks as the finished piece.
