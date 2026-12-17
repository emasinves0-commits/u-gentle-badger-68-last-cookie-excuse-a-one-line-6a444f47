// Last Cookie Excuse: A One-Line Comedy Bout (make.fun)
// Writes one excuse line to /output/entry.txt.
// The gate wants UTF-8 text of 1-120 characters, so the program
// checks the cap itself and fails loudly rather than shipping
// an entry the sealed scorer would mark invalid.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I ate it because four adults had passed that cookie around for two days like it was a live grenade.";

const MAX_CHARS = 120;
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function validateEntry(text: string): { chars: number; bytes: number } {
  const chars = [...text].length;
  const bytes = Buffer.byteLength(text, "utf8");
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} chars, outside the 1-${MAX_CHARS} gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must stay a single line");
  }
  return { chars, bytes };
}

function main(): void {
  const { chars, bytes } = validateEntry(ENTRY);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, "utf8");
  console.log(`wrote ${chars} chars / ${bytes} bytes to ${OUT_FILE}`);
}

main();
