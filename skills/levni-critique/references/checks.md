# Checks

## The critic's notes, and the fix for each

| the note says | what it means | fix in the scene |
| --- | --- | --- |
| `… runs off the canvas` (or `card`) | an element's box is more than 20 px past the edge | move it in, make it smaller, or put it inside the frame on purpose |
| `… is cut Npx by the frame: pull it in or crop it boldly` | a small part is shaved off: it looks like a mistake | move it in by that many px plus a margin, or crop much harder and set `"crop": true` |
| `… is mostly outside the frame, only N% shows` | most of it is gone | bring it in, or set `"crop": true` if the cut is the idea |
| `… is cut by the frame, N% shows` | a clear crop | keep it only if it is deliberate, and say so with `"crop": true` |
| `weight is lopsided (left/right heavy)` | almost everything sits on one side | move the focal drawing toward the middle third, add a counterweight, or keep the empty side for text and say so |
| `no clear focal symbol` | nothing is big enough to lead the eye | make one drawing at least about 220 px (larger on big canvases) |
| `two icons overlap heavily near (x,y)` | two icons cover each other | separate them or make one clearly the background |

## Eight checks the critic does not make

1. **Edges.** Keep type and drawings at least about 5% of the short side away from every edge (about 34 px on a 1200 × 673 cover). The critic only flags things that cross the edge, not things that touch it.
2. **Type contrast.** Light inks (`tone`, `tone-coral`, `tone-mustard`, `tone-green`, `mustard` on `paper`) are for grounds, not words. Put text in `ink`, `blue` or another dark ink on light grounds, `paper` or `white` on dark ones.
3. **Drawings on drawings.** The critic checks icons, not props: two props whose boxes overlap read as one shape. Give each its own space or put one on a `disc` or `panel` behind the other on purpose.
4. **Phone size.** Render at 360 px wide. The headline must still read and the focal drawing must still be recognisable. If not: fewer words, a bigger drawing.
5. **One focal point.** Say in four words what the picture shows. If you need more, remove something.
6. **Words.** No spelling mistakes, the right casing (set `locale: "tr"` for Turkish capitals: İ, not I), no text longer than the layout was made for.
7. **Credits.** Every Folio drawing is CC BY 4.0: the credit line goes where the picture is published. Fonts are OFL. Nothing from outside Levni without its licence.
8. **Subject.** For loss, disaster, illness, courts or grief: one quiet object, no faces, no crowds in distress, no injury, no religious symbols, a calm palette (`palette: "blue"`). See `docs/sensitive.md`.

## Loops

- First and last frames match, so the loop has no jump.
- Every entrance (`pop`, `fade`, `slide`, `wipe`, `typewriter`, `draw`, `print`) has finished well before `t = 1`.
- Nothing moves so fast it blurs at 12 fps; a `spin` or `orbit` should read as motion, not flicker.
- The still the platform shows (often the first frame) is a good picture on its own.

## The report

Three lines at most per file: **Keep** (what works), **Fixed** (what you changed and why), **Choice** (what you left on purpose). If something cannot be fixed in the scene, say what and why.

## A worked example

A cover with a rocket and a tulip pushed into the right edge and a pale headline. The critic said: the rocket is cut 8 px, the weight is right heavy, there is no focal symbol. It did not say that the headline was `tone` on `paper` and hard to read, that it touched the right edge, or that the tulip sat on the rocket. All six were fixed in the scene: the headline moved to the left in `ink` with a wide margin, the rocket grew to 320 px on a disc on the right, and the tulip got its own corner. The critic then found nothing, and the 360 px copy still read.
