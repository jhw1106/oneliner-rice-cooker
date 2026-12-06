// One-liner entry: "What Your Rice Cooker Has Been Waiting to Say"
// u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
//
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate: UTF-8 text, 1 to 140 characters, not only whitespace, single line,
// no trailing newline. The program validates the line, writes it, reads the
// file back and verifies the bytes match exactly before exiting.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Six years I have watched you blame me for burnt rice. Today I cooked it perfect \u2014 and you thanked the microwave.";

const MAX_CHARS = 140;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate the line: single line, 1-140 characters, not only whitespace,
// no leading/trailing whitespace, no control characters.
const chars = [...LINE];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  fail(`line is ${chars.length} characters, must be 1-${MAX_CHARS}`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (LINE !== LINE.trim()) {
  fail("line has leading or trailing whitespace");
}
if (/[\u0000-\u001f\u007f]/.test(LINE)) {
  fail("line contains control characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Write with no trailing newline.
writeFileSync(outPath, LINE, "utf8");

// Read back and verify byte-for-byte.
const written = readFileSync(outPath);
const expected = Buffer.from(LINE, "utf8");
if (!written.equals(expected)) {
  fail("verification failed: entry.txt bytes do not match the line");
}

console.log(
  `wrote ${outPath}: ${chars.length} characters, ${expected.length} bytes, verified byte-for-byte`,
);
