"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { Store, Zap, Building2, Info, MapPin, Star } from "lucide-react";
import { Segmented, Source, PageHeader } from "./ui";
import { pilotStoreList, useStore } from "@/lib/store";
import { STORE_CITIES, STORE_SOURCE } from "@/lib/storeData";
import { countFor, type MapMode } from "@/lib/mapUtil";

const StoreMap = dynamic(() => import("./StoreMap"), {
  ssr: false,
  loading: () => <div className="flex h-full items-center justify-center text-sm text-muted">Loading map…</div>,
});

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Match each typed pilot store to a city: by own-store name (e.g. "HSR Layout") or by city name. */
function matchPilots(entries: string[]) {
  const matched: { entry: string; city: string; slug: string }[] = [];
  const unmatched: string[] = [];
  for (const e of entries) {
    const k = norm(e);
    if (!k) continue;
    const hit =
      STORE_CITIES.find((c) => [...c.eboStores, ...c.txStores].some((s) => norm(s) === k)) ??
      STORE_CITIES.find((c) => norm(c.name) === k) ??
      STORE_CITIES.find((c) => [...c.eboStores, ...c.txStores].some((s) => k.length >= 4 && (norm(s).includes(k) || k.includes(norm(s)))));
    if (hit) matched.push({ entry: e, city: hit.name, slug: hit.slug });
    else unmatched.push(e);
  }
  return { matched, unmatched };
}

