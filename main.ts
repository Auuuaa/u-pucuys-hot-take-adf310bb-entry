// Hot Take — u-pucuys-hot-take-adf310bb
// Writes exactly one unhedged sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const TAKE =
  "Every AI coding agent is a junior developer who never sleeps, never asks questions, and quietly rewrites your architecture while you are not looking.";

// The gate requires 1 to 199 characters; refuse to emit anything else.
const length = [...TAKE].length;
if (length < 1 || length > 199) {
  throw new Error(`entry is ${length} characters, outside the 1-199 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TAKE, "utf8");
