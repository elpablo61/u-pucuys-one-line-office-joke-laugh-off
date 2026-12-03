// One-Line Office Joke Laugh-Off — make.fun entry
// Writes one fixed, deterministic office joke to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "At 4:47pm, Dave moved your 5pm deadline to 4pm, then asked why you looked stressed — like you were the one who stole the hour.";

// The gate requires 1–200 UTF-8 characters, not whitespace-only.
// This fixed string is 128 characters, one line, no trailing newline,
// so every run writes byte-identical output.
if ([...JOKE].length < 1 || [...JOKE].length > 200 || !JOKE.trim()) {
  throw new Error("joke fails the entry gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
