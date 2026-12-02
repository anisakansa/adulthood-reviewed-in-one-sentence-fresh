import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Adulthood, Reviewed in One Sentence — R1 (v2, revised)
// One-sentence shop-review of adulthood. Deterministic: constant string,
// no wall-clock, no randomness, no network.
// Revision: dropped "and" before "got bills" — 20 words / 127 bytes instead
// of 21 / 130, same joke, sharper list rhythm (criterion 5: fewest words).
const ENTRY =
  "Zero stars: I ordered freedom, got bills, a laundry pile that reproduces, and a Sunday-night dread subscription I can't cancel.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
