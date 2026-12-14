"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, RotateCcw, X, Download, MessageCircle, Phone, Factory, ShoppingBag, Star, Table2, FlaskConical } from "lucide-react";
import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  DEMO_LABEL,
  DEMO_RATING,
  DEMO_SKUS,
  DEMO_STORES,
  PHASES,
  RAW,
  STOCK_PER_SKU,
  THRESHOLD_PCT,
  RATING_MIN,
  demoCounters,
  demoDecision,
  phaseAt,
  rawCsv,
  sellThrough,
  soldBy,
} from "@/lib/demoData";
import { PLAN_SRC } from "@/lib/plan";
import { confetti } from "@/lib/confetti";

const SKU_COLORS = ["#EC5043", "#1E1E1E", "#F4A09A"];
const fmt = (n: number) => n.toLocaleString("en-IN");

function Tile({ icon: Icon, label, value, sub, color }: { icon: typeof Star; label: string; value: string; sub: string; color: string }) {
  return (
    <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-ink/5">
      <div className="flex items-center gap-2 text-xs font-semibold text-muted">
        <span className="flex h-6 w-6 items-center justify-center rounded-full text-white" style={{ background: color }}>
          <Icon className="h-3.5 w-3.5" aria-hidden />
        </span>
        {label}
      </div>
      <div className="mt-1 font-display text-2xl font-extrabold tabular-nums">{value}</div>
      <p className="text-[10px] leading-tight text-muted">{sub}</p>
    </div>
  );
}

