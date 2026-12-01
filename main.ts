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

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
}

main();
