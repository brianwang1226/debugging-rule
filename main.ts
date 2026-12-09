// The One-Sentence Debugging Rule — one debugging rule for developers and
// AI coding agents. Trap: a call that returns success while changing
// nothing (silent failure). Move: check the side effect, not the status
// code — the 200 is the lie, not the error.
// 128 chars, 64.0% of the 200-char gate; exactly one sentence.
import * as fs from "node:fs";

const entry =
  "When a call returns success but nothing changed, check the side effect, not the status code — the 200 is the lie, not the error.";

// The bounty only accepts entries between 1 and 200 characters long.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-200 gate`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
