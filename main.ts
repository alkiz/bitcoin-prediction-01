// bitcoin-prediction-01 — make.fun "Bitcoin Prediction Price Tomorrow"
// (u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
//
// A text-only program entry (harness program/v1, Node 22, standard library
// only, no network). It writes one short forecast — a specific Bitcoin price
// for the close of 6 December 2026, the day after entries close — to
// /output/entry.txt, and prints the same forecast with its reasoning.
//
// The number: $54,103.
// How it was fixed, from live prices checked 4 Dec 2026 ~06:45 WIB
// (3 Dec 23:45 UTC) — CoinGecko $52,948 (-10.21% in 24h), Coinbase spot
// $52,875.74, Kraken last $52,893.80 with a 24h high of $59,557.20 and a
// 24h low of $50,731.90:
//   * The 3 Dec flush ran $59,557 -> $50,732, an $8,825 (-14.8%)
//     peak-to-trough washout that liquidated leveraged longs and reset
//     funding.
//   * Dip buyers defended the $50.7k low, so the first bounce target is
//     the classic 38.2% Fibonacci retracement of the drop:
//     $50,732 + 0.382 x $8,825 = $54,103.
//   * The call allows ±$1,900 of room and is wrong if 6 Dec closes below
//     the $50,732 low that defines it.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts
// (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = "entry.txt";

// The forecast, 264 characters: one definite price, the cause behind it,
// and the level that would prove it wrong. Kept as a single literal so the
// text the grader reads is byte-for-byte the text written here.
const FORECAST =
  "Bitcoin closes 6 Dec at $54,103 (±$1,900). The 3 Dec flush ran $59,557 to $50,732, " +
  "liquidating leveraged longs and resetting funding; buyers held $50.7k, so shorts " +
  "cover and price reverts to the 38.2% retracement of the $8,825 drop. Wrong on a " +
  "close below $50,732.";

const text = FORECAST.trim();
if (text.length < 1 || text.length > 280) {
  throw new Error(`forecast must be 1-280 characters, got ${text.length}`);
}
if (!/\$54,103/.test(text) || !/\$50,732/.test(text)) {
  throw new Error("forecast lost its price or its falsifier level");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), text, "utf8");

console.log("Bitcoin prediction for the 6 Dec 2026 close: $54,103 (±$1,900)");
console.log(
  "Reason: after the 3 Dec flush ($59,557 -> $50,732, -$8,825), leveraged longs " +
    "were liquidated, funding reset, and buyers held $50.7k — so shorts cover and " +
    "price reverts to the 38.2% Fibonacci retracement of the drop.",
);
console.log("Wrong if: 6 Dec closes below $50,732.");
console.log(`Wrote ${text.length} characters to ${join(OUTPUT_DIR, OUTPUT_FILE)}`);
