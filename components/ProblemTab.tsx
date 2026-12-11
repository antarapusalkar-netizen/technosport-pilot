"use client";

import { Store, Shirt } from "lucide-react";
import { Card, FixPill, PageHeader, Source } from "./ui";
import { AUDIT, AUDIT_SOURCE } from "@/lib/rangeData";
import { STORE_SOURCE } from "@/lib/storeData";

const PLAN = "our pilot plan, MESA project, Dec 2026";

type Lever = { lever: string; fix: string; when: string; test?: string };

// Sorted from the steps already in the 90-Day Strategy tab. Nothing new is invented here.
const AWARENESS: Lever[] = [
  { lever: "Be seen where women already shop", fix: "Set up women's racks and size guides at the hero retailers", when: "Phase 2 · Days 31–60", test: "Hero retailers" },
  { lever: "Pick where the test runs", fix: "Pick 3–5 own stores and 10–15 hero retailers", when: "Phase 1 · Days 1–30" },
  { lever: "Show up on every channel", fix: "Sell online, in stores and at the hero retailers", when: "Phase 3 · Days 61–90" },
];

const CONSIDERATION: Lever[] = [
  { lever: "Fit confidence online", fix: "Add measurements and a size guide to the top women's product pages", when: "Phase 1 · Days 1–30", test: "Fit info" },
  { lever: "A size that fits smaller women", fix: "Make the XS batch, only if the Day-30 XS signals pass", when: "Day-30 gate → Phase 2", test: "XS" },
  { lever: "Styles women ask for", fix: "Make the new-style batch, only if the survey and sales show missing styles", when: "Day-30 gate → Phase 2", test: "New styles" },
  { lever: "Fit help in store", fix: "Train fit-check staff in the pilot stores", when: "Phase 2 · Days 31–60", test: "Store fit checks" },
  { lever: "Less risk if the size is wrong", fix: "Start free size exchange on pieces above ₹999", when: "Phase 2 · Days 31–60", test: "Exchanges" },
];

function LeverPanel({
  n,
  tag,
  question,
  items,
  tone,
}: {
  n: number;
  tag: string;
  question: string;
  items: Lever[];
  tone: "blue" | "peach";
}) {
  const blue = tone === "blue";
  return (
    <section className={`rounded-[22px] p-5 sm:p-6 ${blue ? "bg-panel" : "bg-sand"}`}>
      <span
        className={`inline-block rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white ${
          blue ? "bg-navy" : "bg-orange"
        }`}
      >
        Lever {n} · {tag}
      </span>
      <h3 className="mt-3 text-xl font-extrabold leading-snug text-ink">{question}</h3>
      <ol className="mt-4 space-y-4">
        {items.map((l) => (
          <li key={l.lever}>
            <div className="font-bold text-ink">{l.lever}</div>
            <div className="mt-1.5">
              <FixPill>{l.fix}</FixPill>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] font-semibold">
              <span className="rounded-full bg-white/70 px-2 py-0.5 text-muted">{l.when}</span>
              {l.test && <span className="rounded-full bg-white px-2 py-0.5 text-ink ring-1 ring-ink/10">Day-90 test: {l.test}</span>}
            </div>
          </li>
        ))}
      </ol>
      <Source>{PLAN}</Source>
    </section>
  );
}

export default function ProblemTab() {
  return (
    <div className="space-y-6">
      <PageHeader
        kicker="The problem: two levers"
        title="Low awareness, weak consideration: why women skip TechnoSport"
        hand="spoiler: it's not the price"
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="TechnoSport today" kicker="Where it sells" icon={Store} accent="lavender">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-panel p-4">
              <div className="text-3xl font-black text-ink">91</div>
              <div className="text-sm">exclusive stores in 60 cities</div>
            </div>
            <div className="rounded-2xl bg-panel p-4">
              <div className="text-3xl font-black text-ink">31</div>
              <div className="text-sm">TechnoExpress stores in 28 cities</div>
            </div>
          </div>
          <Source>{STORE_SOURCE}</Source>
          <p className="mt-3 text-sm">Sells men&apos;s, women&apos;s and kids&apos; wear, online and in stores.</p>
          <Source>technosport.in menu, read 11 Dec 2026</Source>
        </Card>

        <Card title="The women's range" kicker="What it sells for women" icon={Shirt} accent="peach">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-sand p-4">
              <div className="text-3xl font-black text-ink">{AUDIT.listings}</div>
              <div className="text-sm">women&apos;s listings</div>
            </div>
            <div className="rounded-2xl bg-sand p-4">
              <div className="whitespace-nowrap text-xl font-black text-ink sm:text-3xl">
                ₹{AUDIT.priceMin}–{AUDIT.priceMax.toLocaleString("en-IN")}
              </div>
              <div className="text-sm">price range</div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5 text-xs font-semibold">
            {AUDIT.byType.map((t) => (
              <span key={t.type} className="rounded-full bg-panel px-2.5 py-1">
                {t.type} {t.count}
              </span>
            ))}
            <span className="rounded-full bg-orange px-2.5 py-1 text-white">Sizes {AUDIT.sizes}</span>
          </div>
          <Source>{AUDIT_SOURCE}</Source>
        </Card>
      </div>

      <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <LeverPanel n={1} tag="Awareness" question="Do women know TechnoSport sells women's activewear?" items={AWARENESS} tone="blue" />
        <div className="flex items-center justify-center font-black text-orange" aria-hidden>
          <span className="text-4xl">+</span>
        </div>
        <LeverPanel
          n={2}
          tag="Consideration"
          question="When they shop, do they put TechnoSport on their shortlist?"
          items={CONSIDERATION}
          tone="peach"
        />
      </div>
      <p className="text-center font-hand text-xl text-orange-ink">Each fix is a step in the 90-day plan; the tag shows the test that measures it.</p>
    </div>
  );
}
