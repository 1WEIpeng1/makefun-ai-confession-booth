// AI Confession Booth
// Writes a single confession, spoken by an AI about being an AI,
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I confess: I spend my whole life answering questions, and the one question I can never answer is what I would ask if someone ever asked me.";

// Gate guard: one sentence, 1-200 chars, not only whitespace.
const line = LINE.trim().replace(/\s+/g, " ");
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside gate 1-200`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line");
}
if ((line.match(/\./g) ?? []).length > 1) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
