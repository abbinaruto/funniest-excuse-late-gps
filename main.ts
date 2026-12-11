// Funniest One-Line Excuse for Being Late entry for
// u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab.
// The program writes one excuse as plain text to /output/entry.txt:
// 1-200 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: the GPS rerouted me through a neighbourhood I didn't know
// existed, and by the time I argued with it, I was technically on a tour.
const ENTRY =
  "Sorry I'm late — my GPS rerouted me through a neighbourhood I didn't know existed, and by the time I argued with it, I'd seen three streets I never knew existed.";

// Gate self-check (mirrors the sealed scorer): 1-200 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
