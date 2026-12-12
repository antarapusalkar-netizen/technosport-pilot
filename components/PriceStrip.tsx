"use client";

import { Tag } from "lucide-react";
import { Card, Source } from "./ui";
import { MRP, MRP_EXTRA, MRP_SOURCE } from "@/lib/rangeData";

const rs = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const lo = 400;
const hi = 4000;
const pos = (v: number) => ((v - lo) / (hi - lo)) * 100;

function Row({ brand, min, max, us, tag }: { brand: string; min: number; max: number; us?: boolean; tag?: string }) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
        <span className={us ? "font-semibold" : ""}>
          {brand}
          {tag && <span className="ml-2 rounded-full bg-panel px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted">{tag}</span>}
        </span>
        <span className="whitespace-nowrap text-muted">
          {rs(min)}–{max.toLocaleString("en-IN")}
        </span>
      </div>
      <div className="relative h-3 rounded-full bg-panel">
        <div
          className={`absolute inset-y-0 rounded-full ${us ? "bg-orange" : "bg-navy/70"}`}
          style={{ left: `${pos(min)}%`, width: `${pos(max) - pos(min)}%` }}
        />
      </div>
    </div>
  );
}

/** Competitor legging MRP strip (team's data, product pages, 6 Dec 2026). */
export default function PriceStrip() {
  return (
    <Card title="Legging MRP: where TechnoSport sits" kicker="Price per legging (MRP)" icon={Tag} accent="peach">
      <div className="space-y-4">
        {MRP.map((b) => (
          <Row key={b.brand} {...b} />
        ))}
      </div>
      <Source>{MRP_SOURCE}</Source>
      <div className="mt-4 space-y-4">
        {MRP_EXTRA.map((b) => (
          <div key={b.brand}>
            <Row {...b} />
            <Source>{b.source}</Source>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-muted">
        <span>{rs(lo)}</span>
        <span>{rs(hi)}</span>
      </div>
      <p className="mt-3 rounded-2xl bg-peach/40 p-3 text-sm">TechnoSport&apos;s top legging MRP is below every rival&apos;s lowest.</p>
    </Card>
  );
}