function Stat({ icon: Icon, tone, label, value, sub }: { icon: typeof Store; tone: string; label: string; value: string; sub: string }) {
  return (
    <div className="rounded-3xl bg-white p-5 ring-1 ring-ink/5">
      <div className="flex items-center gap-3">
        <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${tone}`}>
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <span className="text-sm text-muted">{label}</span>
      </div>
      <div className="mt-3 text-2xl font-black tracking-tight">{value}</div>
      <div className="text-sm text-muted">{sub}</div>
      <Source>{STORE_SOURCE}</Source>
    </div>
  );
}

export default function StoreMapTab() {
  const { state } = useStore();
  const [mode, setMode] = useState<MapMode>("both");
  const [showPilot, setShowPilot] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const totals = useMemo(() => {
    const ebo = STORE_CITIES.filter((c) => c.ebo > 0);
    const tx = STORE_CITIES.filter((c) => c.tx > 0);
    return {
      ebo: ebo.reduce((s, c) => s + c.ebo, 0),
      eboCities: ebo.length,
      tx: tx.reduce((s, c) => s + c.tx, 0),
      txCities: tx.length,
    };
  }, []);

  const pilots = useMemo(() => matchPilots(pilotStoreList(state)), [state]);
  const pilotSlugs = useMemo(() => new Set(pilots.matched.map((m) => m.slug)), [pilots]);

  const ranked = STORE_CITIES.filter((c) => countFor(c, mode) > 0).sort((a, b) => countFor(b, mode) - countFor(a, mode) || a.name.localeCompare(b.name));
  const sel = STORE_CITIES.find((c) => c.slug === selected);
  const shownStores = ranked.reduce((s, c) => s + countFor(c, mode), 0);

  return (
    <div className="space-y-5">
      <PageHeader kicker="Where TechnoSport sells" title="Its stores, city by city" />
      <div className="grid gap-4 md:grid-cols-3">
        <Stat icon={Store} tone="bg-lavender" label="Exclusive Brand Stores" value={`${totals.ebo} stores`} sub={`in ${totals.eboCities} cities`} />
        <Stat icon={Zap} tone="bg-peach" label="TechnoExpress stores" value={`${totals.tx} stores`} sub={`in ${totals.txCities} cities`} />
        <div className="rounded-3xl bg-white p-5 ring-1 ring-ink/5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mint">
              <Building2 className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-sm text-muted">Multi-brand outlets</span>
          </div>
          <div className="mt-3 text-lg font-semibold leading-snug">200+ in 100+ cities (list incomplete)</div>
          <div className="text-sm text-muted">Not shown on the map</div>
          <Source>{STORE_SOURCE}</Source>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-3xl bg-white p-4 ring-1 ring-ink/5 sm:flex-row sm:items-center sm:justify-between">
        <div className="[&>div]:flex [&>div]:flex-nowrap [&>div]:sm:inline-flex">
        <Segmented<MapMode>
          label="Store type"
          value={mode}
          onChange={setMode}
          options={[
            { value: "ebo", label: "Exclusive" },
            { value: "tx", label: "TechnoExpress", tone: "lavender" },
            { value: "both", label: "Both" },
          ]}
        />
        </div>
        <button
          role="switch"
          aria-checked={showPilot}
          onClick={() => setShowPilot((v) => !v)}
          className="flex items-center gap-3 rounded-2xl bg-panel px-4 py-2 text-sm font-medium"
        >
          <span className={`relative h-6 w-11 rounded-full transition ${showPilot ? "bg-peach ring-1 ring-ink/30" : "bg-ink/15"}`}>
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${showPilot ? "left-[22px]" : "left-0.5"}`} />
          </span>
          Pilot stores
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-ink/5">
          <div className="border-b border-coral/60 bg-coral/30 px-4 py-2.5 text-center text-xs">
            <b>Store density, NOT sales.</b> Bigger circle = more stores in that city.
          </div>
          <div className="h-[420px] sm:h-[540px]">
            <StoreMap cities={STORE_CITIES} mode={mode} pilotSlugs={pilotSlugs} showPilot={showPilot} onSelect={setSelected} />
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-3xl bg-white p-5 ring-1 ring-ink/5" aria-live="polite">
            {sel ? (
              <>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5" /> Selected city
                </div>
                <div className="mt-1 text-lg font-semibold">{sel.name}</div>
                <div className="text-sm text-muted">{sel.state}</div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                  <div className="rounded-2xl bg-lavender/50 p-3">
                    <div className="text-xl font-bold">{sel.ebo}</div>
                    <div className="text-xs">Exclusive</div>
                  </div>
                  <div className="rounded-2xl bg-peach/60 p-3">
                    <div className="text-xl font-bold">{sel.tx}</div>
                    <div className="text-xs">TechnoExpress</div>
                  </div>
                </div>
                {[...sel.eboStores, ...sel.txStores].length > 0 && (
                  <p className="mt-3 text-xs text-muted">Stores: {[...sel.eboStores, ...sel.txStores].join(", ")}</p>
                )}
                {sel.note && <p className="mt-2 text-xs text-muted">{sel.note}</p>}
                <Source>{STORE_SOURCE}</Source>
              </>
            ) : (
              <p className="text-sm text-muted">Hover a circle to see a city. Tap one to see its stores here.</p>
            )}
          </div>

          {showPilot && (
            <div className="rounded-3xl bg-white p-5 ring-1 ring-ink/5">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
                <Star className="h-4 w-4" /> Pilot stores (from Tab 1)
              </div>
              {pilots.matched.length === 0 && pilots.unmatched.length === 0 && (
                <p className="text-sm text-muted">No pilot stores typed yet. Add them in 90-Day Strategy, Phase 1.</p>
              )}
              <ul className="space-y-1 text-sm">
                {pilots.matched.map((m) => (
                  <li key={m.entry} className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-peach ring-2 ring-ink" /> {m.entry} <span className="text-muted">→ {m.city}</span>
                  </li>
                ))}
              </ul>
              {pilots.unmatched.length > 0 && (
                <p className="mt-2 text-xs text-muted">Not found on the store list: {pilots.unmatched.join(", ")}</p>
              )}
            </div>
          )}

          <div className="rounded-3xl bg-white p-5 ring-1 ring-ink/5">
            <div className="mb-2 flex items-baseline justify-between text-sm font-semibold">
              <span>Cities by store count</span>
              <span className="text-xs font-normal text-muted">
                {shownStores} stores, {ranked.length} cities
              </span>
            </div>
            <ol className="max-h-72 space-y-0.5 overflow-y-auto pr-1 text-sm">
              {ranked.map((c) => (
                <li key={c.slug}>
                  <button
                    onClick={() => setSelected(c.slug)}
                    className={`flex w-full justify-between rounded-xl px-2 py-1.5 text-left hover:bg-panel ${selected === c.slug ? "bg-lavender/40" : ""}`}
                  >
                    <span>
                      {c.name}
                      {showPilot && pilotSlugs.has(c.slug) && <span className="ml-1 text-xs">★</span>}
                    </span>
                    <span className="font-semibold">{countFor(c, mode)}</span>
                  </button>
                </li>
              ))}
            </ol>
            <Source>{STORE_SOURCE}</Source>
          </div>
        </aside>
      </div>

      <p className="flex gap-2 rounded-2xl bg-white p-4 text-xs text-muted ring-1 ring-ink/5">
        <Info className="h-4 w-4 shrink-0" />
        <span>
          Cities are as listed on technosport.in (some, like Nagarabhavi, are localities listed separately). Circle size = number of
          stores. Map positions: technosport.in store coordinates where available, otherwise OpenStreetMap. Map ©
          OpenStreetMap contributors.
        </span>
      </p>
    </div>
  );
}
