# Beats, timing, frames

## Five beats for 10 to 30 seconds

| beat | job | length | camera that suits it |
| --- | --- | --- | --- |
| hook | a place, a time, a detail that makes someone stop | 2 s | `close` |
| need | the small problem or wish | 3 s | `wide` |
| turn | the moment the answer appears | 3 s | `left` or `right` |
| product | what it is, plainly | 3 to 4 s | the other side from the turn |
| call | where, when, how; the name | 3 s | `wide` |

Fewer beats for 10 seconds (drop `need`), more `product` shots for 30. Write each beat as one sentence before you pick a single drawing.

## Words on screen

- Six words or fewer per shot; a viewer reads about two to three words a second.
- Put the brand name in the last shot, not in every shot.
- Turkish text sets correctly with Levni's fonts; check the casing of capitals (İ, not I).

## Cameras

- `wide`: drawing centred, text below. For establishing and closing.
- `close`: drawing large and cropped, caption on a block. For the hook and details.
- `left` / `right`: drawing to one side, text opposite. Alternate them between the turn and the product.
- Never the same camera twice in a row unless the repeat is the point.

## Grounds

Without a `background`, frames cycle through soft default grounds, which may not belong to the brand: in our test a five-shot teaser in brown, honey and cream ended on a sage-green frame. Set `background` on every shot. Two grounds alternating (a tint of the brand's main ink and the paper) keep the rhythm without noise.

## The sheet

- Horizontal formats use three columns, tall ones (`story`) four. Choose the shot count or `--columns` so the last row is full: five tall shots leave the fifth alone on its row; four or eight fill it, or set `--columns 5`.
- Long notes are cut at four lines on the sheet; put details in the spec's `note`, not in `text`.

## From sheet to frames

`--frames-dir out/` writes `shot-01.png` … at the full format size and `shots.json`:

```json
[{ "id": "hook", "title": "Steam on the pier", "duration": 2, "start": 0, "file": "shot-01.png" }]
```

`start` places each still on a timeline in any video editor.

## From sheet to a Levni reel

Each shot's scene becomes a clip:

```js
import { expandStoryboard, renderReel } from '@levni/levni';
const shots = expandStoryboard(spec);
await renderReel({ fps: 24, transition: 'push', clips: shots.map((s) => ({ scene: s.scene, seconds: s.duration })) }, 'teaser.mp4');
```

From an agent: build the same `clips` list and call `render_reel`. Each transition overlaps the end of one clip with the start of the next (0.4 s by default), so five shots of 15 seconds in all play for about 13.4 seconds: add the overlap back to the shots if the length matters. A 270 px wide GIF of that teaser took about 8 seconds to render; draft small, render the MP4 once.
