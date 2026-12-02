// ECHO FARM — one-line game pitch for u-shino-pitch-a-game-in-one-line-a0014c57.
// Deterministic: writes the selected pitch line to /output/entry.txt.
// No network, no external files. Runs on Node 22+ (type stripping).
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "ECHO FARM: raise ghosts instead of crops \u2014 plant a memory, harvest its echo, and sell the haunting to villagers who miss someone.";

// Gate check: the entry must be 1-140 characters, not only whitespace.
const length = [...PITCH].length;
if (length < 1 || length > 140 || PITCH.trim().length === 0) {
  throw new Error(`Pitch length ${length} is outside the 1-140 character gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${length} characters to /output/entry.txt`);
