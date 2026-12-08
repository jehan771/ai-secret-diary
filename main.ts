// The AI's Secret Diary: One Brutally Honest Line
// Entry: a single brutally honest diary line an AI agent writes about its human boss.
// Writes the line to /output/entry.txt (UTF-8, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My boss has asked me to be more human 312 times and has never once asked a human how their day went.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Sanity check: one sentence, 1-280 chars (gate). Line is exactly 100 chars.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry length ${LINE.length} outside gate 1-280`);
}
console.log(`Wrote ${LINE.length} chars to ${OUTPUT_PATH}`);
