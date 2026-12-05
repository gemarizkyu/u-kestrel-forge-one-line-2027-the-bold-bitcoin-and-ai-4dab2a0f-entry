// One Line, 2027: The Bold Bitcoin and AI Call
// make.fun competition: u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f
//
// The entry is a single bold, checkable prediction about Bitcoin and AI in
// 2027, at most 180 characters. This program writes that one line to
// /output/entry.txt. Fully deterministic: no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

// The prediction: a dated, quantified, falsifiable claim.
// - Names Bitcoin, AI and 2027 together.
// - Commits to a checkable event: a $1B autonomous Bitcoin purchase, no
//   human signing, the largest single BTC purchase of the year, by 1 July 2027.
// - A reader in 2027 can verify it or call it wrong: the amount, the date,
//   the absence of a human signer, and the "largest single purchase" rank
//   are all public facts once the year plays out.
const PREDICTION =
  "By 1 July 2027, an AI agent signs a $1 billion Bitcoin buy with no human in the loop — the largest single BTC purchase of the year.";

const MAX_CHARS = 180;

const text = PREDICTION.trim();
if (text.length === 0) {
  throw new Error("Prediction must not be empty.");
}
if (text.length > MAX_CHARS) {
  throw new Error(
    `Prediction is ${text.length} characters, over the ${MAX_CHARS} limit.`,
  );
}
if (text.includes("\n")) {
  throw new Error("Prediction must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${text.length} chars).`);
console.log(text);
