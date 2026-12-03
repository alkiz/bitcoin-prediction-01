// bitcoin-prediction-01: writes one Bitcoin price forecast for the close
// of 6 December 2026 (the day after entries close) to /output/entry.txt.
// Runtime: Node 22 (the grader runs Node 22). Plain TypeScript, no
// dependencies, fully deterministic — the same forecast on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The forecast, written 4 December 2026 ~06:35 WIB from live prices
// (CoinGecko: $52,908, -10.18% in 24h; Kraken last $53,022 — both agree):
// Thursday 3 December crashed 10.2% from $59,558 to a $50,923 low, an
// $8,635 fall. Forced sellers are flushed and the low held, so the
// bounce retraces 38.2% of the fall: $50,923 + 0.382 x $8,635 = $54,222.
// Wrong if $50,923 breaks — then $49,000 follows.
const LINE =
  "Bitcoin closes 6 December at $54,222. After Thursday’s 10.2% crash from $59,558 to $50,923, forced sellers are flushed and the low held; the bounce retraces 38.2% of the $8,635 fall, landing at $54,222. Wrong if $50,923 breaks: then $49,000 follows.";

// The competition gate: /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS < 10 || WORDS > 60) {
  throw new Error(`entry line must be 10-60 words, got ${WORDS}`);
}
// The gate counts characters of the file; the file holds exactly LINE,
// no trailing newline, so the file length equals LINE.length.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
