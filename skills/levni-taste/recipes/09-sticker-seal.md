---
name: sticker-seal
use: Stamp, badge, die-cut sticker and ticket for a README or merch
format: canvas default 1200 x 673, .webp (loop: animated .webp or .gif)
family: Stickers and stamps
moves: yes
expect: weight is lopsided | no clear focal symbol
---

# 09 Sticker or seal

![Sticker or seal](img/sticker-seal.webp)

![Loop of the same scene](img/sticker-seal-loop.webp)

Loop: `levni animate recipes/scenes/sticker-seal.json out.webp --width 480 --frames 16` (16 frames, 12 fps).

## Intent

A scalloped seal with a ring of text around it, a die-cut prop and a ticket stub. Seal and ring turn in opposite directions in the loop.
The seal is the focus, though the critic does not count it.

## Scene

Saved as [`scenes/sticker-seal.json`](scenes/sticker-seal.json).

```json
{ "seed": 6, "background": "paper", "elements": [
  { "type": "seal", "x": 400, "y": 340, "size": 440, "edge": "scallop", "fill": "coral", "text": "small studio", "word": "2026", "sub": "est.", "wordColor": "paper", "spin": 1 },
  { "type": "ringtext", "x": 400, "y": 340, "r": 262, "text": "small studio · big habits", "size": 17, "repeat": true, "color": "blue", "spin": -1 },
  { "type": "prop", "name": "rocket", "x": 880, "y": 200, "size": 220, "rot": 15, "diecut": { "offset": 16 } },
  { "type": "stub", "x": 720, "y": 400, "w": 340, "h": 140, "fill": "tone-mustard", "text": "admit one", "stubText": "no. 07" }
] }
```

## Parameters

| field | what it changes |
| --- | --- |
| `seal.size`, `edge` | size and edge style (`scallop`, `perforated`, `zigzag`, `plain`) |
| `seal.fill`, `word`, `sub` | colour and centre text |
| `ringtext.r` | must clear the seal: radius greater than half the seal size plus 30 |
| `spin` on seal and ringtext | whole numbers close the loop; opposite signs read as machinery |
| `prop.diecut.offset` | sticker outline width |
| `stub.fill`, `text` | ticket colour and words |

## Pitfalls

1. `ringtext` with `r` close to the seal edge collides with the scallops; keep it at least `size` px from other marks.
2. `spin` must be a whole number or the loop jumps.
3. Use `word` or `prop` in the centre of a seal, not both.

## Check

Render with `levni render recipes/scenes/sticker-seal.json out.webp`. `weight is lopsided` and `no clear focal symbol` are expected: the critic does not count a `seal` and the stub and prop sit right. Expected notes: weight is lopsided | no clear focal symbol.
