"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BarChart3, CalendarRange, FlaskConical, Flag, Download, Upload } from "lucide-react";
import { StoreProvider, normalise, useStore } from "@/lib/store";
import EvidenceTab from "@/components/EvidenceTab";
import PlanTab from "@/components/PlanTab";
import TestsTab from "@/components/TestsTab";
import DecisionTab from "@/components/DecisionTab";

const TABS = [
  { id: "evidence", label: "Evidence", short: "Evidence", icon: BarChart3 },
  { id: "plan", label: "90-Day Plan", short: "90-Day Plan", icon: CalendarRange },
  { id: "tests", label: "Six Tests", short: "Six Tests", icon: FlaskConical },
  { id: "decision", label: "Day-90 Decision", short: "Day-90", icon: Flag },
] as const;
type TabId = (typeof TABS)[number]["id"];
const isTab = (x: string): x is TabId => TABS.some((t) => t.id === x);

function DataButtons() {
  const { state, replace } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");

  const flash = (m: string) => {
    setMsg(m);
    window.setTimeout(() => setMsg(""), 3500);
  };

  const onExport = () => {
    try {
      const blob = new Blob([JSON.stringify({ app: "technosport-pilot-tracker", exportedAt: new Date().toISOString(), data: state }, null, 2)], {
        type: "application/json",
      });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `technosport-pilot-tracker-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      flash("Exported.");
    } catch {
      flash("Export failed.");
    }
  };

  const onImport = (f: File | undefined) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result ?? ""));
        const data = parsed && typeof parsed === "object" && "data" in parsed ? parsed.data : parsed;
        if (!data || typeof data !== "object" || !("plan" in data)) throw new Error("bad");
        if (!window.confirm("Replace everything in this tracker with the imported file?")) return;
        replace(normalise(data));
        flash("Imported.");
      } catch {
        flash("That file is not a tracker export.");
      }
    };
    reader.readAsText(f);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="flex items-center gap-2">
      {msg && <span className="hidden text-xs text-white/80 sm:inline">{msg}</span>}
      <button onClick={onExport} className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20">
        <Download className="h-4 w-4" /> <span>Export data</span>
      </button>
      <button
        onClick={() => fileRef.current?.click()}
        className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
      >
        <Upload className="h-4 w-4" /> <span>Import data</span>
      </button>
      <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => onImport(e.target.files?.[0])} />
      {msg && <span className="sr-only" role="status">{msg}</span>}
    </div>
  );
}

function App() {
  const { loaded } = useStore();
  const [tab, setTab] = useState<TabId>("evidence");

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (isTab(h)) setTab(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const goTo = useCallback((t: string) => {
    if (!isTab(t)) return;
    setTab(t);
    history.replaceState(null, "", `#${t}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-orange">TechnoSport</div>
            <h1 className="text-lg font-extrabold leading-tight sm:text-xl">Women&apos;s Pilot Tracker</h1>
          </div>
          <DataButtons />
        </div>
      </header>
      <nav className="sticky top-0 z-20 bg-purple" aria-label="Sections">
          <div className="mx-auto grid max-w-6xl grid-cols-4 px-1 sm:flex sm:px-2">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => goTo(t.id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-w-0 flex-col items-center gap-1 border-b-[3px] px-1 py-2 text-[11px] font-semibold leading-tight transition sm:flex-row sm:gap-2 sm:px-4 sm:py-3 sm:text-sm ${
                    active ? "border-orange text-white" : "border-transparent text-white/70 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="text-center sm:hidden">{t.short}</span>
                  <span className="hidden sm:inline">{t.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {!loaded ? (
          <p className="text-sm text-purple">Loading…</p>
        ) : tab === "evidence" ? (
          <EvidenceTab />
        ) : tab === "plan" ? (
          <PlanTab goTo={goTo} />
        ) : tab === "tests" ? (
          <TestsTab />
        ) : (
          <DecisionTab goTo={goTo} />
        )}
      </main>

      <footer className="mt-10 bg-card">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-purple">
          MVP by Antara Pusalkar and Milind Mali, MESA School of Business. Numbers are from our research; replace with
          TechnoSport&apos;s data when available.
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
