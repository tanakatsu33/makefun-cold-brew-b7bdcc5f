import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe, in the order you'd actually make it.
const ENTRY_PARTS = [
  // Brew: 1:8 coffee-to-water concentrate, steeped at room temperature.
  "100g coarse coffee + 800g cold water in a jar; stir once, cover, steep 14h at room temp, filter.",
  // Serve: cut the concentrate with an equal amount of water or milk.
  "Dilute 1:1.",
  // The barista's tip that makes the difference.
  "Secret: never squeeze the grounds—bitterness lives in the last drops.",
];
const ENTRY = ENTRY_PARTS.join(" ");

// Bounty spec: one recipe, a single line, at most 180 characters.
const MAX_CHARS = 180;

// Count code points, not UTF-16 units, so the em dash counts as one character.
const length = Array.from(ENTRY).length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (ENTRY !== ENTRY.trim()) throw new Error("entry has leading/trailing whitespace");
if (/[\r\n\u2028\u2029]/.test(ENTRY)) throw new Error("entry contains a line break");
if (length > MAX_CHARS) throw new Error(`entry too long: ${length} > ${MAX_CHARS}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
