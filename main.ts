// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// Writes one sticky-note line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Picked from 10 candidates: bathroom-specific details (toothbrush, wet towel),
// affectionate exasperation, and a warm twist at the end instead of a complaint.
const entry =
  "Morning, love. The blue toothbrush is yours, the wet towel on the floor is also yours — coffee's ready anyway.";

// Validate: single line, 1-140 code points, not only whitespace.
const chars = [...entry];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
}
if (/[\r\n]/.test(entry)) throw new Error("entry must be a single line");
if (entry.trim().length === 0) throw new Error("entry must not be only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
} catch {
  // Fall back to ./entry.txt if the output directory is not writable.
  writeFileSync("entry.txt", entry + "\n", "utf8");
}
console.log(entry);
