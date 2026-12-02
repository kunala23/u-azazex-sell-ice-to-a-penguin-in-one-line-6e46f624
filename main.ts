// Sell Ice to a Penguin in One Line — entrypoint (Node 22, standard library only).
// Writes one sales pitch, at most 199 characters, to /output/entry.txt.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// The pitch (123 characters): a luxury-goods angle instead of the obvious
// cold/snow/fish jokes. The penguin already stands on free ice, so the sale
// is exclusivity — small-batch, hand-chipped, and scarce enough to have a
// waiting list. Setup first, sharp turn last, joke never explained.
const PITCH =
  'For the penguin who has everything: small-batch, hand-chipped glacier ice — the only ice in Antarctica with a waiting list.';

const MAX_CHARS = 199;

function gate(text: string): void {
  const chars = [...text];
  if (chars.length === 0 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry is ${chars.length} characters, outside the 1-${MAX_CHARS} gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error('entry must not be blank');
  }
  for (const ch of ['\n', '\r']) {
    if (text.includes(ch)) {
      throw new Error('entry must be a single line');
    }
  }
}

gate(PITCH);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, 'utf8');
console.log(`wrote ${[...PITCH].length}-character entry to ${outDir}/entry.txt`);
