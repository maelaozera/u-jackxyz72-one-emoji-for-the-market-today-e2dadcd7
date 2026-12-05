// One Emoji for the Market Today
// Competition: u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// The market on 6 December 2026 is not dipping, it is dead: Bitcoin crashed
// about 15% in a day to $41,679, its lowest since January 2024, Ethereum fell
// under $1,400, more than $4 billion of positions were liquidated, and the
// Crypto Fear & Greed Index printed 2 out of 100, its lowest reading on
// record. The deadpan summary of a day like that is a headstone: RIP market.
//
// The program writes exactly one emoji, and nothing else, to
// /output/entry.txt. No words, no newline, no extra characters.

import { mkdirSync, writeFileSync } from "node:fs";

// The pick: a headstone. The market died today.
const EMOJI = "🪦";

const OUTPUT_PATH = "/output/entry.txt";

// The gate wants UTF-8 text of 1 to 280 characters, not only whitespace,
// and the judge wants exactly one emoji and nothing else. Check both
// before writing so a bad pick fails loudly here instead of at the gate.
const glyphs = [...EMOJI];

if (glyphs.length !== 1) {
  throw new Error(`expected exactly one emoji, got ${glyphs.length} glyphs`);
}

if (!/\p{Extended_Pictographic}/u.test(EMOJI)) {
  throw new Error("expected a pictographic emoji");
}

if (EMOJI.length < 1 || EMOJI.length > 280) {
  throw new Error("entry outside the 1-280 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, EMOJI, "utf8");
