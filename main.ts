// Your Mom's Most Repeated Line — entry program.
//
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt: the sentence this
// entrant's mom has said at the dinner table ten thousand times, word for
// word the way she says it. The line is invented here, in the entrant's
// own words, and the program writes it verbatim with no trailing newline.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this file, never the working directory.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Eat, the rice is getting cold — cold rice gives you a stomach ache, and I am not carrying you to the clinic again.";

if (line.length === 0 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // File permissions are best-effort on some filesystems; the content
  // is what the gate checks.
}
