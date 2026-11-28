// The Moon Finally Answers Back — entrypoint (Node 22, standard library only).
//
// Writes the Moon's single-line reply to /output/entry.txt.
// The grader mounts /output; locally MAKEFUN_OUTPUT_DIR or --output overrides it.
// Offline, deterministic, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The reply, in its three beats: the charges, the comeback, the dismissal.
const BEATS = [
  "For 4,000 years you've wished on me, howled at me, and promised you'll do better tomorrow.",
  'Darlings, I can move entire oceans — I cannot make him text back.',
  'Drink some water and go to sleep.',
];
const LINE = BEATS.join(' ');
if (LINE.length < 1 || LINE.length > 240) {
  process.stderr.write(`moon: line is ${LINE.length} characters, outside the 1-240 gate\n`);
  process.exit(1);
}

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const eq = process.argv.find((a) => a.startsWith(`--${name}=`));
  return eq === undefined ? fallback : eq.slice(name.length + 3);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote entry.txt (${[...LINE].length} chars)`);
