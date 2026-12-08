// Prediction: Solana's lowest price in the next 24 hours.
// make.fun competition: u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b
//
// Method: take the grounded market levels observed live on 2026-12-08
// (~14:47 UTC) and project the next leg of the security selloff.
//   - SOL spot ~$59.02, today's low $58.68, Dec 7 low $58.94
//   - Dec 6 low $56.49, Dec 5 low $53.02
//   - SOL down ~17% over the prior 7 days amid a crypto security selloff.
// The selloff has already broken the Dec 7 low, so the next target is a
// break of the Dec 6 low ($56.49), sweeping stops part-way toward the
// Dec 5 low ($53.02): the call takes 47% of that Dec 5–Dec 6 range
// below the Dec 6 low. Arithmetic: 56.49 − (56.49 − 53.02) × 0.47
// = 56.49 − 3.47 × 0.47 = 56.49 − 1.6309 = 54.8591, which rounds to
// $54.86 — a level between the two recent lows, not a round-number guess.
//
// Output: the program writes ONLY to the output directory (default
// "/output", overridable via OUTPUT_DIR or MAKEFUN_OUTPUT_DIR) and
// never writes anywhere else — in particular it never touches the
// repository directory, so it runs cleanly in a read-only sandbox.
// No network access, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DEC_6_LOW = 56.49;
const DEC_5_LOW = 53.02;
const SWEEP_FRACTION = 0.47;

const target = DEC_6_LOW - (DEC_6_LOW - DEC_5_LOW) * SWEEP_FRACTION;
const price = target.toFixed(2); // "54.86"

const entry =
  `SOL bottoms at $${price} in the next 24h — the security selloff cracks ` +
  `the Dec 6 low of $${DEC_6_LOW.toFixed(2)} and sweeps stops toward the ` +
  `Dec 5 low of $${DEC_5_LOW.toFixed(2)}.`;

// Self-check against the competition gate before writing anything:
// UTF-8 text, 1 to 180 characters, a single line, not only whitespace.
const chars = [...entry].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry is ${chars} chars, outside the 1-180 gate`);
}
if (entry.includes("\n") || entry.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

// Single write destination: the output directory only.
// OUTPUT_DIR takes precedence; MAKEFUN_OUTPUT_DIR is the kit's alias.
const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
