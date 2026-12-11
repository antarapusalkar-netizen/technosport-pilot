"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Route, MapPin, Ruler, Shirt, Scale, Target, Swords, Download, Upload, RotateCcw, Hourglass } from "lucide-react";
import { StoreProvider, defaultState, normalise, useStore } from "@/lib/store";
import ProblemTab from "@/components/ProblemTab";
import CompetitionTab from "@/components/CompetitionTab";
import StrategyTab from "@/components/StrategyTab";
import StoreMapTab from "@/components/StoreMapTab";
import SizeCardTab from "@/components/SizeCardTab";
import RangeTab from "@/components/RangeTab";
import ScorerTab from "@/components/ScorerTab";

const TABS = [
  { id: "problem", label: "The Problem", short: "Problem", icon: Target },
  { id: "competition", label: "Competition", short: "Rivals", icon: Swords },
  { id: "strategy", label: "90-Day Strategy", short: "Strategy", icon: Route },
  { id: "stores", label: "Store Map", short: "Stores", icon: MapPin },
  { id: "size", label: "Size Card", short: "Size", icon: Ruler },
  { id: "range", label: "Women's Range", short: "Range", icon: Shirt },
  { id: "scorer", label: "Category Scorer", short: "Scorer", icon: Scale },
] as const;
type TabId = (typeof TABS)[number]["id"];
const isTab = (x: string): x is TabId => TABS.some((t) => t.id === x);

function DataButtons() {
  const { state, replace } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  const flash = (m: string) => {
    setMsg(m);
    window.setTimeout(() => setMsg(""), 3000);
  };

  const onExport = () => {
    try {
      const blob = new Blob(
        [JSON.stringify({ app: "technosport-pilot-tracker", exportedAt: new Date().toISOString(), data: state }, null, 2)],
        { type: "application/json" }
      );
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `technosport-pilot-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      flash("Exported");
    } catch {
      flash("Export failed");
    }
  };

  const onImport = (f: File | undefined) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result ?? ""));
        const data = parsed && typeof parsed === "object" && "data" in parsed ? parsed.data : parsed;
        if (!data || typeof data !== "object" || !("strategy" in data)) throw new Error("bad");
        if (!window.confirm("Replace everything here with the imported file?")) return;
        replace(normalise(data));
        flash("Imported");
      } catch {
        flash("Not a tracker file");
      }
    };
    reader.readAsText(f);
    if (fileRef.current) fileRef.current.value = "";
  };

  const onReset = () => {
    if (!window.confirm("Clear all ticks and inputs in this browser?")) return;
    replace(defaultState());
    flash("Reset");
  };

  const btn = "inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-medium ring-1 ring-ink/10 transition hover:bg-lavender/40";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span role="status" className="text-xs text-muted">
        {msg}
      </span>
      <button onClick={onReset} className={btn}>
        <RotateCcw className="h-3.5 w-3.5" /> Reset
      </button>
      <button onClick={onExport} className={btn}>
        <Download className="h-3.5 w-3.5" /> Export data
      </button>
      <button onClick={() => fileRef.current?.click()} className={btn}>
        <Upload className="h-3.5 w-3.5" /> Import data
      </button>
      <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => onImport(e.target.files?.[0])} />
    </div>
  );
}

function ComingNext({ label }: { label: string }) {
  return (
    <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 text-center ring-1 ring-ink/5">
      <Hourglass className="mx-auto h-8 w-8 text-muted" />
      <p className="mt-3 font-semibold">{label}</p>
      <p className="mt-1 text-sm text-muted">Coming next.</p>
    </div>
  );
}

function App() {
  const { loaded } = useStore();
  const [tab, setTab] = useState<TabId>("problem");

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (isTab(h)) setTab(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const goTo = useCallback((t: TabId) => {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const current = TABS.find((t) => t.id === tab)!;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-6xl px-4 pt-8 pb-4 sm:pt-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-muted">TechnoSport · MESA Strategy Lab</div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Women&apos;s Pilot Tracker</h1>
            <p className="mt-1 text-sm text-muted sm:text-base">Women&apos;s activewear first: a 90-day test before betting on stock</p>
          </div>
          <DataButtons />
        </div>
      </header>

      <nav className="sticky top-0 z-[1100] border-b border-ink/5 bg-bg/90 backdrop-blur" aria-label="Sections">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-2 py-2 [scrollbar-width:none] lg:gap-2 lg:px-4">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => goTo(t.id)}
                aria-current={active ? "page" : undefined}
                className={`flex shrink-0 flex-col items-center gap-1 whitespace-nowrap rounded-2xl px-3 py-2 text-[11px] font-medium transition sm:text-xs lg:flex-row lg:gap-2 lg:px-4 lg:text-sm ${
                  active ? "bg-lavender text-ink" : "text-muted hover:bg-white hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                <span className="lg:hidden">{t.short}</span>
                <span className="hidden lg:inline">{t.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">
        {!loaded ? (
          <p className="text-sm text-muted">Loading…</p>
        ) : tab === "problem" ? (
          <ProblemTab />
        ) : tab === "competition" ? (
          <CompetitionTab />
        ) : tab === "strategy" ? (
          <StrategyTab />
        ) : tab === "stores" ? (
          <StoreMapTab />
        ) : tab === "size" ? (
          <SizeCardTab />
        ) : tab === "range" ? (
          <RangeTab />
        ) : tab === "scorer" ? (
          <ScorerTab />
        ) : (
          <ComingNext label={current.label} />
        )}
      </main>

      <footer className="mt-10 border-t border-ink/5">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted">
          MVP by Antara Pusalkar and Milind Mali, MESA School of Business.
        </div>
      </footer>
    </div>
  );
}

export default function Page() {
  return (
    <StoreProvider>
      <App />
    </StoreProvider>
  );
}
