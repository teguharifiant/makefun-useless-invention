// The Useless Invention Pitch Tank — entry program.
// Writes one single-line pitch (<= 200 characters) to /output/entry.txt.
// Deterministic: no network, no randomness, no clock, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Meet the Self-Cleaning Sponge: it scrubs itself spotless while your dishes stay dirty \u2014 because even your cleaning supplies deserve boundaries.";

function main(): void {
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, PITCH, "utf8");
}

main();
