"use client";

import { Tag } from "lucide-react";
import { Card, Source } from "./ui";
import { MRP, MRP_SOURCE } from "@/lib/rangeData";

const rs = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const lo = 400;
const hi = 1600;
const pos = (v: number) => ((v - lo) / (hi - lo)) * 100;

/** Competitor legging MRP strip (team's data, product pages, 6 Dec 2026). */
export default function PriceStrip() {
  return (
    <Card title="Legging MRP: where TechnoSport sits" kicker="Price per legging (MRP)" icon={Tag} accent="peach">
      <div className="space-y-4">
        {MRP.map((b) => (
          <div key={b.brand}>
            <div className="mb-1 flex items-baseline justify-between text-sm">
              <span className={b.us ? "font-semibold" : ""}>{b.brand}</span>
              <span className="text-muted">
                {rs(b.min)}–{b.max.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="relative h-3 rounded-full bg-panel">
              <div
                className={`absolute inset-y-0 rounded-full ${b.us ? "bg-peach ring-1 ring-ink/30" : "bg-lavender"}`}
                style={{ left: `${pos(b.min)}%`, width: `${pos(b.max) - pos(b.min)}%` }}
              />
            </div>
          </div>
        ))}
        <div className="flex justify-between text-[11px] text-muted">
          <span>{rs(lo)}</span>
          <span>{rs(hi)}</span>
        </div>
      </div>
      <p className="mt-3 rounded-2xl bg-peach/40 p-3 text-sm">TechnoSport&apos;s top legging MRP is below every rival&apos;s lowest.</p>
      <Source>{MRP_SOURCE}</Source>
    </Card>
  );
}
