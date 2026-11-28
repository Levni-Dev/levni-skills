# Levni stills and layers in other tools

Levni is the drawing step. Timing, easing, sound and editing belong to the tool you composite in. Three ways to hand over:

1. **A frame sequence**: `frames/0000.png ...`, one per `t` (see SKILL.md step 3). Best when the motion is Levni's own (`spin`, `drift`, sway, `boil`).
2. **Transparent layers**: separate scenes for background, focus and foreground, each rendered once, moved by the other tool. Best for camera moves, parallax and text animation.
3. **SVG**: `levni render scene.json out.svg` keeps vectors, for CSS transforms on the web.

## Transparent layers

Tested with Levni 0.4.0: a scene with `"finish": "soft"`, `"background": "none"` and `"grain": 0` renders a PNG whose empty area is transparent. With the default crayon finish the paper filter fills the whole canvas, so the PNG is opaque. This is not documented in `docs/scene.md`; re-test after an upgrade.

```json
{ "finish": "soft", "background": "none", "grain": 0, "elements": [
  { "type": "prop", "name": "tulip", "x": 600, "y": 336, "size": 420 }
] }
```

Keep every layer on the same canvas size and `seed`, so the pieces line up when stacked.

## Remotion

Sketch (Remotion APIs named from its documentation; not run in this repository). Put the frames in `public/frames/`.

```tsx
import { Img, staticFile, useCurrentFrame } from 'remotion';

const N = 24; // frames in the Levni loop
export const LevniLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const i = frame % N; // repeat the loop for as long as the composition runs
  return <Img src={staticFile(`frames/${String(i).padStart(4, '0')}.png`)} />;
};
```

Match the composition's `fps` to the rate you designed the loop for, or step `i` more slowly (`Math.floor(frame / 2) % N`) to hold each Levni frame for two video frames. For layers, place several `<Img>` elements and move them with Remotion's own interpolation.

## Motion Canvas

Sketch (not run in this repository): add the Levni PNG or SVG as an `Img` node and animate its position, scale or opacity with Motion Canvas tweens. For a Levni frame sequence, change the node's `src` to the next frame file on each step. Levni's own motion and Motion Canvas tweens can run together: let Levni draw the loop, let Motion Canvas move the layer.

## Plain HTML and CSS

A sprite sheet of N frames side by side plays with `steps()`:

```css
.levni-loop {
  width: 600px; aspect-ratio: 1200 / 673;
  background: url(loop-sheet.webp) 0 0 / calc(100% * 24) 100% no-repeat;
  animation: levni-play 2s steps(24, jump-none) infinite;
}
@keyframes levni-play { to { background-position: 100% 0; } }
@media (prefers-reduced-motion: reduce) { .levni-loop { animation: none; } }
```

With 24 frames, `steps(24, jump-none)` shows 24 equal states from `0%` to `100%`, which land on frames 0 to 23 (not tested in a browser for this repository). Build the sheet by placing the frames in one row (for example with `sharp`'s `composite`, which Levni already depends on).

For a layer that only moves (no Levni motion inside), render it once as SVG or PNG and animate it with a CSS `transform`. Always give the first frame as a still for reduced motion.
