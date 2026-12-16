// NEVER A BEFORE PHOTO — one-line note for a bathroom mirror.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final after mock-judge: bathroom actions first, then the warm twist.
const note = "Brush, floss, unclench: your face was never a before photo.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note, "utf8");
console.log(`wrote ${note.length} chars to entry.txt`);
