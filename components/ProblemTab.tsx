"use client";

import { Building2, MessagesSquare, TrendingUp, Quote } from "lucide-react";
import { Card, FixPill, PageHeader, Source } from "./ui";

// Everything on this tab is worded and numbered as in our Demo Day deck. Nothing new is invented here.
const DECK = "our Demo Day deck, 14 Dec 2026";
const SURVEY = "Early signal: small survey";

type Gap = { n: string; tag: string; gap: string; tone: "blue" | "peach"; evidence: React.ReactNode };

const GAPS: Gap[] = [
  {
    n: "01",
    tag: "Findability",
    gap: "Limited visibility of the women's range.",
    tone: "blue",
    evidence: (
      <div>
        <div className="text-3xl font-black text-ink">13–20%</div>
        <div className="text-sm">Women&apos;s share of listings across key marketplaces.</div>
      </div>
    ),
  },
  {
    n: "02",
    tag: "Social proof",
    gap: "A significant imbalance in customer reviews and social proof.",
    tone: "peach",
    evidence: (
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="text-2xl font-black text-ink">1.3K+</div>
          <div className="text-sm">reviews on the men&apos;s bestseller (Amazon)</div>
        </div>
        <div>
          <div className="text-2xl font-black text-orange-ink">&lt;200</div>
          <div className="text-sm">reviews on the most-reviewed women&apos;s SKU (Amazon)</div>
        </div>
      </div>
    ),
  },
  {
    n: "03",
    tag: "Product confidence",
    gap: "Need stronger size guidance, fit information, imagery and customer feedback.",
    tone: "blue",
    evidence: <div className="text-sm">Women need confidence in how a product fits and performs before purchasing.</div>,
  },
];

function Stat({ big, small, tone = "bg-panel" }: { big: string; small: string; tone?: string }) {
  return (
    <div className={`rounded-2xl p-4 ${tone}`}>
      <div className={`font-black text-ink ${big.length > 9 ? "text-lg sm:text-xl xl:text-2xl" : "whitespace-nowrap text-xl sm:text-3xl"}`}>{big}</div>
      <div className="text-sm">{small}</div>
    </div>
  );
}

function GapPanel({ g }: { g: Gap }) {
  const blue = g.tone === "blue";
  return (
    <section className={`flex flex-col rounded-[22px] p-5 sm:p-6 ${blue ? "bg-panel" : "bg-sand"}`}>
      <span
        className={`self-start rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white ${
          blue ? "bg-navy" : "bg-orange"
        }`}
      >
        {g.n} · {g.tag}
      </span>
      <div className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">The gap</div>
      <h3 className="mt-1 text-lg font-extrabold leading-snug text-ink">{g.gap}</h3>
      <div className="mt-4 rounded-2xl bg-white/70 p-4">{g.evidence}</div>
      <Source>{DECK}</Source>
    </section>
  );
}

