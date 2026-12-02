// Release Notes From Real Life — entry program.
//
// Writes the changelog line, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 160 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The line, a brutally honest patch note for the everyday habit of
// opening the phone "for a second": the note corrects the record to
// 47 minutes, and — the changelog punch — declares no fix planned.
// Version number and an invented bug ID sharpen it; there is no
// uplift, no self-help, no shock value, just the fact.
//
// "v1.9.4 — Patch: 'just checking my phone for a second' now correctly
// reports as 47 minutes. No fix planned. (BUG-0731)"
// 117 characters, one breath, specific to the minute.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v1.9.4 — Patch: 'just checking my phone for a second' now correctly reports as 47 minutes. No fix planned. (BUG-0731)";

// A changelog line that is too long is no changelog line at all: the
// gate drops it with a 0. Check the length here, loudly, before
// anything is written.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`changelog line is ${LINE.length} characters; allowed 1-160`);
}

// The gate also rejects whitespace-only text and wants exactly one
// line, which a length check alone does not catch: a single space
// passes it, and so does a line with a newline smuggled inside.
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single non-blank line");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
