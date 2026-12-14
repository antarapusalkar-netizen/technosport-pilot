"use client";

import { Ruler, IndianRupee, LayoutGrid, Eye } from "lucide-react";
import { Source, PageHeader } from "./ui";

// Worded and numbered as in our Demo Day deck (14 Dec 2026).
const DECK = "our Demo Day deck, 14 Dec 2026";
const PRICE_NOTE =
  "Indicative average prices based on sampled women's activewear listings across tops, tights/leggings and sports bras. Rounded selling price estimates.";

const RIVALS = [
  { brand: "HRX", position: "Lifestyle + Performance", line: "Versatile activewear for workouts and everyday wear.", price: "~₹480" },
  { brand: "Decathlon", position: "Function + Value", line: "Activity-specific products with functional options.", price: "₹900" },
  { brand: "Cultsport", position: "Fitness + Contemporary style", line: "Fitness-led products with modern silhouettes.", price: "₹850" },
];

const WHITESPACE = [
  { icon: Ruler, title: "Better women's fit", line: "Sizing, comfort and consistency." },
  { icon: IndianRupee, title: "Performance at accessible prices", line: "Functionality without a premium price barrier." },
  { icon: LayoutGrid, title: "Relevant product assortment", line: "For workouts and everyday movement." },
  { icon: Eye, title: "Stronger women's visibility", line: "Across communication and retail." },
];

export default function CompetitionTab() {
  return (
    <div className="space-y-5">
      <PageHeader
        kicker="Competitive landscape"
        title="Three relevant competitors. Three distinct positions."
        hand="Identifying where TechnoSport can win"
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {RIVALS.map((r) => (
          <section key={r.brand} className="relative overflow-hidden rounded-3xl bg-white p-5 pt-6 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-md"><div className="absolute inset-x-0 top-0 h-1.5 bg-ink" aria-hidden />
            <h3 className="text-lg font-extrabold uppercase">{r.brand}</h3>
            <div className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">{r.position}</div>
            <p className="mt-2 text-sm">{r.line}</p>
            <div className="mt-4 flex items-baseline gap-2">
              <div className="font-display text-3xl font-extrabold text-ink">{r.price}</div>
              <div className="text-xs text-muted">avg. price point</div>
            </div>
          </section>
        ))}
      </div>
      <p className="text-xs text-muted">{PRICE_NOTE}</p>
      <Source>{DECK}</Source>

      <section className="rounded-3xl bg-ink p-5 text-white shadow-lg sm:p-6" style={{ backgroundImage: "radial-gradient(circle at 100% 0%, rgba(236,80,67,0.35), transparent 50%)" }}>
        <div className="mb-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange">The whitespace for TechnoSport</div>
        <div className="grid gap-4 sm:grid-cols-2">
          {WHITESPACE.map((w) => {
            const Icon = w.icon;
            return (
              <div key={w.title} className="flex gap-3 text-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <div className="font-bold">{w.title}</div>
                  <div className="text-white/80">{w.line}</div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-[11px] text-white/60">Source: {DECK}</p>
      </section>
    </div>
  );
}
