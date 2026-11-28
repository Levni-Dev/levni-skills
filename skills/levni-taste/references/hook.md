# Run the critic automatically: a Stop hook (example, opt in)

This is an example. Nothing in this repository turns it on: `hooks/stop-critic.example.json` is not named `hooks.json` and the plugin manifest does not load it. You add it yourself.

## What it does

When Claude is about to stop, the hook looks at the files git reports as changed (`git status`), keeps the `.json` files that are Levni scenes (an object with an `elements` array), composes each with Levni and prints the critic's notes. If there are notes it exits with code 2: Claude Code feeds stderr back and Claude continues, so it reads the notes, fixes the scene and renders again. With no scene changes, or no notes, it exits 0 and nothing happens.

It does not look at the picture. Rule 8 of the skill (open the image) stays your agent's job. And it is not a replacement for the notes you keep on purpose: a card such as the OG card always reports "weight is lopsided". A hook that blocks on every stop for an expected note would be annoying. The script blocks once per stop (it exits 0 when `stop_hook_active` is set on its input) and Claude can answer with the one-line reason.

## Install

1. Copy [`scripts/stop-critic.mjs`](../../../scripts/stop-critic.mjs) into your project (any folder; the example uses `scripts/`).
2. Make Levni available to it: `npm install @levni/levni` in the project, or set `LEVNI_DIR` to a Levni checkout in the hook command (`LEVNI_DIR=/path/to/levni node ...`).
3. Merge [`hooks/stop-critic.example.json`](../../../hooks/stop-critic.example.json) into `.claude/settings.json` (shared with the team) or `.claude/settings.local.json` (yours only):

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node \"$CLAUDE_PROJECT_DIR\"/scripts/stop-critic.mjs"
          }
        ]
      }
    ]
  }
}
```

The shape (event, then a list of handler groups, then `hooks` with `type: "command"`) is the one in the Claude Code hooks reference ([code.claude.com/docs/en/hooks](https://code.claude.com/docs/en/hooks)). `Stop` takes no `matcher`. The command receives a JSON object on stdin with `session_id`, `transcript_path`, `cwd` and the final assistant text as `last_assistant_message`; exit code 2 blocks the stop and sends stderr to Claude. Check the reference for your Claude Code version before relying on this.

## Test it by hand

```bash
LEVNI_DIR=/path/to/levni node scripts/stop-critic.mjs < /dev/null; echo "exit $?"
```

Edit a scene file so that git shows it as changed and run it again: it prints the notes and exits 2. Without notes it exits 0.

## Limits

- "Changed in the session" is approximated by git's working tree: it also reports scenes you changed before the session, and misses scenes in an untracked-and-ignored folder.
- It composes the scene but does not write an image, so it cannot catch file size or raster problems.
- The critic measures boxes, not meaning ([critic.md](critic.md)).
