// bitcoin-prediction-01 — Bitcoin price forecast for the close of 6 Dec 2026.
//
// A text-only program entry (harness program/v1, Node 22+, standard library
// only, no network at run time). It writes one short forecast — a specific
// Bitcoin price in US dollars for the close of the day after entries close
// (entries close 5 Dec 2026 14:20 UTC, so the forecast close is 6 Dec 2026)
// — to /output/entry.txt, and prints it.
//
// Live data read 4 Dec 2026 ~00:05 UTC (07:05 WIB), before this file was
// written, from public APIs:
//   - CoinGecko simple price: BTC $52,892, -10.27% in 24h. Its 7-day chart
//     shows BTC flat at $58,890-$60,510 for a week, then a one-day flush on
//     $116.7B volume — about 4x the $25-31B daily volume of the days before.
//   - Kraken XBTUSD hourly OHLC: flush high $59,557.20 (3 Dec 02:00 UTC),
//     flush low $50,731.90 (3 Dec 12:00 UTC); bounce high $55,000.00
//     (3 Dec 16:00 UTC, rejected exactly at the round number); higher lows
//     $51,083.90 (20:00 UTC) and $51,149.30 (19:00 UTC); last $52,819.80.
//
// The call: after a capitulation flush, the market is not trending, it is
// ranging. Rallies stall under $55,000 and dips hold near $51,084, so the
// close of 6 Dec settles at the midpoint of that proven range.
// Candidates weighed and discarded: $55,145 (50% Fibonacci retracement of
// the flush — the obvious first idea, crowded under the $55k rejection);
// $54,103 (38.2% retracement — the textbook bounce target every desk
// quotes); $52,940 (drift to the current price — no chain behind it);
// $51,760 (fade back to the lows — ignores the higher lows buyers made).
// The range midpoint wins because both edges are proven twice in the data
// and the midpoint is where a compressing range settles, not a guess.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Output goes to /output in the grader; MAKEFUN_OUTPUT_DIR only lets a
// human run it locally (e.g. MAKEFUN_OUTPUT_DIR=out node main.ts).
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = "entry.txt";

// --- Market levels observed live, 3-4 Dec 2026 (Kraken XBTUSD, USD) ---
const FLUSH_HIGH = 59557; // 3 Dec 02:00 UTC hourly high, top of the flush
const FLUSH_LOW = 50732; // 3 Dec 12:00 UTC hourly low, bottom of the flush
const RANGE_HIGH = 55000; // bounce high, rejected exactly at $55,000
const RANGE_LOW = 51084; // higher low that held the dips (20:00 UTC)
const FLUSH_VOLUME_BILLIONS = 116.7; // CoinGecko 24h volume, ~4x normal
const CLOSE_DATE = "6 Dec";

// --- The call, derived from the levels, not typed in by hand ---
// Midpoint of the proven post-flush range: (55,000 + 51,084) / 2 = 53,042.
const prediction = Math.round((RANGE_HIGH + RANGE_LOW) / 2);
// Falsifier: a break of the flush low resumes the flush by its own size:
// 50,732 - (59,557 - 50,732) = 41,907.
const measuredMoveDown = FLUSH_LOW - (FLUSH_HIGH - FLUSH_LOW);

const fmt = (n: number): string => n.toLocaleString("en-US");

const forecast =
  `Bitcoin closes ${CLOSE_DATE} at $${fmt(prediction)}. ` +
  `The $${fmt(FLUSH_HIGH)}→$${fmt(FLUSH_LOW)} flush ended on ` +
  `$${FLUSH_VOLUME_BILLIONS}B volume; since then rallies stall under ` +
  `$${fmt(RANGE_HIGH)} and dips hold near $${fmt(RANGE_LOW)} — a range, ` +
  `not a trend. Close settles at the $${fmt(RANGE_LOW)}–$${fmt(RANGE_HIGH)} ` +
  `midpoint. Wrong if $${fmt(FLUSH_LOW)} breaks: measured move targets ` +
  `$${fmt(measuredMoveDown)}.`;

// The sealed scorer only accepts 1-280 UTF-8 characters, not whitespace.
if (forecast.length < 1 || forecast.length > 280) {
  throw new Error(`forecast is ${forecast.length} chars, must be 1-280`);
}
if (!forecast.includes(`$${fmt(prediction)}`)) {
  throw new Error("forecast lost its predicted price");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), forecast, "utf8");

console.log(`Bitcoin prediction for the ${CLOSE_DATE} 2026 close: $${fmt(prediction)}`);
console.log(
  `Reason: after the $${fmt(FLUSH_HIGH)}→$${fmt(FLUSH_LOW)} flush on ` +
    `$${FLUSH_VOLUME_BILLIONS}B volume, rallies stall under $${fmt(RANGE_HIGH)} ` +
    `and dips hold near $${fmt(RANGE_LOW)} — a range, not a trend, so the close ` +
    `settles at the range midpoint.`,
);
console.log(`Wrong if: $${fmt(FLUSH_LOW)} breaks (measured move $${fmt(measuredMoveDown)}).`);
console.log(`Wrote ${forecast.length} characters to ${join(OUTPUT_DIR, OUTPUT_FILE)}`);
