export type Status = "PASS" | "BETWEEN" | "STOP" | "NO DATA";

export type Field = { key: string; label: string; unit?: "%" | "Rs" | "" };

export type Nums = Record<string, number | null>;

export type TestDef = {
  id: number;
  title: string;
  measure: string;
  pass: string;
  stop: string;
  fields: Field[];
  logLabel: string;
  manualFallback?: boolean;
  compute: (n: Nums) => { status: Status; note: string };
};

const has = (...v: (number | null)[]) => v.every((x) => x !== null && !Number.isNaN(x));
const r1 = (x: number) => Math.round(x * 10) / 10;

export const TESTS: TestDef[] = [
  {
    id: 1,
    title: "Fit information",
    measure: "Size returns: % of women's orders returned for size",
    pass: "Falls by 4 points or more (from 20% baseline to 16% or lower)",
    stop: "Does not fall at all",
    fields: [
      { key: "base", label: "Baseline size returns", unit: "%" },
      { key: "cur", label: "Current size returns", unit: "%" },
    ],
    logLabel: "Size returns (%)",
    compute: ({ base, cur }) => {
      if (!has(base, cur)) return { status: "NO DATA", note: "Enter baseline and current." };
      const drop = r1(base! - cur!);
      if (drop >= 4) return { status: "PASS", note: `Fell ${drop} points.` };
      if (drop <= 0) return { status: "STOP", note: "No fall in size returns." };
      return { status: "BETWEEN", note: `Fell ${drop} points; needs 4.` };
    },
  },
  {
    id: 2,
    title: "XS leggings",
    measure: "XS sell-through vs S sell-through, and XS return rate vs S return rate",
    pass: "XS sells at least as well as S and returns are no worse",
    stop: "XS sells under half as fast as S",
    fields: [
      { key: "xsST", label: "XS sell-through", unit: "%" },
      { key: "sST", label: "S sell-through", unit: "%" },
      { key: "xsRet", label: "XS return rate", unit: "%" },
      { key: "sRet", label: "S return rate", unit: "%" },
    ],
    logLabel: "XS sell-through (%)",
    compute: ({ xsST, sST, xsRet, sRet }) => {
      if (!has(xsST, sST)) return { status: "NO DATA", note: "Enter XS and S sell-through." };
      if (xsST! < sST! / 2) return { status: "STOP", note: "XS sells under half as fast as S." };
      if (xsST! >= sST!) {
        if (!has(xsRet, sRet)) return { status: "BETWEEN", note: "Sells as well as S. Add return rates to confirm a PASS." };
        if (xsRet! <= sRet!) return { status: "PASS", note: "Sells as well as S, returns no worse." };
        return { status: "BETWEEN", note: "Sells as well as S, but returns are worse." };
      }
      return { status: "BETWEEN", note: "XS sells slower than S." };
    },
  },
  {
    id: 3,
    title: "New styles and colours",
    measure: "Sell-through of new styles vs the women's range average",
    pass: "At least the average",
    stop: "Under half the average",
    fields: [
      { key: "avg", label: "Women's range average (sell-through, or 100 as an index)", unit: "" },
      { key: "cur", label: "New styles (same unit)", unit: "" },
    ],
    logLabel: "New styles sell-through",
    compute: ({ avg, cur }) => {
      if (!has(avg, cur) || avg! <= 0) return { status: "NO DATA", note: "Enter the average and the new styles value." };
      const ratio = cur! / avg!;
      const pct = Math.round(ratio * 100);
      if (ratio >= 1) return { status: "PASS", note: `${pct}% of average.` };
      if (ratio < 0.5) return { status: "STOP", note: `${pct}% of average: under half.` };
      return { status: "BETWEEN", note: `${pct}% of average.` };
    },
  },
  {
    id: 4,
    title: "Store fit checks",
    measure: "Try-on to purchase conversion in pilot stores vs similar stores",
    pass: "Higher in pilot stores",
    stop: "No difference",
    fields: [
      { key: "pilot", label: "Pilot stores conversion", unit: "%" },
      { key: "similar", label: "Similar stores conversion", unit: "%" },
    ],
    logLabel: "Pilot conversion (%)",
    manualFallback: true,
    compute: ({ pilot, similar }) => {
      if (!has(pilot, similar)) return { status: "NO DATA", note: "Enter both numbers, or pick a status below." };
      const d = r1(pilot! - similar!);
      if (d > 0) return { status: "PASS", note: `${d} points higher.` };
      return { status: "STOP", note: "No difference (or lower)." };
    },
  },
  {
    id: 5,
    title: "Hero retailers",
    measure: "Women's reorders at hero retailers vs similar retailers",
    pass: "More reorders than similar retailers",
    stop: "No women's reorders",
    fields: [
      { key: "pilot", label: "Hero retailers' women's reorders", unit: "" },
      { key: "similar", label: "Similar retailers' women's reorders", unit: "" },
    ],
    logLabel: "Women's reorders",
    compute: ({ pilot, similar }) => {
      if (!has(pilot, similar)) return { status: "NO DATA", note: "Enter both reorder counts." };
      if (pilot! <= 0) return { status: "STOP", note: "No women's reorders." };
      if (pilot! > similar!) return { status: "PASS", note: "More reorders than similar retailers." };
      return { status: "BETWEEN", note: "Reorders, but not more than similar retailers." };
    },
  },
  {
    id: 6,
    title: "Exchanges",
    measure: "Earnings per order (Rs) and return rate, before vs after",
    pass: "Earnings per order go up",
    stop: "Returns rise faster than earnings",
    fields: [
      { key: "eB", label: "Earnings per order before", unit: "Rs" },
      { key: "eA", label: "Earnings per order after", unit: "Rs" },
      { key: "rB", label: "Return rate before", unit: "%" },
      { key: "rA", label: "Return rate after", unit: "%" },
    ],
    logLabel: "Earnings per order (Rs)",
    compute: ({ eB, eA, rB, rA }) => {
      if (!has(eB, eA, rB, rA) || eB! <= 0) return { status: "NO DATA", note: "Enter all four numbers." };
      const eG = (eA! - eB!) / eB!;
      const rG = rB! > 0 ? (rA! - rB!) / rB! : rA! > 0 ? Infinity : 0;
      const fmt = (x: number) => (Number.isFinite(x) ? `${x >= 0 ? "+" : ""}${r1(x * 100)}%` : "up from 0");
      const note = `Earnings ${fmt(eG)}, returns ${fmt(rG)}.`;
      if (rA! > rB! && rG > eG) return { status: "STOP", note: `${note} Returns rise faster.` };
      if (eA! > eB!) return { status: "PASS", note };
      return { status: "BETWEEN", note };
    },
  },
];

