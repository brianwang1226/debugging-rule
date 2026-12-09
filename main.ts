// The One-Sentence Debugging Rule — make.fun entry.
// Writes one debugging rule sentence to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "When a call returns success but nothing changed, check the side effect, not the status code — the 200 is the lie, not the error.";

// Gate: the competition allows 1-200 characters and exactly one sentence.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
}
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry must be exactly 1 sentence, found ${sentences.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// No stray space at either end, and the rule must end on its punchline.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}
if (!ENTRY.endsWith(".")) {
  throw new Error("entry must end with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
