"use client";

import { useState } from "react";
import { Ruler, Sparkles, Info, ExternalLink, Heart } from "lucide-react";
import { Card, Source, inputClass, PageHeader } from "./ui";
import { useStore } from "@/lib/store";
import { HM_CHART, HM_SOURCE, HM_URL_LEGGINGS, HM_URL_TOPS, TS_CHART, TS_NOTE, TS_SOURCE, TS_URL, findSize, type Range } from "@/lib/sizeData";

const fmt = ([a, b]: Range) => `${a}–${b}`;
const LABEL = { bust: "Bust", waist: "Waist", hip: "Hip" } as const;

export default function SizeCardTab() {
  const { state } = useStore();
  const xsTicked = state.strategy.xs.filter(Boolean).length;
  const xsPass = xsTicked >= 2;

  // Body measurements stay on screen only; they are never saved or exported.
  const [m, setM] = useState({ bust: "", waist: "", hip: "" });
  const nums = Object.fromEntries(
    Object.entries(m).map(([k, v]) => {
      const n = Number(v.replace(",", "."));
      return [k, v.trim() !== "" && Number.isFinite(n) ? n : undefined];
    })
  ) as { bust?: number; waist?: number; hip?: number };
  const bad = Object.entries(nums).filter(([, v]) => v !== undefined && (v < 40 || v > 200)).map(([k]) => LABEL[k as keyof typeof LABEL]);
  const result = bad.length ? null : findSize(nums);
  const xsBest = result?.sizes.includes("XS");

  return (
    <div className="space-y-5">
      <PageHeader kicker="The fit gap" title="Help women judge the fit" />
      <div className="grid gap-5 lg:grid-cols-2">
        {/* H&M benchmark */}
        <Card title="Concept size card (benchmark: H&M)" kicker="Body measurements, cm" icon={Ruler} accent="lavender">
          <div className="-mx-1 overflow-x-auto">
            <table className="w-full min-w-[300px] text-sm">
              <thead>
                <tr className="text-left text-xs text-muted">
                  <th className="px-2 py-2 font-medium">Size</th>
                  <th className="px-2 py-2 font-medium">Bust</th>
                  <th className="px-2 py-2 font-medium">Waist</th>
                  <th className="px-2 py-2 font-medium">Hip</th>
                </tr>
              </thead>
              <tbody>
                {HM_CHART.map((r) => {
                  const xs = r.size === "XS";
                  const hit = result?.sizes.includes(r.size);
                  return (
                    <tr key={r.size} className={`${xs ? "bg-peach" : "border-t border-ink/5"} ${hit ? "outline outline-2 -outline-offset-2 outline-[#E18D3D]" : ""}`}>
                      <td className="rounded-l-xl px-2 py-2.5 font-semibold">{r.size}</td>
                      <td className="px-2 py-2.5">{fmt(r.bust)}</td>
                      <td className="px-2 py-2.5">{fmt(r.waist)}</td>
                      <td className="rounded-r-xl px-2 py-2.5">{fmt(r.hip)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-3 rounded-2xl bg-peach/50 p-3 text-sm">
            <b>XS (peach row): Proposed: only if the day-30 XS signals pass.</b>
            <div className="mt-1 text-xs text-muted">
              Right now in Tab 1: {xsTicked} of 4 XS signals ticked, {xsPass ? "XS passes the gate." : "XS does not pass yet."}
            </div>
          </div>
          <p className="mt-3 text-xs text-muted">
            H&amp;M labels bust as &ldquo;chest&rdquo; and hip as &ldquo;low hip&rdquo;. Waist and hip are the same in H&amp;M&apos;s leggings guide.
          </p>
          <Source>
            {HM_SOURCE} ·{" "}
            <a className="underline" href={HM_URL_TOPS} target="_blank" rel="noreferrer">
              tops guide
            </a>{" "}
            ·{" "}
            <a className="underline" href={HM_URL_LEGGINGS} target="_blank" rel="noreferrer">
              leggings guide
            </a>
          </Source>
        </Card>

        {/* TechnoSport today */}
        <Card title="TechnoSport today: women's tights" kicker="Garment measurements, cm" icon={Info} accent="peach">
          <div className="mb-3 inline-flex rounded-full bg-panel px-3 py-1 text-xs font-medium">Range: S to XXL, no XS</div>
          <Source>our website audit, technosport.in, 18 Nov 2026</Source>
          <div className="-mx-1 mt-3 overflow-x-auto">
            <table className="w-full min-w-[290px] text-sm">
              <thead>
                <tr className="text-left text-xs text-muted">
                  <th className="px-2 py-2 font-medium">Size</th>
                  <th className="px-2 py-2 font-medium">Waist</th>
                  <th className="px-2 py-2 font-medium">Hip</th>
                  <th className="px-2 py-2 font-medium">Inseam</th>
                  <th className="px-2 py-2 font-medium">Length</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-ink/5 text-muted">
                  <td className="px-2 py-2.5 font-semibold">XS</td>
                  <td className="px-2 py-2.5" colSpan={4}>
                    Not made
                  </td>
                </tr>
                {TS_CHART.map((r) => (
                  <tr key={r.size} className="border-t border-ink/5">
                    <td className="px-2 py-2.5 font-semibold">{r.size}</td>
                    <td className="px-2 py-2.5">{r.waist}</td>
                    <td className="px-2 py-2.5">{r.hip}</td>
                    <td className="px-2 py-2.5">{r.inseam}</td>
                    <td className="px-2 py-2.5">{r.outlength}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 rounded-2xl bg-coral/30 p-3 text-xs">
            Not directly comparable with H&amp;M: TechnoSport measures the garment laid flat (unstretched); H&amp;M lists body
            measurements. No bust measurement on this chart.
          </p>
          <p className="mt-2 text-xs text-muted">The same product page says: &ldquo;{TS_NOTE}&rdquo;</p>
          <Source>
            <a className="underline" href={TS_URL} target="_blank" rel="noreferrer">
              {TS_SOURCE} <ExternalLink className="inline h-3 w-3" />
            </a>
          </Source>
        </Card>
      </div>

      {/* Quiz */}
      <Card title="Find my size" kicker="Concept, based on H&M's chart" icon={Sparkles} accent="mint">
        <p className="mb-4 text-sm text-muted">Enter your body measurements in cm. Any one is enough; all three is best. Nothing you type here is saved.</p>
        <div className="grid grid-cols-3 gap-3">
          {(["bust", "waist", "hip"] as const).map((k) => (
            <label key={k} className="block text-xs font-medium text-muted">
              {LABEL[k]} (cm)
              <input
                inputMode="decimal"
                className={`${inputClass} mt-1`}
                value={m[k]}
                placeholder="cm"
                onChange={(e) => setM((s) => ({ ...s, [k]: e.target.value }))}
              />
            </label>
          ))}
        </div>

        <div className="mt-4" aria-live="polite">
          {bad.length > 0 && (
            <p className="rounded-2xl bg-coral/40 p-4 text-sm">Please check {bad.join(", ")}: enter centimetres between 40 and 200.</p>
          )}
          {result && (
            <div className={`rounded-3xl p-5 ${xsBest ? "bg-peach" : "bg-mint"}`}>
              <div className="text-xs text-muted">Closest size on the benchmark chart</div>
              <div className="mt-1 text-3xl font-black tracking-tight">
                {result.sizes.join(" or ")}
              </div>
              {result.sizes.length > 1 && <div className="text-sm">You are on the line between sizes.</div>}
              {!result.exact && (
                <div className="text-sm">
                  {result.perMeasure.some((p) => p.below || p.above)
                    ? "Outside the XS–XL range on this chart; this is the nearest size shown."
                    : new Set(result.perMeasure.flatMap((p) => p.sizes)).size > 1
                    ? "Your measurements point to different sizes; this is the nearest overall."
                    : "Your measurements sit between sizes; this is the nearest match."}
                </div>
              )}
              <ul className="mt-3 space-y-1 text-sm">
                {result.perMeasure.map((p) => (
                  <li key={p.key}>
                    {LABEL[p.key]} {p.value} cm:{" "}
                    {p.sizes.length
                      ? `fits ${p.sizes.join(" / ")}`
                      : p.below
                      ? "smaller than XS on this chart"
                      : p.above
                      ? "larger than XL on this chart"
                      : "between sizes"}
                  </li>
                ))}
              </ul>
              {xsBest && (
                <p className="mt-4 flex items-start gap-2 rounded-2xl bg-white/70 p-3 text-sm">
                  <Heart className="mt-0.5 h-4 w-4 shrink-0" />
                  TechnoSport doesn&apos;t make this size yet: this is the gap we&apos;re testing.
                </p>
              )}
            </div>
          )}
        </div>
        <Source>{HM_SOURCE}. Concept tool, not TechnoSport&apos;s fit advice.</Source>
      </Card>
    </div>
  );
}
