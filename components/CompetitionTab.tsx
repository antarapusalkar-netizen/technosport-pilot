"use client";

import { Compass, Ruler, IndianRupee, LayoutGrid, Eye } from "lucide-react";
import { Card, Source, PageHeader } from "./ui";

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
          <section key={r.brand} className="rounded-3xl bg-white p-5 ring-1 ring-ink/5">
            <h3 className="text-lg font-semibold">{r.brand}</h3>
            <div className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">{r.position}</div>
            <p className="mt-2 text-sm">{r.line}</p>
            <div className="mt-4 rounded-2xl bg-panel p-4">
              <div className="text-3xl font-black text-ink">{r.price}</div>
              <div className="text-sm">avg. price point</div>
            </div>
          </section>
        ))}
      </div>
      <p className="text-xs text-muted">{PRICE_NOTE}</p>
      <Source>{DECK}</Source>

      <Card title="The whitespace for TechnoSport" kicker="Where it can win" icon={Compass} accent="mint">
        <div className="grid gap-3 sm:grid-cols-2">
          {WHITESPACE.map((w) => {
            const Icon = w.icon;
            return (
              <div key={w.title} className="flex gap-3 rounded-2xl bg-mint/50 p-4 text-sm">
                <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <div>
                  <div className="font-semibold">{w.title}</div>
                  <div>{w.line}</div>
                </div>
              </div>
            );
          })}
        </div>
        <Source>{DECK}</Source>
      </Card>
    </div>
  );
}
