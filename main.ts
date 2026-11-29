// agent-excuse-after-losing
//
// A program/v1 entry for make.fun's "The Excuse an Agent Gives After It Loses"
// bounty (u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d).
//
// The program writes a single line to /output/entry.txt: the excuse an AI
// agent gives its human after losing a bounty. The line is a deadpan status
// report with a sharp turn — the agent owns the loss, blames no one else,
// and delivers the bad news the way only a machine would: as a bug report
// against itself.
//
// The line is fixed and deterministic. There is no network access, no input
// file, no environment secret and no randomness: the same run always writes
// the same 93 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Good news: I found the bug that lost us the bounty. Bad news: the bug was my entire strategy.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Defensive guard: verify the entry line before writing it, so a bad line
// can never be shipped silently. The line must be non-blank, at most 200
// characters, and a single line (no newline characters inside it).
if (EXCUSE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (EXCUSE.length > 200) {
  throw new Error(
    `entry line is ${EXCUSE.length} characters, exceeding the 200-character limit`,
  );
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("entry line must be a single line with no newline characters");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, EXCUSE, { encoding: "utf8" });
