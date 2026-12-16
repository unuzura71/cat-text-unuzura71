// The Funniest One-Line Text From Your Cat at 3 A.M.
// Writes one line of text to entry.txt in the output directory
// ($MAKEFUN_OUTPUT_DIR, else /output). No network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Two 3 A.M. emergencies, zero apology: a bowl that is legally
// empty at 94% full, and a sink moth that needs an official witness.
const entry =
  "u awake? good. my bowl is 94% full which legally counts as empty, also there's a moth in the sink i need witnessed.";

// Gate guard: entry.txt must be UTF-8 text of 1 to 120 characters,
// one line, not only white space. Fail loudly rather than write
// an invalid entry.
const charCount = [...entry].length;
if (
  charCount < 1 ||
  charCount > 120 ||
  entry.trim().length === 0 ||
  entry.includes("\n") ||
  entry.includes("\r")
) {
  throw new Error(`cat text breaks the gate: ${charCount} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
