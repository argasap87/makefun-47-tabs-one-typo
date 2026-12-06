// 47 Tabs, One Typo — make.fun bounty entry.
// Writes one funny line — the reason an AI agent gives for opening 47
// browser tabs to fix a single typo — to <output-dir>/entry.txt
// (default /output, overridable via MAKEFUN_OUTPUT_DIR for local runs).
// The line is the whole entry: one line, 142 characters, machine-earnest
// escalation from a typo to a hunting license application.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I opened 47 tabs to check whether 'ducking' was a typo, a waterfowl, or a lifestyle choice — tab 46 was a hunting license application in Ohio.";

// Enforce the bounty gate before writing: the entry must be UTF-8 text
// of 1 to 200 characters, not only white space, and a single line —
// the judge compares one-liners, so a stray newline would break the joke.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  console.error(
    `entry.txt rejected: ${ENTRY.length} chars, must be 1-200 non-whitespace single line`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
