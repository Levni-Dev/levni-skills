#!/usr/bin/env node
// Claude Code Stop hook (opt in, see skills/levni-taste/references/hook.md).
// Finds Levni scene files that git reports as changed in the working tree, composes each one with Levni
// and prints the critic's notes. Exit 2 with the notes on stderr makes Claude read them and fix the scene.
// It runs once per stop: when Claude is already continuing because of a Stop hook it exits 0.
//   LEVNI_DIR=/path/to/levni   a Levni checkout; otherwise @levni/levni must be installed
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8') || '{}'); } catch { /* run by hand: no stdin */ }
if (input.stop_hook_active) process.exit(0);

const cwd = input.cwd || process.cwd();
let changed = [];
try {
  const out = execFileSync('git', ['status', '--porcelain', '-uall', '--', '*.json'], { cwd, encoding: 'utf8' });
  changed = out.split('\n').filter(Boolean).map((l) => l.slice(3).replace(/^"|"$/g, '')).filter((f) => !/(^|\/)(package(-lock)?|tsconfig)\.json$/.test(f));
} catch { process.exit(0); } // not a git repo: nothing to check

const scenes = [];
for (const f of changed) {
  const p = resolve(cwd, f);
  if (!existsSync(p)) continue;
  try {
    const j = JSON.parse(readFileSync(p, 'utf8'));
    if (j && Array.isArray(j.elements)) scenes.push([f, j]); // a Levni scene has an `elements` array
  } catch { /* not JSON we can read */ }
}
if (!scenes.length) process.exit(0);

let levni;
try {
  levni = process.env.LEVNI_DIR ? await import(pathToFileURL(join(resolve(process.env.LEVNI_DIR), 'src/index.mjs'))) : await import('@levni/levni');
} catch { process.exit(0); } // Levni not available: do not block

const lines = [];
for (const [f, scene] of scenes) {
  try {
    const { used, canvas } = await levni.compose(scene);
    const notes = levni.critique(used, canvas);
    if (notes.length) lines.push(`${f}:`, ...notes.map((n) => `  - ${n}`));
  } catch (e) { lines.push(`${f}: Levni could not compose this scene: ${e.message}`); }
}
if (!lines.length) process.exit(0);
console.error(`Levni critic notes for scene files changed in this session:\n${lines.join('\n')}\nFix the scene (not the note), re-render, look at the picture. Keep a note only with a one-line reason.`);
process.exit(2);
