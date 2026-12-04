// The Worst Excuse for Replying "k" to a Three-Paragraph Message.
// Writes one line (<=280 chars) to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your three paragraphs deserved a speech, but my thumbs got stage fright — 'k' was their one-letter standing ovation.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