/** Plays the 180-day plan with assumed data. Calls onDay so the checklists below can follow along. */
export default function DemoPlayer({ day, onDay, onExit }: { day: number; onDay: (d: number) => void; onExit: () => void }) {
  const [playing, setPlaying] = useState(true);
  const lastPhase = useRef(phaseAt(day).n);

  useEffect(() => {
    if (!playing) return;
    if (day >= 180) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => onDay(Math.min(180, day + 1)), 110);
    return () => window.clearTimeout(t);
  }, [playing, day, onDay]);

  useEffect(() => {
    const n = phaseAt(day).n;
    if (n !== lastPhase.current || day === 180) {
      if (n > lastPhase.current || day === 180) confetti();
      lastPhase.current = n;
    }
  }, [day]);

  const phase = phaseAt(day);
  const k = demoCounters(day);
  const chart = useMemo(() => {
    const pts = [];
    for (let d = 90; d <= 180; d += 5) {
      const p: Record<string, number | null> = { day: d };
      DEMO_SKUS.forEach((s, i) => (p[s] = d <= Math.max(day, 90) ? Math.round(sellThrough(i, d)) : null));
      pts.push(p);
    }
    return pts;
  }, [day]);
  const rows = RAW.filter((r) => r.toDay <= day);
  const done = day >= 180;

  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([rawCsv()], { type: "text/csv" }));
    a.download = "technosport-demo-raw-data-ASSUMED.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <section id="demo" className="scroll-mt-20 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-ink/5" aria-label="180-day demo">
      {/* Day header */}
      <div className="relative p-5 text-white sm:p-6" style={{ background: `linear-gradient(120deg, ${phase.color}, #7A1A12 75%, #1E1E1E)` }}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden /> Demo · {DEMO_LABEL}
            </div>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-display text-5xl font-black tabular-nums sm:text-6xl">Day {day}</span>
              <span className="text-sm font-semibold text-white/80">of 180</span>
            </div>
            <div className="mt-1 text-base font-bold sm:text-lg">
              Phase {phase.n} · {phase.title}
            </div>
          </div>
          <button onClick={onExit} className="rounded-full bg-white/15 p-2 transition hover:bg-white/30" aria-label="Close the demo">
            <X className="h-4 w-4" />
          </button>
        </div>

        <input
          type="range"
          min={0}
          max={180}
          value={day}
          onChange={(e) => {
            setPlaying(false);
            onDay(Number(e.target.value));
          }}
          aria-label="Demo day"
          className="mt-4 w-full accent-white"
        />
        <div className="mt-1 grid grid-cols-4 gap-1 text-[10px] font-semibold sm:text-xs">
          {PHASES.map((p) => (
            <button
              key={p.n}
              onClick={() => {
                setPlaying(false);
                onDay(p.to);
              }}
              className={`rounded-full px-2 py-1 transition ${phase.n === p.n ? "bg-white text-ink" : day > p.to ? "bg-white/30" : "bg-white/10 text-white/70"}`}
            >
              P{p.n} · Day {p.to}
            </button>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => {
              if (done) onDay(0);
              setPlaying((p) => (done ? true : !p));
            }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow transition hover:scale-[1.03]"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playing ? "Pause" : done ? "Play again" : "Play"}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              onDay(0);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold transition hover:bg-white/30"
          >
            <RotateCcw className="h-4 w-4" /> Restart
          </button>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {/* Counters */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <Tile icon={MessageCircle} label="Survey replies" value={fmt(k.survey)} sub={DEMO_LABEL} color={PHASES[0].color} />
          <Tile icon={Phone} label="CX calls" value={fmt(k.calls)} sub={DEMO_LABEL} color={PHASES[0].color} />
          <Tile icon={Factory} label="Units made" value={fmt(k.made)} sub={`7,500 target: ${PLAN_SRC}. Timing assumed.`} color={PHASES[1].color} />
          <Tile icon={ShoppingBag} label="Units sold" value={fmt(k.sold)} sub={DEMO_LABEL} color={PHASES[2].color} />
          <Tile icon={Star} label="Reviews" value={fmt(k.reviews)} sub={DEMO_LABEL} color={PHASES[3].color} />
        </div>

        {/* Sell-through chart */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-extrabold">Sell-through by SKU</h3>
            <span className="text-xs text-muted">
              % of {fmt(STOCK_PER_SKU)} units per SKU (500 × 5 EBOs) · dashed line = assumed {THRESHOLD_PCT}% scale bar
            </span>
          </div>
          <div className="mt-2 h-56 rounded-2xl bg-panel p-2 sm:h-64">
            {day < 91 ? (
              <div className="flex h-full items-center justify-center text-center text-sm text-muted">
                Sales start on Day 91, when the products launch in the five EBOs.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chart} margin={{ top: 10, right: 12, bottom: 0, left: -18 }}>
                  <CartesianGrid stroke="#E6E5E2" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} tickFormatter={(d) => `D${d}`} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                  <Tooltip formatter={(v) => `${v}%`} labelFormatter={(d) => `Day ${d}`} />
                  <ReferenceLine y={THRESHOLD_PCT} stroke="#1E1E1E" strokeDasharray="5 4" />
                  {DEMO_SKUS.map((s, i) => (
                    <Line key={s} dataKey={s} stroke={SKU_COLORS[i]} strokeWidth={3} dot={false} isAnimationActive={false} connectNulls={false} />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
          <p className="mt-1 text-[11px] text-muted">Source: {DEMO_LABEL}</p>
        </div>

        {/* SKU cards */}
        <div className="grid gap-3 sm:grid-cols-3">
          {DEMO_SKUS.map((s, i) => {
            const st = Math.round(sellThrough(i, day));
            const dec = done ? demoDecision(i) : null;
            return (
              <div
                key={s}
                className={`rounded-2xl p-4 ring-2 transition ${dec === "scale" ? "bg-[#FFF1EE] ring-orange" : dec === "stop" ? "bg-panel ring-ink/20" : "bg-white ring-ink/5"}`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-display font-extrabold">
                    <span className="h-3 w-3 rounded-full" style={{ background: SKU_COLORS[i] }} /> {s}
                  </span>
                  {dec && (
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold text-white ${dec === "scale" ? "bg-orange" : "bg-ink"}`}>
                      {dec === "scale" ? "Scale 🚀" : "Discontinue"}
                    </span>
                  )}
                </div>
                <div className="mt-2 font-display text-3xl font-black tabular-nums">{st}%</div>
                <div className="text-xs text-muted">
                  sold · {fmt(soldBy(i, day))} of {fmt(STOCK_PER_SKU)} units
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink/10">
                  <div className="h-full rounded-full transition-all" style={{ width: `${st}%`, background: SKU_COLORS[i] }} />
                </div>
                {day >= 120 && (
                  <div className="mt-2 text-xs">
                    Rating <b>{DEMO_RATING[i].toFixed(1)}</b> / 5
                  </div>
                )}
                <p className="mt-1 text-[10px] text-muted">{DEMO_LABEL}</p>
              </div>
            );
          })}
        </div>

        {done && (
          <div className="rounded-2xl bg-ink p-4 text-sm text-white">
            <b className="text-orange">Demo decision rule (assumed): </b>
            scale a SKU if it sells at least {THRESHOLD_PCT}% of its stock and keeps a rating of {RATING_MIN.toFixed(1)} or more. In the real pilot, set these
            thresholds before launch, as the deck says.
          </div>
        )}

        {/* Raw data */}
        <details className="group rounded-2xl bg-panel p-4">
          <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 text-sm font-bold">
            <span className="flex items-center gap-2">
              <Table2 className="h-4 w-4" aria-hidden /> See the assumed raw data ({rows.length} of {RAW.length} rows so far)
            </span>
            <span className="text-xs font-semibold text-muted group-open:hidden">Click to open</span>
          </summary>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-muted">
              Units sold per SKU, per store, per 10-day block. {DEMO_STORES.length} EBOs × {DEMO_SKUS.length} SKUs. {DEMO_LABEL}.
            </p>
            <button onClick={download} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold ring-1 ring-ink/15 hover:bg-white/70">
              <Download className="h-3.5 w-3.5" /> Download CSV
            </button>
          </div>
          {rows.length === 0 ? (
            <p className="mt-3 text-sm text-muted">No sales yet. The first block (Days 91–100) appears on Day 100.</p>
          ) : (
            <div className="mt-3 max-h-72 overflow-auto rounded-xl bg-white">
              <table className="w-full text-left text-xs tabular-nums">
                <thead className="sticky top-0 bg-white text-muted">
                  <tr>
                    <th className="px-3 py-2">Days</th>
                    <th className="px-3 py-2">SKU</th>
                    <th className="px-3 py-2">Store</th>
                    <th className="px-3 py-2 text-right">Units sold</th>
                  </tr>
                </thead>
                <tbody>
                  {[...rows].reverse().map((r) => (
                    <tr key={`${r.toDay}-${r.sku}-${r.store}`} className="border-t border-ink/5">
                      <td className="px-3 py-1.5">
                        {r.fromDay}–{r.toDay}
                      </td>
                      <td className="px-3 py-1.5">{r.sku}</td>
                      <td className="px-3 py-1.5">{r.store}</td>
                      <td className="px-3 py-1.5 text-right font-semibold">{r.units}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </details>
      </div>
    </section>
  );
}
