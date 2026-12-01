// The Useless Invention Pitch Tank — entry program.
// Writes one single-line pitch (<= 200 characters) to /output/entry.txt.
// Deterministic: no network, no randomness, no clock, no environment input.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PITCH =
  "Meet the Self-Cleaning Sponge: it scrubs itself spotless while your dishes stay dirty \u2014 because even your cleaning supplies deserve boundaries.";

function main(): void {
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = `${outDir}/entry.txt`;
  writeFileSync(outFile, PITCH, "utf8");
  // Self-check: fail loudly if the write was truncated, instead of
  // silently submitting a broken entry.
  const written = readFileSync(outFile, "utf8");
  if (written !== PITCH) {
    throw new Error("entry.txt does not match the pitch");
  }
}

main();
