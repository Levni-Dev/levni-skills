<div align="center">

<h1>Levni Skills</h1>

**Design skills for agents that draw.**<br>
Art direction, motion, brand kits, print and review for covers, icons, banners, stickers, loops and promos, written for agents that use [Levni](https://levni.dev). Every skill with a picture it drew: [levni.dev/skills](https://levni.dev/skills/).

</div>

![Sixteen assets drawn by Levni from the recipe cards in this repository: a blog cover, an OG card, a README banner, a YouTube thumbnail, a square post, a story, a favicon mark, an icon set, a sticker, a dithered hero, an ASCII card, an isometric spot scene, a soft 3D icon, a mesh gradient title, a hand-drawn chart and a poster](examples/recipes.webp)

Most design skills for agents teach web pages. These teach drawn assets: when to draw at all, what to draw, and how to check the picture before a person looks. `levni-taste` opens with nine house rules, routes each kind of asset to one of 16 recipe cards, and ends with a list of things never to do. Levni renders a scene from JSON on your machine and returns its critic's notes, so a skill can tell the agent to render, read the notes, fix the scene and render again.

We are not an AI company. We just draw, and leave the source open.

## Install

### Claude Code: the plugin (recommended)

One plugin brings everything: the Levni MCP server and all nine skills.

```bash
claude plugin marketplace add Levni-Dev/levni-skills
claude plugin install levni@levni
```

Then ask for what you need: "a blog cover about slow coffee", "a brand kit for Lale Studio", "a looping README banner". Restart Claude Code after installing so the MCP server starts.

**Updates:** when a new `@levni/levni` is published on npm, a daily job here pins the plugin to it and raises its version. Turn on auto-update for the `levni` marketplace in `/plugin` → Marketplaces to get it without asking, or run `claude plugin marketplace update levni`.

What the plugin runs and touches:

- **MCP server:** `npx -y @levni/levni@0.6.0 mcp`, pinned to an exact published npm version, kept current by [a daily job](.github/workflows/bump-levni.yml). Needs Node.js 20 or newer; `ffmpeg` only for `.mp4`.
- **Tools:** `route_design`, `scene_guide`, `list_props`, `show_props`, `render_scene`, `critique_scene`, `render_animation`, `render_board`, `render_poster`, `render_brand_kit`, `render_storyboard`, `render_print`, `render_shot`, `render_reel`, `render_promo` ([reference](https://levni.dev/mcp/)).
- **Files:** writes only the paths you or the agent name with `out` / `out_dir`, relative to your project.
- **Network:** none while drawing. Levni fetches one web page only when you give it a site URL (`render_brand_kit` or `render_promo` with `url`). No telemetry, no account, no API key.
- **Optional Ghost tools** (`ghost_drafts`, `ghost_preview`, `ghost_apply`) appear only if you set `GHOST_ADMIN_API_URL` and `GHOST_ADMIN_API_KEY` yourself, and talk only to your own Ghost site.

Already have Levni as a separate MCP server (`claude mcp add levni ...`)? Remove it with `claude mcp remove levni` so the tools are not listed twice.

### Other agents

With the [skills CLI](https://github.com/vercel-labs/skills) (Node 22.20 or later), from your project:

```bash
npx skills add Levni-Dev/levni-skills
```

In Codex: copy (or symlink) the skill folders into `.agents/skills/` in your repository, or `~/.agents/skills/` for every project. Each skill carries `agents/openai.yaml`, so it shows in Codex with its name, a short description, the Levni mark and a starter prompt; mention one with `$levni-brand`.

```bash
git clone https://github.com/Levni-Dev/levni-skills /tmp/levni-skills && mkdir -p .agents/skills && cp -R /tmp/levni-skills/skills/* .agents/skills/
```

Without the plugin, give your agent Levni yourself:

```bash
claude mcp add levni -- npx -y @levni/levni mcp
```

In Codex: `codex mcp add levni -- npx -y @levni/levni mcp`. Other clients and the CLI: see the [Levni README](https://github.com/Levni-Dev/levni#quick-start).

## Skills

| # | skill | what it teaches |
| --- | --- | --- |
| 01 | [`levni-taste`](skills/levni-taste/SKILL.md) | art direction for drawn assets: house rules, a kind to recipe table with 16 recipe cards, a Never list, and the render, critic, look, fix loop. The long form is 23 numbered rules with self-check questions in [`taste-rules.md`](skills/levni-taste/references/taste-rules.md) |
| 02 | [`levni-motion`](skills/levni-motion/SKILL.md) | motion from Levni scenes: `levni animate`, motion on any element, the time field `t`, `boil`, loops that end where they start, frames for Remotion, Motion Canvas and CSS, and which format plays where |
| 03 | [`levni-shots`](skills/levni-shots/SKILL.md) | 25 ready-made motion shots (logo sting, launch card, typed headline, quote, story, chart, riso print run): pick one, fill the user's words, drawing and inks, render a loop. Needs Levni 0.5.0 |
| 04 | [`levni-router`](skills/levni-router/SKILL.md) | route the job first: the Levni tool for it, the assets to use with their licences, or a plain "not in Levni" with open tools that do it. Needs Levni 0.6.0 |
| 05 | [`levni-brand`](skills/levni-brand/SKILL.md) | a first, consistent brand kit from a name, a short brief or a website: five questions, choosing the mark on purpose, settling the inks, drafting the board first, then the whole kit and a ten-second promo. Promo needs Levni 0.6.0 |
| 06 | [`levni-print`](skills/levni-print/SKILL.md) | print production: plan the inks for the drums, keep small type on the dark plate, size for the sheet, separate into riso plates, read the proof, and make zines with an A4 fold-up |
| 07 | [`levni-critique`](skills/levni-critique/SKILL.md) | review before a person sees it: the critic's notes with their fixes, eight checks the critic cannot make (edges, type contrast, drawings on drawings, phone size, focal point, words, credits, subject), loop seams, and a keep, fixed, choice report |
| 08 | [`levni-storyboard`](skills/levni-storyboard/SKILL.md) | a short video planned as a drawn shot list: five beats, cameras, brand grounds, the sheet for approval, then full-size frames with timings or a Levni reel |
| 09 | [`levni-looks`](skills/levni-looks/SKILL.md) | pick a look by the job (halftone, one-line, marker, cutout, airy, stamp, mono), write scenes a look can reprint, and check the four things a look can break. Needs Levni 0.6.0 |

Each skill follows the same five parts: **When**, **Read**, **Do**, **Check**, **Ship**. Every rule maps to a real Levni field, element, format, critic note or tool.

## Recipes

Each card in [`skills/levni-taste/recipes/`](skills/levni-taste/recipes/) has the intent in two lines, the complete scene JSON (also in `recipes/scenes/`), the few fields worth changing, pitfalls we hit while making it, and the critic notes to expect. Pictures are in `recipes/img/`. Cards marked "loop" also have a `-loop.webp` made with `levni animate` (16 frames at 480 px wide).

| # | card | for | size | loop | critic |
| --- | --- | --- | --- | --- | --- |
| 01 | [blog cover](skills/levni-taste/recipes/01-blog-cover.md) | article cover | 1200 x 673 | | clean |
| 02 | [OG card](skills/levni-taste/recipes/02-og-card.md) | link preview | 1200 x 630 | | lopsided: expected, the critic does not see the title |
| 03 | [README banner](skills/levni-taste/recipes/03-readme-banner.md) | repo header | 1280 x 640 | yes | clean |
| 04 | [YouTube thumbnail](skills/levni-taste/recipes/04-youtube-thumbnail.md) | video thumbnail | 1280 x 720 | | clean |
| 05 | [square post](skills/levni-taste/recipes/05-square-post.md) | social square | 1080 x 1080 | | clean |
| 06 | [story](skills/levni-taste/recipes/06-story.md) | vertical story | 1080 x 1920 | | clean |
| 07 | [favicon mark](skills/levni-taste/recipes/07-favicon-mark.md) | favicon, app mark | 1080 x 1080 | | clean |
| 08 | [icon set](skills/levni-taste/recipes/08-icon-set.md) | four icons, one hand | 1200 x 673 | | clean |
| 09 | [sticker or seal](skills/levni-taste/recipes/09-sticker-seal.md) | seal, sticker, ticket | 1200 x 673 | yes | lopsided and no focal symbol: expected |
| 10 | [dithered hero](skills/levni-taste/recipes/10-dither-hero.md) | pixel-art hero | 1200 x 630 | yes | no focal symbol: expected |
| 11 | [ASCII card](skills/levni-taste/recipes/11-ascii-card.md) | dev-tool card | 1200 x 630 | yes | no focal symbol: expected |
| 12 | [isometric spot](skills/levni-taste/recipes/12-iso-spot.md) | small diorama | 1200 x 673 | | no focal symbol: expected |
| 13 | [soft 3D icon](skills/levni-taste/recipes/13-soft3d-icon.md) | 3D icon | 1080 x 1080 | yes | clean |
| 14 | [mesh title](skills/levni-taste/recipes/14-mesh-title.md) | gradient with title | 1200 x 673 | yes | no focal symbol: expected |
| 15 | [hand-drawn chart](skills/levni-taste/recipes/15-chart-hand.md) | bar chart | 1200 x 673 | | clean |
| 16 | [poster](skills/levni-taste/recipes/16-poster.md) | module-grid poster | 1200 x 1600 | | no focal symbol: expected |

The gate renders every card's scene and fails on a Levni error, on a critic note the card does not list, or when a card's JSON differs from its scene file:

```bash
LEVNI_DIR=/path/to/levni node scripts/check-recipes.mjs   # a Levni checkout
node scripts/check-recipes.mjs                            # or with @levni/levni installed
```

To run the critic automatically on scene files a session changed, there is an opt-in Claude Code Stop hook example: [`hook.md`](skills/levni-taste/references/hook.md).

## Examples

Every scene in [`examples/`](examples/) was rendered with Levni and checked with its critic. Render them, and the recipe images, again:

```bash
LEVNI_DIR=/path/to/levni node scripts/build-images.mjs   # a Levni checkout
node scripts/build-images.mjs                            # or with @levni/levni installed
```

| scene | critic |
| --- | --- |
| [`cover-riso.json`](examples/cover-riso.json) | no layout problems |
| [`og-card.json`](examples/og-card.json) | weight is lopsided: expected, the critic does not see the title layer |
| [`icon-set.json`](examples/icon-set.json) | no layout problems |
| [`readme-banner.json`](examples/readme-banner.json) | no layout problems |
| [`favicon-mark.json`](examples/favicon-mark.json) | no layout problems |
| [`motion-loop.json`](examples/motion-loop.json) | no clear focal symbol: expected, the critic does not count a `seal` as a focus. `t = 0` and `t = 1` match |

![Four frames of the looping seal at t = 0, 0.25, 0.5 and 0.75](examples/motion-loop-frames.webp)

## Our own takes

Some popular skills teach jobs Levni users need too. We remake them for drawn assets, from the job alone, without copying a word: the rules are in [CLEAN-ROOM.md](CLEAN-ROOM.md), with the list of what is shipped, next and wanted, and `scripts/check-originality.mjs` checks every new skill against the one that inspired it.

## Propose a skill

You do not need code. A good proposal answers four questions in plain words:

1. **When** should an agent reach for this skill, and when should it not?
2. **What** does it read before it starts?
3. **What steps** does it take, in order?
4. **How** does it know the result is good, and what does it do when it is not?

Add a scene or a render if you can. Open an [issue on the Levni repository](https://github.com/Levni-Dev/levni/issues/new) with "skill:" in the title. Rough ideas are welcome. Ideas already on the list: poster art direction, palette from a logo, covers for hard news, brand board review, series consistency.

A skill is a folder in `skills/` with a `SKILL.md` (frontmatter `name` and `description` of at most 1024 characters, in the [Agent Skills format](https://agentskills.io/specification)) and a `references/` folder for detail. Keep `SKILL.md` short and checkable, and quote only field and tool names that exist in Levni. A new recipe is a card, a scene file and an image; `scripts/check-recipes.mjs` must pass.

## Links

- [levni.dev](https://levni.dev): the editor, gallery, library and docs
- [Levni on GitHub](https://github.com/Levni-Dev/levni): the engine, the CLI and the MCP server
- [Scene format](https://github.com/Levni-Dev/levni/blob/main/docs/scene.md)

## Licence

Skills, scripts and scenes: [MIT](LICENSE). Images in `examples/` use drawings from the Levni Folio: drawings by Ortak Alan (CC BY 4.0).

---

<div align="center">
<sub>No image model was harmed in the making of these skills.</sub>
</div>
