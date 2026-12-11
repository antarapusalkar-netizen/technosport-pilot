"use client";

import { ArrowRight, Search, Package, TrendingUp, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Check, Progress, TextInput } from "./ui";
import { useStore } from "@/lib/store";

type Phase = {
  days: string;
  name: string;
  icon: LucideIcon;
  deliverable: string;
  tasks: string[];
  gate: string;
  cash?: string;
};

const PHASES: Phase[] = [
  {
    days: "Days 1-30",
    name: "FIND OUT",
    icon: Search,
    deliverable: "Baseline data and a go/no-go on XS and new styles",
    tasks: [
      "Name one owner",
      "Pick 3-5 own stores and 10-15 hero retailers",
      "Pull size-wise sales and return reasons",
      "Survey women on TechnoSport's channels",
      "Add garment measurements and a size guide to top women's pages",
    ],
    gate: "At least 2 of 4 XS signals? Which styles are missing?",
    cash: "Rs 0",
  },
  {
    days: "Days 31-60",
    name: "MAKE AND PLACE",
    icon: Package,
    deliverable: "Stock on shelves, racks and pages",
    tasks: [
      "Small batch: XS and up to 2 new styles",
      "Women's racks + size guide at hero retailers",
      "Train fit-check store staff",
      "Start exchanges on higher-priced pieces",
    ],
    gate: "Stock on shelves, racks and pages?",
    cash: "Up to Rs 2.7 lakh of stock (worst case)",
  },
  {
    days: "Days 61-90",
    name: "SELL AND READ",
    icon: TrendingUp,
    deliverable: "Weekly results and the day-90 call",
    tasks: [
      "Sell online, in stores and at hero retailers",
      "Weekly read against baseline",
      "At least 4 weeks of data before any call",
    ],
    gate: "Day 90: scale, change or stop",
  },
];

const XS_SIGNALS = [
  "S sells out fastest",
  "\"Too big\" is the top return reason for S",
  "Women say S is too big",
  "Stores log XS requests",
];

export default function PlanTab({ goTo }: { goTo: (tab: string) => void }) {
  const { state, update } = useStore();
  const phases = state.plan.phases;
  const done = phases.reduce((s, p) => s + p.tasks.filter(Boolean).length, 0);
  const total = phases.reduce((s, p) => s + p.tasks.length, 0);
  const xsCount = state.plan.xs.filter(Boolean).length;

  return (
    <div>
      <div className="mb-6 rounded-2xl bg-navy p-5 text-white">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold sm:text-xl">90-day fit-first pilot</h2>
          <span className="text-sm opacity-90">
            {done} of {total} tasks done
          </span>
        </div>
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-orange transition-all" style={{ width: `${(done / total) * 100}%` }} />
        </div>
        <p className="mt-2 text-xs opacity-80">Overall: {Math.round((done / total) * 100)}% done</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {PHASES.map((ph, i) => {
          const st = phases[i];
          const pDone = st.tasks.filter(Boolean).length;
          const Icon = ph.icon;
          return (
            <section key={ph.name} className="flex flex-col rounded-2xl bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-purple">
                    Phase {i + 1} · {ph.days}
                  </div>
                  <h3 className="text-lg font-extrabold">{ph.name}</h3>
                </div>
              </div>
              <p className="mt-3 text-sm">
                <span className="font-semibold">Deliverable:</span> {ph.deliverable}
              </p>

              <div className="mt-4">
                <Progress value={pDone / st.tasks.length} label={`${pDone} of ${st.tasks.length} tasks`} />
              </div>

              <div className="mt-3 space-y-0.5">
                {ph.tasks.map((t, j) => (
                  <Check
                    key={t}
                    checked={st.tasks[j]}
                    onChange={(v) =>
                      update((s) => {
                        s.plan.phases[i].tasks[j] = v;
                      })
                    }
                  >
                    {t}
                  </Check>
                ))}
              </div>

              <div className="mt-4 grid gap-3">
                <TextInput
                  label="Owner"
                  placeholder="[ADD owner]"
                  value={st.owner}
                  onChange={(e) =>
                    update((s) => {
                      s.plan.phases[i].owner = e.target.value;
                    })
                  }
                />
                <div className="grid grid-cols-2 gap-3">
                  <TextInput
                    label="Start date"
                    type="date"
                    value={st.start}
                    onChange={(e) =>
                      update((s) => {
                        s.plan.phases[i].start = e.target.value;
                      })
                    }
                  />
                  <TextInput
                    label="End date"
                    type="date"
                    value={st.end}
                    onChange={(e) =>
                      update((s) => {
                        s.plan.phases[i].end = e.target.value;
                      })
                    }
                  />
                </div>
              </div>

              {ph.cash && (
                <div className="mt-4 flex items-start gap-2 rounded-xl bg-white p-3 text-sm">
                  <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                  <span>
                    <span className="font-semibold">Cash at risk:</span> {ph.cash}
                  </span>
                </div>
              )}

              <div className="mt-4 rounded-xl border-2 border-navy/15 bg-white p-4">
                <div className="text-xs font-bold uppercase tracking-wide text-orange">Gate</div>
                <p className="mt-1 text-sm font-semibold">{ph.gate}</p>

                {i === 0 && (
                  <div className="mt-3 rounded-lg bg-card p-3">
                    <div className="mb-1 text-xs font-semibold text-purple">XS signals (tick what you see)</div>
                    {XS_SIGNALS.map((sig, k) => (
                      <Check
                        key={sig}
                        checked={state.plan.xs[k]}
                        onChange={(v) =>
                          update((s) => {
                            s.plan.xs[k] = v;
                          })
                        }
                      >
                        {sig}
                      </Check>
                    ))}
                    <div
                      className={`mt-2 rounded-lg px-3 py-2 text-center text-sm font-extrabold ${
                        xsCount >= 2 ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {xsCount >= 2 ? "XS: GO" : "XS: WAIT"} <span className="font-normal">({xsCount} of 4 signals)</span>
                    </div>
                  </div>
                )}

                {i === 2 ? (
                  <button
                    onClick={() => goTo("decision")}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                  >
                    Open the Day-90 Decision <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <div className="mt-3 grid grid-cols-2 gap-2" role="group" aria-label={`Phase ${i + 1} gate`}>
                    {(["yes", "no"] as const).map((g) => (
                      <button
                        key={g}
                        onClick={() =>
                          update((s) => {
                            s.plan.phases[i].gate = s.plan.phases[i].gate === g ? "" : g;
                          })
                        }
                        aria-pressed={st.gate === g}
                        className={`rounded-xl px-3 py-2 text-sm font-bold ring-1 transition ${
                          st.gate === g
                            ? g === "yes"
                              ? "bg-green-600 text-white ring-green-600"
                              : "bg-red-600 text-white ring-red-600"
                            : "bg-white text-navy ring-navy/20 hover:bg-card"
                        }`}
                      >
                        {g === "yes" ? "Yes" : "No"}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
