// H&M India women's size guide, copied exactly (body measurements, cm).
// "Size guide - Tops, blouses etc." opened from H&M Move "Sports T-shirt with DryMove" product page, read 11 Dec 2026.
// H&M calls bust "Chest" and hip "Low hip". The waist and low hip rows are identical in the
// "Size guide - Skirts and trousers etc." on the H&M Move SculptMove sports leggings page (same date).

export type Range = [number, number];
export type HMRow = { size: "XS" | "S" | "M" | "L" | "XL"; bust: Range; waist: Range; hip: Range };

export const HM_URL_TOPS = "https://www2.hm.com/en_in/productpage.1365086001.html";
export const HM_URL_LEGGINGS = "https://www2.hm.com/en_in/productpage.1315513001.html";
export const HM_SOURCE = "H&M India size guide (Tops, blouses etc.), www2.hm.com/en_in, read 11 Dec 2026";

export const HM_CHART: HMRow[] = [
  { size: "XS", bust: [78, 82], waist: [64, 66], hip: [83, 87] },
  { size: "S", bust: [82, 90], waist: [66, 74], hip: [87, 94.5] },
  { size: "M", bust: [90, 98], waist: [74, 82.5], hip: [94.5, 100.5] },
  { size: "L", bust: [98, 107], waist: [82.5, 93], hip: [100.5, 107.5] },
  { size: "XL", bust: [107, 119], waist: [93, 105], hip: [107.5, 117.5] },
];

// TechnoSport women's tights size chart (cm), copied exactly.
// "Women Solid Slim Fit Sports Tights with ELASTO PLUS", size chart pop-up, read 11 Dec 2026.
// Its "How to measure" diagram measures the garment laid flat, so these are GARMENT measurements, not body.
export const TS_URL = "https://www.technosport.in/products/women-slim-fit-tight-elastoplus-black/15914";
export const TS_SOURCE = "technosport.in women's tights size chart, read 11 Dec 2026";
export const TS_NOTE = "Our customers generally prefer one size higher than usual. Please check size chart for measurements.";

export const TS_CHART: { size: string; waist: number; hip: number; inseam: number; outlength: number }[] = [
  { size: "S", waist: 62, hip: 76, inseam: 62, outlength: 85 },
  { size: "M", waist: 66, hip: 80, inseam: 63, outlength: 86 },
  { size: "L", waist: 70, hip: 84, inseam: 64, outlength: 88 },
  { size: "XL", waist: 76, hip: 90, inseam: 66, outlength: 90 },
  { size: "2XL", waist: 82, hip: 96, inseam: 67, outlength: 92 },
];

type Key = "bust" | "waist" | "hip";
const dist = (v: number, [lo, hi]: Range) => (v < lo ? lo - v : v > hi ? v - hi : 0);

/** Closest H&M size for the measurements given (any of bust / waist / hip). */
export function findSize(m: Partial<Record<Key, number>>) {
  const keys = (["bust", "waist", "hip"] as Key[]).filter((k) => typeof m[k] === "number" && !Number.isNaN(m[k]));
  if (!keys.length) return null;
  const scored = HM_CHART.map((r) => ({ size: r.size, score: keys.reduce((s, k) => s + dist(m[k]!, r[k]), 0) }));
  const best = Math.min(...scored.map((s) => s.score));
  const sizes = scored.filter((s) => Math.abs(s.score - best) < 1e-9).map((s) => s.size);
  const perMeasure = keys.map((k) => {
    const v = m[k]!;
    const inRange = HM_CHART.filter((r) => dist(v, r[k]) === 0).map((r) => r.size);
    const below = v < HM_CHART[0][k][0];
    const above = v > HM_CHART[HM_CHART.length - 1][k][1];
    return { key: k, value: v, sizes: inRange, below, above };
  });
  return { sizes, exact: best === 0, perMeasure };
}
