<div align="center">

<h1>Levni Skills</h1>

**Design skills for agents that draw.**<br>
Art direction and motion for covers, icons, banners, stickers and loops, written for agents that use [Levni](https://levni.dev).

</div>

![Six assets drawn by Levni from the example scenes in this repository: a riso coffee cover, an Open Graph card, a README banner, a four-icon set, a looping seal and a tulip favicon](examples/catalogue.webp)

Most design skills for agents teach web pages. These teach drawn assets: when to draw at all, what to draw, and how to check the picture before a person looks. Levni renders a scene from JSON on your machine and returns its critic's notes, so a skill can tell the agent to render, read the notes, fix the scene and render again.

We are not an AI company. We just draw, and leave the source open.

## Install

With the [skills CLI](https://github.com/vercel-labs/skills) (Node 22.20 or later), from your project:

```bash
npx skills add Levni-Dev/levni-skills
```

As a Claude Code plugin:

```bash
claude plugin marketplace add Levni-Dev/levni-skills
claude plugin install levni-skills@levni-skills
```

The skills drive Levni, so give your agent Levni too:

```bash
claude mcp add levni -- npx -y @levni/levni mcp
```

Other clients and the CLI: see the [Levni README](https://github.com/Levni-Dev/levni#quick-start).

## Skills

| # | skill | what it teaches |
| --- | --- | --- |
| 01 | [`levni-taste`](skills/levni-taste/SKILL.md) | art direction for drawn assets: when not to draw, one style family per brand, icon sets, a small palette, safe areas, text on art, banned slop patterns, and the render, critic, fix loop |
| 02 | [`levni-motion`](skills/levni-motion/SKILL.md) | motion from Levni scenes: the time field `t`, `boil`, `spin` and `drift`, loops that end where they start, frames for Remotion, Motion Canvas and CSS, and which format plays where |

Each skill follows the same five parts: **When**, **Read**, **Do**, **Check**, **Ship**. Every rule maps to a real Levni field, element, format, critic note or tool.

## Examples

Every scene in [`examples/`](examples/) was rendered with Levni 0.4.0 and checked with its critic. Render them again:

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

## Propose a skill

You do not need code. A good proposal answers four questions in plain words:

1. **When** should an agent reach for this skill, and when should it not?
2. **What** does it read before it starts?
3. **What steps** does it take, in order?
4. **How** does it know the result is good, and what does it do when it is not?

Add a scene or a render if you can. Open an [issue on the Levni repository](https://github.com/Levni-Dev/levni/issues/new) with "skill:" in the title. Rough ideas are welcome. Ideas already on the list: poster art direction, palette from a logo, covers for hard news, brand board review, series consistency.

A skill is a folder in `skills/` with a `SKILL.md` (frontmatter `name` and `description`, in the [Agent Skills format](https://agentskills.io/specification)) and a `references/` folder for detail. Keep `SKILL.md` short and checkable, and quote only field and tool names that exist in Levni.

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
