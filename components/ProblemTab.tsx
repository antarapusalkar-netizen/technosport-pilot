"use client";

import { Building2, TrendingUp, Quote } from "lucide-react";
import { Callout, Card, PageHeader, Source } from "./ui";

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
        <div className="font-display text-4xl font-extrabold text-orange">13–20%</div>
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
          <div className="inline-block rounded-lg bg-ink px-2 py-0.5 font-display text-2xl font-extrabold text-white">1.3K+</div>
          <div className="text-sm">reviews on the men&apos;s bestseller (Amazon)</div>
        </div>
        <div>
          <div className="inline-block bg-orange px-2 py-0.5 font-display text-2xl font-extrabold text-white">&lt;200</div>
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
    evidence: <div className="text-sm"><div className="mb-1 font-display text-xl font-extrabold">Fit. Sizing. Performance.</div>Women need confidence in how a product fits and performs before purchasing.</div>,
  },
];

function Stat({ big, small, tone = "bg-panel" }: { big: string; small: string; tone?: string }) {
  return (
    <div className={`rounded-2xl p-4 ${tone}`}>
      <div className={`font-display font-extrabold ${big.startsWith("₹") || big.includes("%") ? "text-orange" : "text-ink"} ${big.length > 9 ? "text-xl sm:text-2xl" : "whitespace-nowrap text-xl sm:text-3xl"}`}>{big}</div>
      <div className="text-sm">{small}</div>
    </div>
  );
}

function GapPanel({ g }: { g: Gap }) {
  return (
    <section className="relative flex flex-col overflow-hidden rounded-3xl bg-white p-5 pt-6 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-md sm:p-6 sm:pt-7"><div className="absolute inset-x-0 top-0 h-1.5 bg-orange" aria-hidden />
      <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">
        {g.n} - {g.tag}
      </span>
      <div className="mt-4 flex-1">{g.evidence}</div>
      <div className="mt-4 border-l-[3px] border-orange pl-3">
        <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">The gap</div>
        <p className="mt-0.5 text-sm">{g.gap}</p>
      </div>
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
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <Stat big="₹8,500–12,000 Cr" small="women's activewear market, 2025" />
            <Stat big="₹13,000–24,000 Cr" small="market by FY2030 (estimated range)" />
          </div>
          <p className="mt-3 border-l-[3px] border-orange pl-3 text-sm">
            <b className="font-display text-xl font-extrabold text-orange">~9–15%</b> implied market CAGR, 2025–FY2030.
          </p>
          <p className="mt-2 text-sm">
            Women&apos;s wear already contributes to the business; a growing market and low consumer awareness make it a stronger revenue driver to
            build.
          </p>
          <Source>{DECK}</Source>
        </Card>
      </div>

      <section className="rounded-3xl bg-ink p-5 text-white shadow-lg sm:p-6" style={{ backgroundImage: "radial-gradient(circle at 100% 0%, rgba(236,80,67,0.35), transparent 50%)" }}>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange">What our research found</div>
        <h3 className="mt-1 text-2xl font-extrabold">What we did.</h3>
        <p className="mb-4 text-sm text-white/80">76 surveys, 1 store visit, 10 shopper conversations, and an audit of ads, posts, marketplaces and quick commerce.</p>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="border-t border-white/25 pt-3 lg:border-t-0 lg:border-l lg:pl-4 lg:pt-0">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange">01 · Consumers</div>
            <div className="mt-1 font-display text-3xl font-extrabold text-white">12 of 16</div>
            <div className="text-sm">people who know TechnoSport see it as a men&apos;s-only brand.</div>
            <ul className="mt-2 space-y-0.5 text-xs text-white/70">
              <li>76 surveyed: 32 women, 44 men</li>
              <li>16 know the brand: 3 women, 13 men</li>
              <li>4 know it also sells women&apos;s, kids or innerwear (women&apos;s 3 · innerwear 1 · kids 0)</li>
            </ul>
            <p className="mt-2 text-[11px] text-white/60">{SURVEY}</p>
          </div>
          <div className="border-t border-white/25 pt-3 lg:border-t-0 lg:border-l lg:pl-4 lg:pt-0">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange">02 · The store floor</div>
            <div className="mt-1 font-display text-3xl font-extrabold text-white">8 of 10</div>
            <div className="text-sm">male shoppers said the women in their life don&apos;t choose TechnoSport for athleisure.</div>
            <div className="mt-2 space-y-1.5 text-xs">
              <p className="flex gap-1.5">
                <Quote className="h-3.5 w-3.5 shrink-0 text-orange" aria-hidden />
                <span>XS isn&apos;t available for women, and many women who come in ask for it. (Salesperson)</span>
              </p>
              <p className="flex gap-1.5">
                <Quote className="h-3.5 w-3.5 shrink-0 text-orange" aria-hidden />
                <span>Most of our footfall is men. (Store manager)</span>
              </p>
            </div>
            <p className="mt-2 text-[11px] text-white/60">{SURVEY}</p>
          </div>
          <div className="border-t border-white/25 pt-3 lg:border-t-0 lg:border-l lg:pl-4 lg:pt-0">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange">03 · Online presence</div>
            <ul className="mt-1 space-y-2 text-sm">
              <li>
                <b className="font-display text-lg font-extrabold text-orange">10 of 74</b> live Meta ads are for women&apos;s wear (4 kids&apos;, none innerwear).
              </li>
              <li>
                <b className="font-display text-lg font-extrabold text-orange">6 of 90</b> recent Instagram posts feature women&apos;s wear.
              </li>
              <li>
                <b className="font-display text-lg font-extrabold text-orange">13–20%</b> women&apos;s wear listed across five marketplaces.
              </li>
              <li>
                <b className="font-display text-lg font-extrabold text-orange">2 SKUs</b> found on quick commerce; one sold out.
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-white/60">Source: {DECK}</p>
      </section>

      <Funnel />

      <div className="grid items-stretch gap-4 lg:grid-cols-3">
        {GAPS.map((g) => (
          <GapPanel key={g.n} g={g} />
        ))}
      </div>
      <Callout label="What needs to change">Make the women&apos;s range easier to find, evaluate and trust before investing further.</Callout>
    </div>
  );
}

