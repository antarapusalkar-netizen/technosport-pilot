"use client";

import { Scale, Trophy, RotateCcw } from "lucide-react";
import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { Card, Source, PageHeader } from "./ui";
import { useStore } from "@/lib/store";

const CATS = ["Women", "Kids", "Innerwear"] as const;
const CRITERIA: { name: string; scores: [number, number, number] }[] = [
  { name: "Market size", scores: [2, 3, 3] },
  { name: "Growth", scores: [3, 2, 3] },
  { name: "Margin (our assumption)", scores: [2, 1, 2] },
  { name: "Competition", scores: [2, 1, 1] },
  { name: "Brand fit", scores: [3, 2, 2] },
  { name: "Cost to test", scores: [3, 1, 1] },
];
// Market size (2025) and growth a year, from our Insight Document, 12 Nov 2026.
const MARKET_SOURCE = "our Insight Document, 12 Nov 2026";
const MARKET: { cat: string; size: string; growth: string; note?: string }[] = [
  { cat: "Women's activewear", size: "₹8,500–12,000 Cr", growth: "5.1%–15%" },
  { cat: "Kids' wear (ages 5–16)", size: "₹55,000–65,000 Cr", growth: "3.0%–5.8%", note: "low confidence" },
  { cat: "Adult innerwear (men's and women's)", size: "₹61,000–73,000 Cr", growth: "6.5%–9.7%" },
];
const DECISION: Record<(typeof CATS)[number], string> = { Women: "GO FIRST", Kids: "NEXT", Innerwear: "HOLD" };
const SOURCE = "our scoring, MESA project, Dec 2026 (scores 1–3 are our judgement)";
const FILL = ["#E18D3D", "#304B7D", "#C7CEDE"];

