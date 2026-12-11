// Entry: one fixed sentence answering whether AI agents or humans ship
// better everyday apps by the end of 2027, and why.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// non-blank, and exactly one sentence in English.
// Determinism: the sentence is a compile-time constant; there is no
// input, no randomness, no network access, and no dependency, so every
// run writes byte-identical output.
// The local gateCheck in this file enforces the length, non-blank, and
// single-sentence requirements before anything is written.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "By the end of 2027, AI agents will ship better everyday apps than humans because they rebuild an app overnight from one complaint while humans are booking the meeting.";

function gateCheck(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`gate failed: length ${text.length} outside 1-180`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: blank text");
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("gate failed: must be exactly one sentence");
  }
}

gateCheck(SENTENCE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
