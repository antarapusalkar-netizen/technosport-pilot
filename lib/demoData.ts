// DEMO ONLY. Apart from the pilot set-up taken from our deck (3 SKUs, 5 EBOs, 500 units each),
// every number in this file is ASSUMED to show how the 180-day plan would play out. None of it is real data.
import type { AppState, Decision } from "./store";
import { P1, P2, P2_ITEMS, P3, P3_ITEMS, P4 } from "./plan";

export const DEMO_LABEL = "Demo data: assumed, not real";

export const DEMO_SKUS = ["SKU A", "SKU B", "SKU C"];
export const DEMO_STORES = ["EBO 1", "EBO 2", "EBO 3", "EBO 4", "EBO 5"];
export const UNITS_PER_SKU_STORE = 500; // from our deck
export const STOCK_PER_SKU = UNITS_PER_SKU_STORE * DEMO_STORES.length; // 2,500

/** Assumed scale rule for the demo: sell at least this share of stock and keep this rating. */
export const THRESHOLD_PCT = 60;
export const RATING_MIN = 4.0;

// Assumed inputs
const TARGET_SOLD = [1850, 1600, 900]; // units sold per SKU by Day 180
export const DEMO_RATING = [4.5, 4.1, 3.6]; // average review rating per SKU
const STORE_SHARE = [0.24, 0.22, 0.2, 0.18, 0.16];
const BLOCK_SHAPE = [0.08, 0.12, 0.14, 0.13, 0.12, 0.11, 0.11, 0.1, 0.09];
export const SALES_START = 91;
export const BLOCK_END_DAYS = BLOCK_SHAPE.map((_, i) => SALES_START - 1 + (i + 1) * 10); // 100 … 180
const SURVEY_REPLIES = 312;
const CX_CALLS = 48;
const REVIEW_RATE = 0.12; // share of buyers who leave a review

function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Row = { fromDay: number; toDay: number; sku: string; store: string; units: number };

/** The assumed raw sales data: units sold per SKU, per store, per 10-day block. */
export const RAW: Row[] = (() => {
  const rnd = seeded(180);
  const rows: Row[] = [];
  BLOCK_END_DAYS.forEach((end, b) => {
    DEMO_SKUS.forEach((sku, k) => {
      DEMO_STORES.forEach((store, s) => {
        const base = TARGET_SOLD[k] * STORE_SHARE[s] * BLOCK_SHAPE[b];
        rows.push({ fromDay: end - 9, toDay: end, sku, store, units: Math.max(0, Math.round(base * (0.92 + rnd() * 0.16))) });
      });
    });
  });
  return rows;
})();

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ramp = (day: number, from: number, to: number) => clamp01((day - from) / (to - from));

/** Units of one SKU (and optionally one store) sold by a given day, spreading each block evenly over its 10 days. */
export function soldBy(skuIdx: number, day: number, store?: number) {
  let n = 0;
  for (const r of RAW) {
    if (r.sku !== DEMO_SKUS[skuIdx]) continue;
    if (store !== undefined && r.store !== DEMO_STORES[store]) continue;
    n += r.units * clamp01((day - r.fromDay + 1) / 10);
  }
  return Math.round(n);
}

export const sellThrough = (skuIdx: number, day: number) => (soldBy(skuIdx, day) / STOCK_PER_SKU) * 100;

export function demoDecision(skuIdx: number): Exclude<Decision, ""> {
  return sellThrough(skuIdx, 180) >= THRESHOLD_PCT && DEMO_RATING[skuIdx] >= RATING_MIN ? "scale" : "stop";
}

export function demoCounters(day: number) {
  const sold = DEMO_SKUS.reduce((s, _, k) => s + soldBy(k, day), 0);
  return {
    survey: Math.round(SURVEY_REPLIES * ramp(day, 0, 30)),
    calls: Math.round(CX_CALLS * ramp(day, 3, 30)),
    made: Math.round(STOCK_PER_SKU * DEMO_SKUS.length * ramp(day, 45, 88)),
    sold,
    reviews: Math.round(sold * REVIEW_RATE),
  };
}

export const PHASES = [
  { n: 1, from: 0, to: 30, title: P1.title, emoji: "👂", color: "#F47C70" },
  { n: 2, from: 31, to: 90, title: P2.title, emoji: "🧵", color: "#EC5043" },
  { n: 3, from: 91, to: 120, title: P3.title, emoji: "📣", color: "#D63A2E" },
  { n: 4, from: 121, to: 180, title: P4.title, emoji: "🏆", color: "#A9261C" },
];
export const phaseAt = (day: number) => PHASES.find((p) => day <= p.to) ?? PHASES[3];

/** The plan as it would look on a given day of the demo. The user's own ticks are never touched. */
export function demoState(day: number, base: AppState): AppState {
  const tick = (n: number, f: number) => Array.from({ length: n }, (_, i) => i < Math.floor(f * n + 1e-9));
  const p2 = tick(P2_ITEMS.length, ramp(day, 30, 90));
  const ebosIdx = P2.groups[0].items.length + P2.groups[1].items.length;
  const end = day >= 180;
  return {
    ...base,
    strategy: {
      p1: tick(P1.items.length, ramp(day, 0, 30)),
      p2,
      pilotStores: p2[ebosIdx] ? DEMO_STORES.join(", ") : "",
      p3: tick(P3_ITEMS.length, ramp(day, 90, 120)),
      p4: tick(P4.items.length, ramp(day, 120, 175)),
      skus: DEMO_SKUS.map((name, k) => ({
        name,
        decision: end ? demoDecision(k) : "",
        notes: end ? `Demo: ${Math.round(sellThrough(k, 180))}% sold, rating ${DEMO_RATING[k].toFixed(1)}` : "",
      })),
    },
  };
}

export function rawCsv() {
  const head = "from_day,to_day,sku,store,units_sold,note";
  return [head, ...RAW.map((r) => `${r.fromDay},${r.toDay},${r.sku},${r.store},${r.units},assumed demo data`)].join("\n");
}
