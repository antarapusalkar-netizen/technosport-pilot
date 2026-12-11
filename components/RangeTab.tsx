"use client";

import { Shirt, IndianRupee, Ruler, RotateCcw, BarChart3, Palette } from "lucide-react";
import { Bar, BarChart, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { Card, Source, PageHeader } from "./ui";
import { AUDIT, AUDIT_SOURCE, COLOURS, COLOUR_SOURCE } from "@/lib/rangeData";

const rs = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function Stat({ icon: Icon, label, value, tone }: { icon: typeof Shirt; label: string; value: string; tone: string }) {
  return (
    <div className="rounded-3xl bg-white p-5 ring-1 ring-ink/5">
      <span className={`mb-3 flex h-9 w-9 items-center justify-center rounded-2xl ${tone}`}>
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-0.5 text-xl font-bold leading-tight tracking-tight">{value}</div>
      <Source>{AUDIT_SOURCE}</Source>
    </div>
  );
}

export default function RangeTab() {

  return (
    <div className="space-y-5">
      <PageHeader kicker="What's on the shelf" title="TechnoSport's women's range today" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={Shirt} label="Women's listings" value={AUDIT.listings.toLocaleString("en-IN")} tone="bg-lavender" />
        <Stat icon={IndianRupee} label="Price range" value={`${rs(AUDIT.priceMin)}–${AUDIT.priceMax.toLocaleString("en-IN")}`} tone="bg-peach" />
        <Stat icon={Ruler} label="Sizes" value={AUDIT.sizes} tone="bg-mint" />
        <Stat icon={RotateCcw} label="Returns" value={AUDIT.returns} tone="bg-coral" />
      </div>

      <div>
        <Card title="Listings by item type" kicker="Top 5 types" icon={BarChart3} accent="lavender">
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={AUDIT.byType} layout="vertical" margin={{ top: 0, right: 40, bottom: 0, left: 0 }}>
                <XAxis type="number" hide domain={[0, "dataMax"]} />
                <YAxis type="category" dataKey="type" width={88} tickLine={false} axisLine={false} tick={{ fill: "#304B7D", fontSize: 13 }} />
                <Bar dataKey="count" fill="#304B7D" radius={[0, 10, 10, 0]} barSize={24} isAnimationActive={false}>
                  <LabelList dataKey="count" position="right" style={{ fill: "#304B7D", fontSize: 13, fontWeight: 600 }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-1 text-xs text-muted">These 5 types add up to 543 of the 680 listings.</p>
          <Source>{AUDIT_SOURCE}</Source>
        </Card>

      </div>

      <Card title="Colours offered per item type" kicker="Most-listed colours" icon={Palette} accent="mint">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          {COLOURS.map((c) => (
            <div key={c.type} className="rounded-2xl bg-panel p-3 sm:p-4">
              <div className="font-semibold">{c.type}</div>
              <div className="text-xs text-muted">
                {c.names} colour names across {c.listingsToday} listings
              </div>
              <ul className="mt-2 space-y-1 text-sm">
                {c.top.map(([name, n]) => (
                  <li key={name} className="flex justify-between gap-2">
                    <span>{name}</span>
                    <span className="text-muted">{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">
          Colour names exactly as the site writes them; some are variants of one colour (e.g. &ldquo;Navy&rdquo; and &ldquo;Navy Blue&rdquo;), so the
          name counts overstate how many distinct colours there are. Listing counts here are from 11 Dec, so they differ slightly from the 18 Nov audit above.
        </p>
        <Source>{COLOUR_SOURCE}</Source>
      </Card>
    </div>
  );
}