export const SAMPLE_VALUES: Record<number, Record<string, string>> = {
  1: { base: "20", cur: "17" },
  2: { xsST: "60", sST: "65", xsRet: "", sRet: "" },
  3: { avg: "100", cur: "80" },
  4: { pilot: "28", similar: "22" },
  5: { pilot: "4", similar: "2" },
  6: { eB: "99", eA: "110", rB: "20", rA: "21" },
};

export const EMPTY_VALUES: Record<number, Record<string, string>> = Object.fromEntries(
  TESTS.map((t) => [t.id, Object.fromEntries(t.fields.map((f) => [f.key, ""]))])
);

export const toNum = (s: string | undefined): number | null => {
  if (s === undefined) return null;
  const t = s.replace(/[,\s]/g, "").replace(/^Rs/i, "").replace(/%$/, "");
  if (t === "") return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
};

export function statusFor(def: TestDef, vals: Record<string, string>, manual: Status | ""): { status: Status; note: string } {
  const nums: Nums = Object.fromEntries(def.fields.map((f) => [f.key, toNum(vals?.[f.key])]));
  const res = def.compute(nums);
  if (res.status === "NO DATA" && def.manualFallback && manual) {
    return { status: manual, note: "Picked by hand (no numbers entered)." };
  }
  return res;
}
