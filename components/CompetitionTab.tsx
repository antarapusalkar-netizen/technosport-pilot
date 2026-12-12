"use client";

import { ThumbsUp, ThumbsDown, Swords } from "lucide-react";
import { Card, Source, PageHeader } from "./ui";
import PriceStrip from "./PriceStrip";
import { RIVALS } from "@/lib/competitionData";

const XS_TONE = { good: "bg-mint", mid: "bg-peach", bad: "bg-coral/60" };

function Row({ label, value, badge }: { label: string; value: string; badge?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1.5 text-sm">
      <span className="shrink-0 text-muted">{label}</span>
      <span className={`text-right font-medium ${badge ? `rounded-full px-2 py-0.5 ${badge}` : ""}`}>{value}</span>
    </div>
  );
}

export default function CompetitionTab() {
  return (
    <div className="space-y-5">
      <PageHeader kicker="How we compare" title="TechnoSport vs three rivals on women's leggings" hand="same item, every brand's own website" />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {RIVALS.map((r) => (
          <section
            key={r.brand}
            className={`rounded-3xl bg-white p-5 ring-1 ${r.us ? "ring-2 ring-[#E18D3D]" : "ring-ink/5"}`}
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-lg font-semibold">{r.brand}</h3>
              {r.us && <span className="rounded-full bg-orange px-2 py-0.5 text-[11px] font-bold text-white">Us</span>}
              {r.brand === "BlissClub" && (
                <span className="rounded-full bg-panel px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted">Indirect competitor</span>
              )}
            </div>
            <div className="divide-y divide-ink/5">
              <Row label="Leggings listed" value={r.leggings} />
              <Row label="XS" value={r.xs} badge={XS_TONE[r.xsTone]} />
              <Row label="Sizes" value={r.sizes} />
            </div>
            <Source>{r.leggingsSrc}</Source>
            <div className="mt-2 divide-y divide-ink/5">
              <Row label="Returns" value={r.returns} />
              <Row label="Exchanges" value={r.exchange} />
            </div>
            <Source>{r.policySrc}</Source>
            <div className="mt-2">
              <Row label="Stores" value={r.stores} />
            </div>
            <Source>{r.storesSrc}</Source>
          </section>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <PriceStrip />

        <Card title="What this shows" kicker="Read straight from the cards" icon={Swords} accent="mint">
          <div className="space-y-4 text-sm">
            <div>
              <div className="mb-2 flex items-center gap-2 font-semibold">
                <ThumbsUp className="h-4 w-4" aria-hidden /> Where TechnoSport wins
              </div>
              <ul className="space-y-1.5 rounded-2xl bg-mint/50 p-3">
                <li>Lowest legging prices of the four.</li>
                <li>A big store network: 91 exclusive + 31 TechnoExpress stores.</li>
              </ul>
            </div>
            <div>
              <div className="mb-2 flex items-center gap-2 font-semibold">
                <ThumbsDown className="h-4 w-4" aria-hidden /> Where it loses
              </div>
              <ul className="space-y-1.5 rounded-2xl bg-coral/40 p-3">
                <li>No XS, while Decathlon and BlissClub offer it.</li>
                <li>Shortest return window: 7 days, against 14 to 30.</li>
                <li>The only one of the four with no exchanges.</li>
              </ul>
            </div>
            <p className="text-xs text-muted">
              The losses are consideration problems; the XS batch and free size exchange levers in The Problem tab target them.
            </p>
            <Source>the brand cards and price strip above</Source>
          </div>
        </Card>
      </div>
    </div>
  );
}
