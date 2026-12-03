// Late Again: Funniest One-Line Excuse — make.fun entry.
// Writes a single original one-line excuse to /output/entry.txt and
// validates the competition gate (UTF-8, 1-159 chars, not only whitespace,
// exactly one line) before writing anything.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry I'm late again — I was on time yesterday and assumed punctuality rolls over like unused data.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 159;

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(ENTRY);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to ${OUTPUT_PATH}`);
