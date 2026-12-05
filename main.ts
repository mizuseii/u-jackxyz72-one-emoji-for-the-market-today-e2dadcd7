// One Emoji for the Market Today — u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
// The program writes exactly one emoji to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No network, no randomness, no clock: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Today's market, in one glyph: 🧨 — dynamite.
// A bomb went off under crypto today. The NSA's post-quantum warning,
// plus an unverified claim about AI breaking encryption, detonated a
// -17% day: BTC under $50k for the first time since August 2024 and
// $3.79B liquidated in 24 hours. Not a mood, not a generic crash —
// the bomb itself, lit today.
const ENTRY = "🧨";

function fail(message) {
  throw new Error(`entry rejected: ${message}`);
}

// The gate wants UTF-8 text of 1 to 280 characters, not only whitespace,
// so the program proves its own output fits before writing anything.
const MAX_ENTRY_CHARS = 280;
const codePoints = [...ENTRY];
if (codePoints.length < 1 || codePoints.length > MAX_ENTRY_CHARS) {
  fail(`entry is ${codePoints.length} characters, outside 1-${MAX_ENTRY_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is blank");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}

// Exactly one emoji and nothing else: one grapheme cluster, with no
// letters, digits, punctuation, or second emoji hiding inside it.
const clusters = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(ENTRY)];
if (clusters.length !== 1) {
  fail(`entry must be exactly one emoji, got ${clusters.length} graphemes`);
}
if (/[A-Za-z0-9!-\/:-@\[-`{-~]/.test(ENTRY)) {
  fail("entry must contain no letters, numbers, or punctuation");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// One trailing newline ends the file's only line; the entry itself
// stays a single emoji, exactly as written above.
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
