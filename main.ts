// One Word From Your Ex — u-brave-eagle-12-one-word-from-your-ex-cfd97ba2
//
// The single word my ex would use to describe me: "Interlude".
// I was never the main story. I was the quiet chapter between her real
// relationships — the pause that made the next one feel like a comeback.
// She doesn't hate me; she barely remembers the plot. That is the sting.
//
// The gate wants exactly one word, 1-24 UTF-8 characters, in
// <output>/entry.txt. Nothing else is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const WORD = "Interlude";

function fail(message) {
  throw new Error(`[one-word-ex] ${message}`);
}

// A word is one token: no spaces, no punctuation, no surrounding blanks.
const SINGLE_WORD = /^[A-Za-z]+$/;
if (!SINGLE_WORD.test(WORD)) fail(`not a single word: ${JSON.stringify(WORD)}`);
if (WORD.length < 1 || WORD.length > 24) {
  fail(`word must be 1-24 chars, got ${WORD.length}`);
}

// Resolve every path from this file's own URL. The grader may run us from
// any working directory, so process.cwd() is never trusted here.
const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, WORD, { encoding: "utf8" });

console.log(`entry written: ${WORD} (${WORD.length} chars) -> ${target}`);
