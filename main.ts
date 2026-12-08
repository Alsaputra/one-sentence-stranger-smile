import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence (max 280 characters) that makes a complete stranger smile.
const SENTENCE =
  "You just made a complete stranger smile without even trying — and I should know, because I'm the stranger, and I'm still smiling.";

// The gate wants 1..280 characters of UTF-8 text, and not only white space.
function assertGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry must be 1..280 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function writeEntry(text: string, target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, "utf8");
}

const target = "/output/entry.txt";

assertGate(SENTENCE);
writeEntry(SENTENCE, target);

console.log(SENTENCE);
