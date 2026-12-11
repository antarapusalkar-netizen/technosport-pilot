"use client";

import { Store, Shirt, Megaphone, ListChecks, ArrowRight, Eye, Heart } from "lucide-react";
import { Card, Source } from "./ui";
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
  { lever: "Less risk if the size is wrong", fix: "Start free size exchange on pieces above Rs 999", when: "Phase 2 · Days 31–60", test: "Exchanges" },
];

function LeverList({ items, tone }: { items: Lever[]; tone: string }) {
  return (
    <ol className="space-y-3">
      {items.map((l, i) => (
        <li key={l.lever} className="rounded-2xl bg-bg p-4">
          <div className="flex items-start gap-3">
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${tone}`}>{i + 1}</span>
            <div className="min-w-0">
              <div className="font-semibold">{l.lever}</div>
              <div className="mt-1 flex items-start gap-1.5 text-sm">
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
                <span>{l.fix}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
                <span className="rounded-full bg-white px-2 py-0.5 text-muted ring-1 ring-ink/5">{l.when}</span>
                {l.test && <span className="rounded-full bg-mint px-2 py-0.5">Day-90 test: {l.test}</span>}
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function ProblemTab() {
  return (
    <div className="space-y-5">
      {/* TechnoSport today */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="TechnoSport today" kicker="Where it sells" icon={Store} accent="lavender">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-bg p-4">
              <div className="text-2xl font-bold">91</div>
              <div className="text-sm">exclusive stores in 60 cities</div>
            </div>
            <div className="rounded-2xl bg-bg p-4">
              <div className="text-2xl font-bold">31</div>
              <div className="text-sm">TechnoExpress stores in 28 cities</div>
            </div>
          </div>
          <Source>{STORE_SOURCE}</Source>
          <p className="mt-3 text-sm">Sells men&apos;s, women&apos;s and kids&apos; wear, online and in stores.</p>
          <Source>technosport.in menu, read 11 Dec 2026</Source>
        </Card>

        <Card title="The women's range" kicker="What it sells for women" icon={Shirt} accent="peach">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-bg p-4">
              <div className="text-2xl font-bold">{AUDIT.listings}</div>
              <div className="text-sm">women&apos;s listings</div>
            </div>
            <div className="rounded-2xl bg-bg p-4">
              <div className="whitespace-nowrap text-lg font-bold sm:text-2xl">
                Rs {AUDIT.priceMin}–{AUDIT.priceMax.toLocaleString("en-IN")}
              </div>
              <div className="text-sm">price range</div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
            {AUDIT.byType.map((t) => (
              <span key={t.type} className="rounded-full bg-peach/50 px-2.5 py-1">
                {t.type} {t.count}
              </span>
            ))}
            <span className="rounded-full bg-coral/40 px-2.5 py-1">Sizes {AUDIT.sizes}</span>
          </div>
          <Source>{AUDIT_SOURCE}</Source>
        </Card>
      </div>

      {/* The problem */}
      <section className="rounded-3xl bg-ink p-6 text-white sm:p-8">
        <div className="text-xs font-medium uppercase tracking-wide text-white/60">The problem</div>
        <h2 className="mt-1 text-2xl font-bold leading-tight sm:text-3xl">
          Awareness <span className="text-lavender">+</span> consideration
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/10 p-4">
            <div className="flex items-center gap-2 font-semibold">
              <Eye className="h-4 w-4 text-lavender" aria-hidden /> Awareness
            </div>
            <p className="mt-1 text-sm text-white/80">Do women know TechnoSport sells women&apos;s activewear?</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <div className="flex items-center gap-2 font-semibold">
              <Heart className="h-4 w-4 text-peach" aria-hidden /> Consideration
            </div>
            <p className="mt-1 text-sm text-white/80">When they shop, do they put TechnoSport on their shortlist?</p>
          </div>
        </div>
      </section>

      {/* Levers */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Levers for awareness" kicker="Get seen" icon={Megaphone} accent="lavender">
          <LeverList items={AWARENESS} tone="bg-lavender" />
          <Source>{PLAN}</Source>
        </Card>
        <Card title="Levers for consideration" kicker="Get chosen" icon={ListChecks} accent="peach">
          <LeverList items={CONSIDERATION} tone="bg-peach" />
          <Source>{PLAN}</Source>
        </Card>
      </div>
      <p className="text-center text-sm text-muted">Each lever is a step in the 90-Day Strategy; the green tag is the Day-90 test that measures it.</p>
    </div>
  );
}
