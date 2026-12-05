// Entry for make.fun's "Rapid BTC Call Sprint"
// (u-anii-rapid-btc-call-sprint-5befcdb8), Node 22, standard library only.
//
// The task: one tight line calling where the Bitcoin price goes next,
// after the drop below $46,000 — direction, level or timeframe, and
// the read behind it. A judge model ranks the calls on accuracy and
// insight.
//
// The call below is built on the live Dec 5 picture, verified before
// writing: BTC is $44.7 after a flash crash to $41.5K that flushed
// $3.8B of longs, with buyers stepping in at $42K and $44K holding.
// The thesis is a relief bounce toward $47.5K, with a close below
// $42K as the invalidation that kills it.
//
// The program writes the call to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 160 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The call itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of it.
const LINE =
  "BTC $47,500 next. The $41.5K flash low flushed $3.8B of longs; buyers stepped in at $42K and $44K held. Wrong if BTC closes below $42K.";

const MAX_CHARS = 160;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the entry is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the entry contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
