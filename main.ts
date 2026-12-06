// Roast Your Wi-Fi — one-line entry runner.
//
// Reads the roast from entry.txt sitting next to this file, checks it
// against the competition gate (a single non-blank line, 1-180
// characters), then writes it to the grader's output directory.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 180;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The entry lives beside this script, so the program works no matter
// which directory the grader starts it from.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath}`);
}

const line = raw.trim();

if (line.length === 0) {
  fail("entry is blank — entry.txt must hold one non-blank line (1-180 characters)");
}
if (line.length > MAX_CHARS) {
  fail(
    `entry is ${line.length} characters, over the ${MAX_CHARS}-character limit`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  fail("entry must be exactly one line — no embedded newline or carriage return");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${line.length} characters to ${outPath}`);
