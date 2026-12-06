// Indonesia in One Line — make.fun entry (program/v1).
// One line, at most 280 characters, promoting Indonesia to the world —
// beaches, mountains, food, culture — that makes someone who has never
// been there want to book a ticket. A day in three places: sunrise over
// Bromo, rendang in Padang, sunset surf in Uluwatu. Writes the line to
// /output/entry.txt.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "Indonesia: sunrise over Bromo's smoking crater, lunch of rendang in Padang, sunset surf in Uluwatu — 17,000 islands, one trip, and you'll spend the flight home planning the next one.";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters, and
// the brief demands a single line promoting Indonesia to the world. Refuse
// to write anything that does not meet both, instead of shipping a bad entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${chars}`);
}
if (ENTRY.includes("\n") || !/indonesia/i.test(ENTRY)) {
  throw new Error("Entry must be one line promoting Indonesia");
}

// Clear previous outputs without ever removing /output itself.
for (const name of ["entry.txt"]) {
  try {
    rmSync(`${OUT_DIR}/${name}`, { force: true });
  } catch {
    // Nothing to clear; the write below creates the file.
  }
}
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} character(s) to ${OUT_FILE}`);
