#!/usr/bin/env node
// Gate for the recipe cards. For every skills/levni-taste/recipes/scenes/*.json:
//   1. the scene composes with Levni without throwing;
//   2. every critic note starts with one of the `expect:` prefixes in the card's frontmatter (`|` separated, empty = none);
//   3. the first ```json block under "## Scene" in the card equals the scene file;
//   4. the card has its frontmatter keys and its images, and SKILL.md routes to the card.
//   LEVNI_DIR=/path/to/levni node scripts/check-recipes.mjs     (a Levni checkout)
//   node scripts/check-recipes.mjs                              (with @levni/levni installed)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dir = join(root, 'skills/levni-taste/recipes');
const LEVNI = process.env.LEVNI_DIR ? resolve(process.env.LEVNI_DIR) : null;
const levni = LEVNI ? await import(pathToFileURL(join(LEVNI, 'src/index.mjs'))) : await import('@levni/levni');
const skill = readFileSync(join(root, 'skills/levni-taste/SKILL.md'), 'utf8');

const canon = (v) => JSON.stringify(v, (_, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x));
const front = (text) => {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  return Object.fromEntries(m[1].split('\n').map((l) => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
};

const cards = readdirSync(dir).filter((f) => /^\d\d-.+\.md$/.test(f)).sort();
const scenes = readdirSync(join(dir, 'scenes')).filter((f) => f.endsWith('.json')).sort();
let failed = 0;
const fail = (slug, msg) => { failed++; console.log(`FAIL ${slug}: ${msg}`); };

for (const f of scenes) {
  const slug = f.replace(/\.json$/, '');
  const card = cards.find((c) => c.slice(3, -3) === slug);
  if (!card) { fail(slug, 'no card recipes/NN-<slug>.md'); continue; }
  const text = readFileSync(join(dir, card), 'utf8');
  const fm = front(text);
  const missing = ['name', 'use', 'format', 'family', 'moves', 'expect'].filter((k) => !fm || !(k in fm));
  if (missing.length) { fail(slug, `frontmatter lacks ${missing.join(', ')}`); continue; }
  if (fm.name !== slug) fail(slug, `frontmatter name is "${fm.name}"`);
  const scene = JSON.parse(readFileSync(join(dir, 'scenes', f), 'utf8'));

  const block = text.split('## Scene')[1]?.match(/```json\n([\s\S]*?)\n```/);
  if (!block) fail(slug, 'no json block under "## Scene"');
  else if (canon(JSON.parse(block[1])) !== canon(scene)) fail(slug, 'card JSON differs from scenes/' + f);

  const images = [`img/${slug}.webp`, ...(fm.moves === 'yes' ? [`img/${slug}-loop.webp`] : [])];
  for (const i of images) if (!existsSync(join(dir, i))) fail(slug, `missing ${i}`);
  if (!skill.includes(card)) fail(slug, `SKILL.md does not route to recipes/${card}`);

  let notes;
  try {
    const { used, canvas } = await levni.compose(scene);
    notes = levni.critique(used, canvas);
  } catch (e) { fail(slug, `compose threw: ${e.message}`); continue; }
  const expected = fm.expect.split('|').map((s) => s.trim()).filter(Boolean);
  const stray = notes.filter((n) => !expected.some((e) => n.startsWith(e)));
  if (stray.length) fail(slug, `unexpected critic notes: ${stray.join(' | ')}`);
  console.log(`ok   ${card}: ${notes.length ? notes.map((n) => n.split(/[:(]/)[0].trim()).join(', ') : 'critic: no layout problems found'}`);
}
for (const c of cards) if (!scenes.includes(c.slice(3, -3) + '.json')) fail(c, 'card has no scene file');
console.log(failed ? `${failed} problem(s)` : `${scenes.length} recipes passed`);
process.exit(failed ? 1 : 0);