export default function ScorerTab() {
  const { state, update } = useStore();
  const w = CRITERIA.map((_, i) => state.weights?.[i] ?? 1);
  const totals = CATS.map((c, ci) => ({
    cat: c,
    total: CRITERIA.reduce((s, cr, i) => s + cr.scores[ci] * w[i], 0),
    fill: FILL[ci],
  }));
  const ranked = [...totals].sort((a, b) => b.total - a.total);
  const top = ranked[0].total;
  const leaders = ranked.filter((r) => r.total === top);
  const isDefault = w.every((x) => x === 1);
  const rankOf = (t: number) => 1 + totals.filter((o) => o.total > t).length;
  const slider = (i: number) => (
    <div className="flex items-center gap-2">
      <input
        type="range"
        min={0}
        max={3}
        step={1}
        value={w[i]}
        aria-label={`Weight for ${CRITERIA[i].name}`}
        onChange={(e) =>
          update((s) => {
            const next = [...w];
            next[i] = Number(e.target.value);
            s.weights = next;
          })
        }
        className="w-24 accent-[#E18D3D]"
      />
      <span className="w-4 text-center font-semibold">{w[i]}</span>
    </div>
  );

  return (
    <div className="space-y-5">
      <PageHeader kicker="Why women first, not kids or innerwear?" title="Score the three categories" hand="Smallest market, but the quickest and cheapest to try" />
      <Card title="Market size and growth" kicker="The three categories, 2025" icon={Scale} accent="peach">
        <div className="-mx-1 overflow-x-auto">
          <table className="w-full min-w-[280px] text-sm">
            <thead>
              <tr className="text-left text-xs text-muted">
                <th className="px-2 py-2 font-medium">Category</th>
                <th className="px-2 py-2 font-medium">Market size, 2025</th>
                <th className="px-2 py-2 font-medium">Growth a year</th>
              </tr>
            </thead>
            <tbody>
              {MARKET.map((m) => (
                <tr key={m.cat} className="border-t border-ink/5">
                  <td className="px-2 py-3 font-semibold">{m.cat}</td>
                  <td className="whitespace-nowrap px-2 py-3">{m.size}</td>
                  <td className="px-2 py-3">
                    <span className="whitespace-nowrap">{m.growth}</span>
                    {m.note && <span className="ml-1 text-xs text-muted">({m.note})</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Source>{MARKET_SOURCE}</Source>
      </Card>

      <Card title="Which category first?" kicker="Score 1–3 per criterion, times its weight" icon={Scale} accent="lavender">
        <div className="-mx-1 overflow-x-auto">
          <table className="w-full min-w-[280px] text-sm">
            <thead>
              <tr className="text-left text-xs text-muted">
                <th className="px-2 py-2 font-medium">Criterion</th>
                <th className="hidden px-2 py-2 font-medium sm:table-cell">Weight</th>
                {CATS.map((c) => (
                  <th key={c} className="px-1 py-2 text-center font-medium sm:px-2">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CRITERIA.map((cr, i) => (
                <tr key={cr.name} className={`border-t border-ink/5 ${w[i] === 0 ? "text-muted" : ""}`}>
                  <td className="px-2 py-3">
                    {cr.name}
                    <div className="mt-1.5 sm:hidden">{slider(i)}</div>
                  </td>
                  <td className="hidden px-2 py-3 sm:table-cell">{slider(i)}</td>
                  {cr.scores.map((sc, ci) => (
                    <td key={ci} className="px-1 py-3 text-center sm:px-2">
                      {sc}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t-2 border-ink/10 font-bold">
                <td className="px-2 py-3">{isDefault ? "Total" : "Weighted total"}</td>
                <td className="hidden sm:table-cell" />
                {totals.map((t) => (
                  <td key={t.cat} className="px-1 py-3 text-center sm:px-2">
                    <span className={`inline-block min-w-8 rounded-full px-2 py-0.5 ${rankOf(t.total) === 1 ? "bg-mint" : ""}`}>{t.total}</span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-muted">Slide a weight: 0 = ignore, 1 = normal, 3 = matters most.</span>
          <button
            type="button"
            disabled={isDefault}
            onClick={() =>
              update((s) => {
                s.weights = Array(6).fill(1);
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-panel px-3 py-1.5 text-xs font-medium disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" /> All weights to 1
          </button>
        </div>
        <p className="mt-4 rounded-2xl bg-panel p-3 text-xs leading-relaxed text-muted">
          Scored on the midpoint of each range above. Size: 3 = over ₹50,000 Cr, 2 = ₹10,000–50,000 Cr, 1 = under ₹10,000 Cr. Growth: 3 =
          over 6%, 2 = 4–6%, 1 = under 4% a year. Margin scores are our assumption. Within women&apos;s activewear, our focus segment is city
          women who work out: ₹3,050–6,090 Cr a year.
        </p>
        <Source>{SOURCE}</Source>
      </Card>

      <Card title="Ranking" kicker={isDefault ? "Equal weights" : "With your weights"} icon={Trophy} accent="mint">
        <ol className="mb-4 space-y-2">
          {ranked.map((r) => (
            <li key={r.cat} className="flex items-center gap-3 rounded-2xl bg-panel px-4 py-3">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold ${r.cat === "Innerwear" ? "text-ink" : "text-white"}`}
                style={{ background: r.fill }}
              >
                {rankOf(r.total)}
              </span>
              <span className="flex-1 font-semibold">{r.cat}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide ${
                  r.cat === "Women" ? "bg-orange text-white" : r.cat === "Kids" ? "ring-1 ring-ink/40" : "bg-ink text-white"
                }`}
              >
                {DECISION[r.cat]}
              </span>
              <span className="font-bold">{r.total}</span>
            </li>
          ))}
        </ol>
        <div className="h-[170px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ranked} layout="vertical" margin={{ top: 0, right: 40, bottom: 0, left: 0 }}>
              <XAxis type="number" hide domain={[0, Math.max(1, top)]} />
              <YAxis type="category" dataKey="cat" width={80} tickLine={false} axisLine={false} tick={{ fill: "#304B7D", fontSize: 13 }} />
              <Bar dataKey="total" radius={[0, 10, 10, 0]} barSize={26} isAnimationActive={false}>
                {ranked.map((r) => (
                  <Cell key={r.cat} fill={r.fill} />
                ))}
                <LabelList dataKey="total" position="right" style={{ fill: "#304B7D", fontSize: 13, fontWeight: 600 }} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-3 text-sm">
          {top === 0
            ? "All weights are 0: nothing to rank."
            : leaders.length > 1
            ? `Tie at the top: ${leaders.map((l) => l.cat).join(" and ")}.`
            : `${leaders[0].cat} comes first with these weights.`}
        </p>
        <Source>{SOURCE}</Source>
      </Card>
    </div>
  );
}
