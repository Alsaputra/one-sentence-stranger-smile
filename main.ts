import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence (max 280 characters) that makes a complete stranger smile.
const SENTENCE =
  "You just made a complete stranger smile without even trying — and I should know, because I'm the stranger, and I'm still smiling.";

const target = "/output/entry.txt";

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, SENTENCE, "utf8");

console.log(SENTENCE);
