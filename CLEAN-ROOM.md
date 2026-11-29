# Our own takes: how we remake a popular skill without copying it

Some skills in the wild teach jobs that Levni users need too: art direction for a page, motion polish, a shot library for video, a brand kit from a URL. We write our own versions for drawn assets. We do not copy them.

## The rules

1. **Start from the job, not the text.** We write down the job in one sentence from what the public README or listing says the skill is for ("pick a shot and fill it with the user's words"). That sentence is all we carry over.
2. **Do not open their prompts while writing.** Whoever writes our `SKILL.md` does not have the other skill's `SKILL.md`, references, examples or card files open, and does not paste them into a model.
3. **Write from Levni.** Every step, rule and example comes from Levni's own fields, elements, critic notes, tools and renders. If a rule cannot point at something Levni really has, it does not go in.
4. **No borrowed names, counts or examples.** We do not reuse their card names, their numbered lists, their example prompts or their wording, even where it would be convenient.
5. **Check before shipping.** `node scripts/check-originality.mjs skills/<ours>/SKILL.md <their-file>` must report no run of eight or more words in common (code identifiers and Levni field names aside). The other file is read only for this check, after ours is written.
6. **Say thank you.** The skill's README line names the skill that showed us the job was worth doing, with a link, as inspiration. Never as a source.
7. **Respect the licence anyway.** If we ever do want to reuse something (a list, a table), it must be under a licence that allows it, and it is credited in the file, as the licence asks.

## What we are making

| job | shown worth doing by | our take | status |
| --- | --- | --- | --- |
| route the job: our tool, or an honest "not in Levni" | the many skills that assume one tool does everything | `levni-router` | shipped |
| art direction for drawn assets | page-design taste skills | `levni-taste` | shipped |
| motion that loops and lands | motion-polish skills | `levni-motion` | shipped |
| a library of ready shots filled with the user's words | shot-card skills for code video | `levni-shots` | shipped |
| a whole brand kit from a name or a URL | brand-kit and image-generation skills (open requests for URL extraction) | `levni-brand` | shipped |
| print production: riso plates, zines, fold-ups | none we know of | `levni-print` | shipped |
| a storyboard and a reel from a shot list | cinematic code-video skills | `levni-storyboard` | shipped |
| a review of a picture before a person sees it | gate and lint steps in taste skills | `levni-critique` | shipped |
| one illustration style per product, with its own palette and checks | illustration-style skill sets (one skill per style) | `levni-looks` | shipped |

Suggest one with an issue titled "skill:" on [Levni-Dev/levni](https://github.com/Levni-Dev/levni/issues/new).
