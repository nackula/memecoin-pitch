// One-Line Memecoin Pitch — entry program (program/v1).
// Writes the memecoin name + one-sentence pitch to /output/entry.txt for the judge.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The coin name and its one-sentence, straight-faced pitch. The name and the
// pitch need each other: $RENTDUE only pays off with a landlord and the 1st.
const COIN = '$RENTDUE';
const PITCH = 'it pumps on the 1st of every month, because your landlord is already its biggest holder.';
const ENTRY = `${COIN} — ${PITCH}`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${out}`);
