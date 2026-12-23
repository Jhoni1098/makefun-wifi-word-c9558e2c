import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One word for the Wi-Fi speed, then a short punchy note.
// Revision: "Fossilized" lands the time-scale joke harder than "Glacial",
// and the note is trimmed so every word earns its place.
const word = "Fossilized";
const note = "My loading bar now has grandchildren.";
const entry = `${word}. ${note}`;

const noteWords = note.trim().split(/\s+/).filter(Boolean);
if (!/^[A-Za-z]+$/.test(word)) {
  throw new Error("opening must be exactly one word");
}
if (noteWords.length > 8) {
  throw new Error(`note must be <=8 words, got ${noteWords.length}`);
}
if (note.length > 100) {
  throw new Error(`note must be <=100 chars, got ${note.length}`);
}
if (!entry.trim() || entry.length > 180 || /[\r\n]/.test(entry)) {
  throw new Error(`entry must be one line of 1-180 chars, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(
  `chars=${entry.length} noteChars=${note.length} noteWords=${noteWords.length}`,
);
