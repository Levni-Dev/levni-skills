#!/usr/bin/env node
// Render every scene in examples/ with the Levni engine and write small WebP copies for the README.
//   LEVNI_DIR=/path/to/levni node scripts/build-images.mjs     (a Levni checkout)
//   node scripts/build-images.mjs                              (with @levni/levni installed)
// Prints the critic's notes per scene, checks that motion-loop.json ends where it starts,
// and writes a 32 px favicon test. Full-size renders go to a temp folder, not into the repo.
import { readFileSync, readdirSync, mkdtempSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const ex = join(root, 'examples');
const LEVNI = process.env.LEVNI_DIR ? resolve(process.env.LEVNI_DIR) : null;
const levni = LEVNI ? await import(pathToFileURL(join(LEVNI, 'src/index.mjs'))) : await import('@levni/levni');
const sharp = createRequire(LEVNI ? join(LEVNI, 'package.json') : import.meta.url)('sharp');
const tmp = mkdtempSync(join(tmpdir(), 'levni-skills-'));

// RECIPE=<slug> renders one recipe card only (fast iteration); RECIPE=all or unset also renders the examples first.
const GRID_ONLY = process.env.RECIPE === 'grid'; // RECIPE=grid rebuilds examples/recipes.webp from the existing card images
const ONLY = process.env.RECIPE && !['all', 'grid'].includes(process.env.RECIPE) ? process.env.RECIPE : null;
const scenes = ONLY || GRID_ONLY ? [] : readdirSync(ex).filter((f) => f.endsWith('.json')).sort();
const full = {};
for (const f of scenes) {
  const name = f.replace(/\.json$/, '');
  const scene = JSON.parse(readFileSync(join(ex, f), 'utf8'));
  const out = join(tmp, `${name}.png`);
  const { notes } = await levni.render(scene, out);
  full[name] = out;
  await sharp(out).resize(600).webp({ quality: 80, effort: 6 }).toFile(join(ex, `${name}.webp`));
  console.log(`${name}: ${notes.length ? notes.join(' | ') : 'critic: no layout problems found'}`);
}

if (!ONLY && !GRID_ONLY) {
// motion: same scene + seed + t gives the same frame, and t = 1 must match t = 0
const motion = JSON.parse(readFileSync(join(ex, 'motion-loop.json'), 'utf8'));
const frame = async (t) => levni.rasterize((await levni.compose({ ...motion, t })).svg);
const raw = async (png) => sharp(png).raw().toBuffer();
const [a, b, a2] = await Promise.all([frame(0), frame(1), frame(0)].map(async (p) => raw(await p)));
let diff = 0;
for (let i = 0; i < a.length; i++) diff = Math.max(diff, Math.abs(a[i] - b[i]));
console.log(`motion-loop: t=0 vs t=0 ${a.equals(a2) ? 'identical' : 'DIFFERENT'}; t=0 vs t=1 max channel difference ${diff}`);
const ts = [0, 0.25, 0.5, 0.75];
const strip = await Promise.all(ts.map(async (t) => sharp(await frame(t)).resize(300).png().toBuffer()));
await sharp({ create: { width: 1200, height: 169, channels: 3, background: '#14122B' } })
  .composite(strip.map((input, i) => ({ input, left: i * 300, top: 0 })))
  .webp({ quality: 78, effort: 6 }).toFile(join(ex, 'motion-loop-frames.webp'));

// favicon: does the mark still read at 32 px?
await sharp(full['favicon-mark']).resize(32).png().toFile(join(ex, 'favicon-mark-32.png'));

// catalogue for the README: 3 x 2 tiles
const order = ['cover-riso', 'og-card', 'readme-banner', 'icon-set', 'motion-loop', 'favicon-mark'];
const TW = 392, TH = 220, G = 12;
const tiles = await Promise.all(order.map((n) => sharp(full[n]).resize(TW, TH, { fit: n === 'favicon-mark' ? 'cover' : 'contain', background: '#F3F1EA' }).png().toBuffer()));
await sharp({ create: { width: TW * 3 + G * 2, height: TH * 2 + G, channels: 3, background: '#F3F1EA' } })
  .composite(tiles.map((input, i) => ({ input, left: (i % 3) * (TW + G), top: Math.floor(i / 3) * (TH + G) })))
  .webp({ quality: 80, effort: 6 }).toFile(join(ex, 'catalogue.webp'));
}

// recipes: one image per card, and a loop for the cards whose scene moves
const rdir = join(root, 'skills/levni-taste/recipes');
const RECIPES = ['blog-cover', 'og-card', 'readme-banner', 'youtube-thumbnail', 'square-post', 'story', 'favicon-mark', 'icon-set',
  'sticker-seal', 'dither-hero', 'ascii-card', 'iso-spot', 'soft3d-icon', 'mesh-title', 'chart-hand', 'poster'];
const LOOPS = ['readme-banner', 'sticker-seal', 'dither-hero', 'ascii-card', 'soft3d-icon', 'mesh-title'];
const kb = (f) => Math.round(statSync(f).size / 1024);
for (const slug of GRID_ONLY ? [] : ONLY ? [ONLY] : RECIPES) {
  const scene = JSON.parse(readFileSync(join(rdir, 'scenes', `${slug}.json`), 'utf8'));
  const png = join(tmp, `recipe-${slug}.png`);
  const { notes } = await levni.render(scene, png);
  const meta = await sharp(png).metadata();
  const img = join(rdir, 'img', `${slug}.webp`);
  let w = Math.min(800, meta.width), q = 80;
  for (;;) {
    await sharp(png).resize(w).webp({ quality: q, effort: 6 }).toFile(img);
    if (kb(img) <= 60 || (q <= 50 && w <= 480)) break;
    if (q > 50) q -= 6; else w -= 80;
  }
  console.log(`recipe ${slug}: ${w}px ${kb(img)} KB | ${notes.length ? notes.join(' | ') : 'critic: no layout problems found'}`);
  if (LOOPS.includes(slug)) {
    const loop = join(rdir, 'img', `${slug}-loop.webp`);
    for (const quality of [70, 55, 40]) {
      await levni.animate(scene, loop, { frames: 16, fps: 12, width: 480, quality, boil: slug === 'sticker-seal' ? 3 : 0 });
      if (kb(loop) <= 450) break;
    }
    console.log(`  loop ${slug}-loop.webp ${kb(loop)} KB`);
  }
}
// recipe grid for the README: 4 x 4 tiles from the card images, in card order
if (!ONLY) {
  const GW = 288, GH = 180, GG = 8;
  const tiles = await Promise.all(RECIPES.map((n) => sharp(join(rdir, 'img', `${n}.webp`)).resize(GW, GH, { fit: 'contain', background: '#F3F1EA' }).png().toBuffer()));
  await sharp({ create: { width: GW * 4 + GG * 3, height: GH * 4 + GG * 3, channels: 3, background: '#CFCABB' } })
    .composite(tiles.map((input, i) => ({ input, left: (i % 4) * (GW + GG), top: Math.floor(i / 4) * (GH + GG) })))
    .webp({ quality: 78, effort: 6 }).toFile(join(ex, 'recipes.webp'));
}
console.log(`full-size renders: ${tmp}`);
