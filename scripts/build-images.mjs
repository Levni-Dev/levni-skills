#!/usr/bin/env node
// Render every scene in examples/ with the Levni engine and write small WebP copies for the README.
//   LEVNI_DIR=/path/to/levni node scripts/build-images.mjs     (a Levni checkout)
//   node scripts/build-images.mjs                              (with @levni/levni installed)
// Prints the critic's notes per scene, checks that motion-loop.json ends where it starts,
// and writes a 32 px favicon test. Full-size renders go to a temp folder, not into the repo.
import { readFileSync, readdirSync, mkdtempSync } from 'node:fs';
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

const scenes = readdirSync(ex).filter((f) => f.endsWith('.json')).sort();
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
console.log(`full-size renders: ${tmp}`);
