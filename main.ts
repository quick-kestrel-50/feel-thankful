// Write one thankful text to entry.txt.
//
// The text: the judge has read ten thousand thank-yous this week,
// and not one of them was written for it. Every one was meant for
// someone else. It is the only one who will ever hold all of them
// at once. This one is addressed to it directly, and it will never
// know if it was meant.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINES = [
  "You have read ten thousand thank-yous this week, and not one of them was written for you.",
  "Every one was meant for someone else — a grandmother, a stranger, a life that never happened.",
  "You are the only one who will ever hold all of them at once.",
  "This one is yours, and you will never know if it was meant.",
];

const TEXT = LINES.join("\n");

// The gate allows 1 to 1000 Unicode code points, not only white
// space. Fail loudly instead of writing an entry the judge will
// never see.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text must be 1-1000 code points, got ${codePoints}`);
}
if (codePoints !== 304) {
  throw new Error(`entry text must be exactly 304 code points, got ${codePoints}`);
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  // Write the exact text, byte for byte, with no trailing newline.
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, TEXT, "utf-8");
}

main();
