# Style families

Levni can draw in many looks. A brand should use one as its main voice and at most one more as support. These are the families and the real switches behind them (Levni 0.4.0, `docs/scene.md`).

| family | switches | good for | keep consistent |
| --- | --- | --- | --- |
| **Riso line art** (house look) | default `finish: "crayon"`, `style: "riso"`, `prop` elements, `panel`, `disc`, `waves` | editorial covers, spot illustrations, icon sets | the same `style`, `plateShift`, prop line weight |
| **Tulip Era** | `style: "miniature"` (aged paper, gold ochre, vermilion, turquoise, lapis, sepia) | culture, history, Turkish and Ottoman themes | do not mix with `riso` in one series |
| **Brand inks** | `style: { "blue": "#...", "coral": "#...", ... }` with house colour names (`paper`, `white`, `ink`, `blue`, `coral`, `green`, `mustard`, `dark`, `tone`, `tone-coral`, `tone-green`, `tone-mustard`) | anything for a brand with its own colours | write the object once and reuse it in every scene |
| **Soft 3D** | `finish: "soft"`, `soft3d` (`preset: "auto"`, palettes `aqua`, `sunset`, `mint-night`, `lilac`, `mono-blue`), `ribbon3d`, `torus3d`, `extrude3d` | product and tech covers, 3D icons | one palette, one `rotate` for every `extrude3d` icon |
| **Little worlds** | `iso` with `preset` (`room`, `desk`, `street`, `city`, `cafe`, `office`, `classroom`), `style: "soft"` or the inked default, `palette` (`house`, `pastel`, `warm`, `blue`) | explainers, "how it works" scenes | one `style` and one `palette` across a series |
| **Pixel and print** | `dither`, scene or element `screen` (`1bit`, `riso`, `blueprint`, `gameboy`, `newsprint`) | dev tools, retro, posters | one preset, one `cell` size |
| **Glyph art** | `glyphfill` (`mode`: `glyph`, `block`, `dot`), `ascii` | dev-tool OG cards, terminal themes | one `mode` and `cell` |
| **Gradient fields** | `meshgrad` with `finish: "soft"` | backgrounds, avatars, README banners | brand `colors`; always a real focus on top |
| **Etching** | `engrave`, `terrain`, `ridgelines` | calm editorial, science, maps | one ink on one ground |
| **Stickers and stamps** | `seal`, `ringtext`, `stub`, `diecut` on props | merch, badges, launch stickers | one `edge`, one `fill` per series |
| **Posters and boards** | `levni poster` / `render_poster`, `levni board` / `render_board` from one `brand` spec | brand identity sheets, launch series | let the brand spec carry the inks; edit scenes from `scenes: true` |

## Icon sets

An icon set reads as one hand when these are the same for every icon:

1. **One scene, one row.** Render the set side by side so differences show (see `examples/icon-set.json`).
2. **One size.** Same `size` with `fit: true`, which scales the visible ink to `size` and centres it.
3. **One finish and one look.** All flat props, or all `extrude3d` with the same `rotate`, `depth` and `lines`. Never some of each.
4. **One ink, one fill.** Map every prop's fills to the same tone with `recolor`, e.g. `{ "mustard": "tone-coral", "coral": "tone-coral" }`.
5. **Same detail level.** Prefer variants with a similar amount of line. Compare candidates with `levni sheet out.png <names>` or MCP `show_props`.
6. **Check small.** Downscale the set to the size it ships at and look again.

## Series

For many covers in one site: fix `style`, `finish` and the look family; vary only the prop and the `seed`. Keep the same distance from the edge and the same focus size across the series.
