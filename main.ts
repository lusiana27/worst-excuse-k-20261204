// The Worst Excuse for Replying "k" to a Three-Paragraph Message.
// Writes one line (<=280 chars) to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I read your three paragraphs three times and loved every word, but my thumbs have the emotional range of a vending machine — 'k' is all they have in stock.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
