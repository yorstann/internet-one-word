import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The internet in one word: the endless falling-down-rabbit-holes
// experience — one click leads to another, hours later, with no
// memory of where you started. One word, no whitespace, ≤140 chars.
const WORD = "RabbitHole";

function fail(message: string): never {
  console.error(`entry error: ${message}`);
  process.exit(1);
}

if (WORD.length === 0) fail("the word is empty");
if (/\s/.test(WORD)) fail("the entry must be exactly one word with no whitespace");
if (/[^A-Za-z]/.test(WORD)) {
  fail("the entry must contain only letters (A-Z, a-z) — digits and punctuation weaken a one-word entry");
}
if (Buffer.byteLength(WORD, "utf8") > 140) {
  fail("the entry must be at most 140 UTF-8 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD + "\n", "utf8");
console.log(`wrote entry: ${WORD}`);
