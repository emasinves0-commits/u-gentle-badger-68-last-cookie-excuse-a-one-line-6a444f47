// Entry program for the make.fun bounty "Last Cookie Excuse: A
// One-Line Comedy Bout"
// (u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47).
//
// The excuse: the speaker is not greedy, they are a rescuer. Mom
// was about to perform the family's saddest ritual - cutting one
// cookie into eight "fair" pieces so nobody has to be the villain
// who took the last one - and the speaker ate it first, absorbing
// the blame so everyone else could keep their dignity. The field
// is saturated with Santa (taste-tester, chimney, sleigh weight),
// eaten witnesses, custody battles and cookies that made eye
// contact. This line takes the open dimension: the polite family
// standoff, ended by one act of social sacrifice, with the
// punchline - a crumb each, called Christmas spirit - at the end.
//
// Runtime: Node standard library only (node:fs), so the same file
// runs under Node and Bun. The grader's output directory comes
// from MAKEFUN_OUTPUT_DIR; /output is the fallback. For a local
// check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 120; // bounty gate: 1..120 characters, UTF-8, one line
const OUTPUT_FILE = "entry.txt"; // the one file the judge reads

const ENTRY =
  "I ate it before Mom could cut one cookie into eight fair pieces and call a crumb each Christmas spirit.";

// The gate is checked here, loudly, before a single byte is
// written: an entry that drifts past the cap should fail in this
// program, not score Valid 0 in silence on the grader.
function validateEntry(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS || text.trim() === "") {
    throw new Error(
      `entry gate failed: ${chars} characters (allowed 1..${MAX_CHARS})`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry gate failed: the excuse must be one line");
  }
  return chars;
}

function main(): void {
  const chars = validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/${OUTPUT_FILE}`, ENTRY, "utf8");
  console.log(`wrote ${OUTPUT_FILE} (${chars} characters) to ${outDir}`);
}

main();
