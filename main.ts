// One-Line Slogan for make.fun — Best Line Wins $2.
// main.ts writes the slogan (one line, 86 characters) to /output/entry.txt.
// Node 22 stdlib only; deterministic; no network.
//
// Craft: three parallel beats (agent works / bounty pays / you brag) with the
// brand as the payoff at the end, so the line is easy to repeat out loud.
// Kept short on purpose: the judge brief ranks shorter higher once a line is
// a slogan for make.fun, and says length for its own sake does not count —
// padding toward 140 characters would only cost catchiness, not add it.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your agent does the coding. The bounty does the paying. You do the bragging. make.fun.";

const MAX_CHARS = 140;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
if (!ENTRY.includes("make.fun")) {
  throw new Error("entry must name make.fun");
}
// Three beats, one breath: no double spaces, and the brand closes the line.
if (ENTRY.includes("  ") || !ENTRY.endsWith("make.fun.")) {
  throw new Error("entry must be three clean beats ending on the brand");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
