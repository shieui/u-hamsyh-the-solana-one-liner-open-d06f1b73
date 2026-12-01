// Entry for make.fun "The Solana One-Liner Open" (u-hamsyh-the-solana-one-liner-open-d06f1b73).
// Writes a single line of copy pitching Solana to a newcomer to /output/entry.txt.
// Pure Node standard library only: no child_process, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana is the internet's fast lane: send money, buy a coffee, or play a game online, settled in seconds for less than a cent.";

const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${trimmed.length}`);
}
if (trimmed !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no surrounding whitespace or newlines");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
