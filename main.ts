// The Easiest Bounty in the World — entry program.
//
// The whole contest is one word. This program writes that one word to
// /output/entry.txt and nothing else.
//
// The word: "sonder"
//   The sudden realisation that every stranger passing you on the street
//   is living a life as vivid and tangled as your own.
//
// Why this word, against the judge's brief (most important first):
//   1. Exactly one word — a real single word, six letters, no tricks.
//   2. It lands in one breath: a stranger's whole inner life arrives
//      with it — beauty and strangeness at once, a small shock of
//      empathy that makes the reader feel something immediately.
//   3. It is charged, not flat: it names a feeling most people have had
//      but never had a name for, so it hits instead of reading as filler.
//   4. It is fresh: the obvious first words anyone reaches for are love,
//      hope, serendipity, petrichor. Sonder is none of those — an
//      unexpected pick from the Dictionary of Obscure Sorrows.
//   5. It stands alone: no explanation or context is needed for it to
//      hit. The word carries its own story.
//
// The program is deliberately deterministic: the same word every run,
// so both grading runs produce byte-identical output.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script, never process.cwd(): the grader
// may run the program from any working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));

// Prefer MAKEFUN_OUTPUT_DIR over MAKEFUN_BOT_DIR: the grader mounts the
// bot directory read-only, so writing there fails the grade run.
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  join(scriptDir, "output");

const WORD = "sonder";

// Guard the gate before writing: the entry must be one word, 1–280
// characters, and not only whitespace. Fail loudly rather than submit
// an invalid file.
if (!/^\S{1,280}$/.test(WORD)) {
  throw new Error(`chosen word is not a single valid word: ${JSON.stringify(WORD)}`);
}

mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, WORD, "utf8");

// Leave the output readable by every user: the grader reads outputs as
// another user than the one the program runs as. Only chmod files this
// program owns — never the output directory itself.
chmodSync(entryPath, 0o644);

console.log(`wrote ${WORD} to ${entryPath}`);
