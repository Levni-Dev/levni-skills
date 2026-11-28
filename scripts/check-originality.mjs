// Clean-room check: no run of eight or more words in common between our file and another skill's file.
//   node scripts/check-originality.mjs skills/levni-brand/SKILL.md path/to/their/SKILL.md [--n 8]
// The frontmatter is skipped. Words are lowercased, punctuation and markdown dropped; code spans (`…`) and fenced blocks are left out, since
// Levni field and tool names may legitimately match. Exit 1 when a shared run is found.
import { readFileSync } from 'node:fs';

const [ours, theirs] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const n = Number(process.argv[process.argv.indexOf('--n') + 1]) || 8;
if (!ours || !theirs) { console.error('usage: node scripts/check-originality.mjs <ours> <theirs> [--n 8]'); process.exit(2); }
const words = (f) => readFileSync(f, 'utf8').replace(/^---[\s\S]*?\n---/, ' ').replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, ' ').toLowerCase().replace(/[^\p{L}\p{N}\s']/gu, ' ').split(/\s+/).filter(Boolean);
const a = words(ours), b = words(theirs);
const grams = new Set();
for (let i = 0; i + n <= b.length; i++) grams.add(b.slice(i, i + n).join(' '));
const hits = [];
for (let i = 0; i + n <= a.length; i++) { const g = a.slice(i, i + n).join(' '); if (grams.has(g)) { hits.push(g); i += n - 1; } }
if (hits.length) { console.log(`${hits.length} shared run(s) of ${n}+ words:\n${hits.map((h) => `- ${h}`).join('\n')}`); process.exit(1); }
console.log(`clean: no run of ${n} words in common (${a.length} words checked against ${b.length})`);
