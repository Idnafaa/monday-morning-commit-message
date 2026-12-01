// The Monday Morning Commit Message — make.fun entry.
// Writes the entry line to /output/entry.txt. Node 22+, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The line, chosen from CANDIDATES.md against the published judge brief:
// a commit message that names the cause, stays plausible, and saves its
// laugh for the last three words.
const LINE =
  'fix: Friday\'s "temporary workaround" turned out to be load-bearing — it had tenure, benefits, and root access';

// The gate accepts UTF-8 text of 1 to 200 characters on a single line.
// Check the line against it here so a bad edit fails loudly at run time
// instead of silently producing an invalid entry.
function checkGate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry is ${line.length} characters, outside 1-200`);
  }
  if (line.includes("\n") || line.trim() !== line || line.trim().length === 0) {
    throw new Error("entry must be one non-blank line with no stray whitespace");
  }
}

function main(): void {
  checkGate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
}

main();
