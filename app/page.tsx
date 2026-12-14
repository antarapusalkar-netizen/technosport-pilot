"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Route, MapPin, Ruler, Shirt, Scale, Target, Swords, Download, Upload, RotateCcw, Hourglass, Play } from "lucide-react";
import { requestDemo } from "@/lib/confetti";
import { StoreProvider, defaultState, normalise, useStore } from "@/lib/store";
import ProblemTab from "@/components/ProblemTab";
import CompetitionTab from "@/components/CompetitionTab";
import StrategyTab from "@/components/StrategyTab";
import StoreMapTab from "@/components/StoreMapTab";
import SizeCardTab from "@/components/SizeCardTab";
import RangeTab from "@/components/RangeTab";
import ScorerTab from "@/components/ScorerTab";

const TABS = [
  { id: "problem", label: "The Problem", short: "Problem", icon: Target, color: "#EC5043" },
  { id: "competition", label: "Competition", short: "Rivals", icon: Swords, color: "#EC5043" },
  { id: "strategy", label: "180-Day Plan", short: "Plan", icon: Route, color: "#EC5043" },
  { id: "stores", label: "Store Map", short: "Stores", icon: MapPin, color: "#EC5043" },
  { id: "size", label: "Size Card", short: "Size", icon: Ruler, color: "#EC5043" },
  { id: "range", label: "Women's Range", short: "Range", icon: Shirt, color: "#EC5043" },
  { id: "scorer", label: "Category Scorer", short: "Scorer", icon: Scale, color: "#EC5043" },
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

  const btn = "inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-ink ring-1 ring-ink/20 transition hover:bg-panel";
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

  useEffect(() => {
    document.querySelector('nav [aria-current="page"]')?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [tab]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-6xl px-4 pt-6 pb-4 sm:pt-8">
        <div className="hidden items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-ink sm:flex">
          <span>MESA Business Strategy Lab</span>
          <span>Milind Mali · Antara Pusalkar</span>
          <span>Demo Day</span>
        </div>
        <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink sm:hidden">MESA Business Strategy Lab</div>
            <h1 className="mt-1 text-[2.1rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              <span className="relative inline-block text-orange">
                Women&apos;s
                <svg viewBox="0 0 120 12" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2.5 w-full text-orange/60" aria-hidden>
                  <path d="M2 8 Q 15 2, 30 7 T 60 7 T 90 7 T 118 6" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </span> Pilot Tracker
            </h1>
            <p className="mt-2 text-sm font-semibold text-ink/80 sm:text-base">Women&apos;s wear first: a 180-day plan, one pilot, one scale-or-stop decision</p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <button
              onClick={() => {
                requestDemo();
                goTo("strategy");
              }}
              className="wiggle inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              style={{ background: "linear-gradient(120deg,#F47C70,#EC5043 50%,#C9372B)" }}
            >
              <Play className="h-4 w-4" aria-hidden /> Play the 180-day demo
            </button>
            <DataButtons />
          </div>
        </div>
      </header>

      <nav className="sticky top-0 z-[1100] bg-[#FFF9F6]/90 backdrop-blur" aria-label="Sections">
        <div className="mx-auto max-w-6xl overflow-x-auto px-4 [scrollbar-width:none]">
          <div className="flex min-w-max items-center gap-2 py-3 lg:min-w-0 lg:justify-between">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => goTo(t.id)}
                  aria-current={active ? "page" : undefined}
                  className={`wiggle flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-bold transition ${
                    active ? "text-white shadow-md" : "bg-white text-ink/70 ring-1 ring-ink/10 hover:-translate-y-0.5 hover:text-ink hover:shadow-sm"
                  }`}
                  style={active ? { background: t.color } : undefined}
                >
                  <Icon className="h-4 w-4" aria-hidden style={active ? undefined : { color: t.color }} />
                  <span className="lg:hidden">{t.short}</span>
                  <span className="hidden lg:inline">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main key={tab} className="pop-in mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">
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

      <footer className="mt-10 border-t border-ink/10">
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