export default function ProblemTab() {
  return (
    <div className="space-y-6">
      <PageHeader
        kicker="The problem"
        title="Where is TechnoSport lacking?"
        hand="Women can't easily find the range, evaluate the products or feel confident buying them."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="TechnoSport today" kicker="The business" icon={Building2} accent="lavender">
          <div className="grid grid-cols-2 gap-3">
            <Stat big="₹600 Cr" small="FY26 revenue" />
            <Stat big="₹1,000 Cr" small="FY27 revenue target" />
            <Stat big="100" small="exclusive brand outlets" />
            <Stat big="20,000+" small="general trade retailers" />
          </div>
          <ul className="mt-3 space-y-1 text-sm">
            <li>• Established 2007, yarn to garment.</li>
            <li>• General trade contributes ~70% of revenue. 100 EBOs and ~25 TechnoExpress stores.</li>
            <li>• Established men&apos;s activewear business; expanding into women&apos;s, kids&apos; activewear and innerwear.</li>
          </ul>
          <Source>{DECK}</Source>
        </Card>

        <Card title="Market opportunity" kicker="Today and growth ahead" icon={TrendingUp} accent="peach">
          <div className="grid grid-cols-2 gap-3">
            <Stat big="10–12%" small="women's share of TechnoSport sales (second-largest category last year)" tone="bg-sand" />
            <Stat big="3 / 16" small="respondents aware of TechnoSport's women's wear" tone="bg-sand" />
          </div>
          <p className="mt-1 text-[11px] text-muted">3 / 16: {SURVEY}</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Stat big="₹8,500–12,000 Cr" small="women's activewear market, 2025" />
            <Stat big="₹13,000–24,000 Cr" small="market by FY2030 (estimated range)" />
          </div>
          <p className="mt-3 text-sm">
            <b>~9–15%</b> implied market CAGR, 2025–FY2030. Women&apos;s wear already contributes to the business; a growing market and low
            consumer awareness make it a stronger revenue driver to build.
          </p>
          <Source>{DECK}</Source>
        </Card>
      </div>

      <Card title="What our research found" kicker="76 surveys, 1 store visit, 10 shopper conversations, plus an audit" icon={MessagesSquare} accent="lavender">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl bg-panel p-4">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">01 · Consumers</div>
            <div className="mt-1 text-3xl font-black text-ink">12 of 16</div>
            <div className="text-sm">people who know TechnoSport see it as a men&apos;s-only brand.</div>
            <ul className="mt-2 space-y-0.5 text-xs text-muted">
              <li>76 surveyed: 32 women, 44 men</li>
              <li>16 know the brand: 3 women, 13 men</li>
              <li>4 know it also sells women&apos;s, kids or innerwear (women&apos;s 3 · innerwear 1 · kids 0)</li>
            </ul>
            <p className="mt-2 text-[11px] text-muted">{SURVEY}</p>
          </div>
          <div className="rounded-2xl bg-panel p-4">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">02 · The store floor</div>
            <div className="mt-1 text-3xl font-black text-ink">8 of 10</div>
            <div className="text-sm">male shoppers said the women in their life don&apos;t choose TechnoSport for athleisure.</div>
            <div className="mt-2 space-y-1.5 text-xs">
              <p className="flex gap-1.5">
                <Quote className="h-3.5 w-3.5 shrink-0 text-orange-ink" aria-hidden />
                <span>XS isn&apos;t available for women, and many women who come in ask for it. (Salesperson)</span>
              </p>
              <p className="flex gap-1.5">
                <Quote className="h-3.5 w-3.5 shrink-0 text-orange-ink" aria-hidden />
                <span>Most of our footfall is men. (Store manager)</span>
              </p>
            </div>
            <p className="mt-2 text-[11px] text-muted">{SURVEY}</p>
          </div>
          <div className="rounded-2xl bg-panel p-4">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">03 · Online presence</div>
            <ul className="mt-1 space-y-2 text-sm">
              <li>
                <b className="text-lg font-black">10 of 74</b> live Meta ads are for women&apos;s wear (4 kids&apos;, none innerwear).
              </li>
              <li>
                <b className="text-lg font-black">6 of 90</b> recent Instagram posts feature women&apos;s wear.
              </li>
              <li>
                <b className="text-lg font-black">13–20%</b> women&apos;s wear listed across five marketplaces.
              </li>
              <li>
                <b className="text-lg font-black">2 SKUs</b> found on quick commerce; one sold out.
              </li>
            </ul>
          </div>
        </div>
        <Source>{DECK}</Source>
      </Card>

      <div className="grid items-stretch gap-4 lg:grid-cols-3">
        {GAPS.map((g) => (
          <GapPanel key={g.n} g={g} />
        ))}
      </div>
      <div className="text-center">
        <FixPill>What needs to change: make the women&apos;s range easier to find, evaluate and trust before investing further.</FixPill>
      </div>
    </div>
  );
}