type FunnelRow = { big: string; text: string; survey?: boolean; note?: string; quote?: boolean };

const FUNNEL: { step: string; q: string; emoji: string; width: string; rows: FunnelRow[] }[] = [
  {
    step: "Awareness",
    q: "Do women know TechnoSport makes women's wear?",
    emoji: "👀",
    width: "100%",
    rows: [
      { big: "12 of 16", text: "people who know TechnoSport see it as a men's-only brand", survey: true },
      { big: "3 of 16", text: "respondents aware of TechnoSport's women's wear", survey: true },
      { big: "10 of 74", text: "live Meta ads are for women's wear" },
      { big: "6 of 90", text: "recent Instagram posts feature women's wear" },
      { big: "13–20%", text: "women's share of listings across five marketplaces" },
    ],
  },
  {
    step: "Consideration",
    q: "When they look, do they feel confident choosing it?",
    emoji: "🤔",
    width: "86%",
    rows: [
      { big: "8 of 10", text: "male shoppers said the women in their life don't choose TechnoSport for athleisure", note: "Early signal: 10 shopper conversations, 1 store" },
      { big: "1.3K+ vs <200", text: "reviews: men's bestseller vs most-reviewed women's SKU (Amazon)" },
      { big: "XS", text: "“XS isn't available for women, and many women who come in ask for it.” (Salesperson)", quote: true },
      { big: "Fit", text: "Women need size guidance, fit information, imagery and customer feedback before buying" },
    ],
  },
];

function Funnel() {
  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5 sm:p-6">
      <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">Where women drop off</div>
      <h3 className="mt-1 text-2xl font-extrabold">Awareness → Consideration</h3>
      <p className="mt-1 text-sm text-muted">Our research findings, grouped by the step where TechnoSport loses women shoppers.</p>
      <div className="mt-5 flex flex-col items-center gap-2">
        {FUNNEL.map((f, i) => (
          <div key={f.step} className="w-full" style={{ maxWidth: f.width }}>
            <div
              className="rounded-3xl p-4 text-white sm:p-5"
              style={{ background: i === 0 ? "linear-gradient(120deg,#EC5043,#C9372B)" : "linear-gradient(120deg,#A9261C,#1E1E1E)" }}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/20 text-xl" aria-hidden>{f.emoji}</span>
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-white/80">Step {i + 1}</div>
                  <div className="font-display text-xl font-extrabold">{f.step}</div>
                </div>
              </div>
              <p className="mt-2 text-sm text-white/90">{f.q}</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {f.rows.map((r) => (
                  <li key={r.big + r.text} className="rounded-2xl bg-white/10 p-3">
                    <div className="font-display text-lg font-extrabold">{r.big}</div>
                    <div className={`text-sm ${r.quote ? "italic" : ""}`}>{r.text}</div>
                    {(r.survey || r.note) && <div className="mt-1 text-[10px] text-white/70">{r.note ?? SURVEY}</div>}
                  </li>
                ))}
              </ul>
            </div>
            {i < FUNNEL.length - 1 && <div className="py-1 text-center text-2xl text-orange" aria-hidden>▼</div>}
          </div>
        ))}
      </div>
      <Source>{DECK}</Source>
    </section>
  );
}
