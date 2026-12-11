"use client";

import { Rocket, Wrench, OctagonX, IndianRupee, ShoppingBag, Boxes, Info, AlertTriangle } from "lucide-react";
import { Card, StatusChip } from "./ui";
import { computedStatuses, useStore } from "@/lib/store";
import type { Status } from "@/lib/tests";

export default function DecisionTab({ goTo }: { goTo: (tab: string) => void }) {
  const { state, update } = useStore();
  const rows = computedStatuses(state).map((r) => {
    const o = state.overrides[r.def.id];
    return { ...r, final: (o || r.status) as Status, overridden: Boolean(o) };
  });
  const passes = rows.filter((r) => r.final === "PASS").length;

  const result =
    passes >= 5
      ? { tone: "bg-green-600", icon: Rocket, head: "SCALE", text: "Roll out to all own stores, marketplaces and more retailers" }
      : passes >= 3
      ? { tone: "bg-amber-500", icon: Wrench, head: "FIX AND RERUN", text: "Fix what failed and run 60 more days" }
      : { tone: "bg-red-600", icon: OctagonX, head: "STOP", text: "At most about Rs 2.7 lakh of stock was at risk" };
  const Icon = result.icon;

  return (
    <div>
      {state.showSample && (
        <div className="mb-5 flex items-center gap-3 rounded-xl border-2 border-yellow-400 bg-yellow-100 p-4 font-bold text-yellow-900">
          <AlertTriangle className="h-5 w-5 shrink-0" /> Using SAMPLE NUMBERS from Six Tests. Not real results.
        </div>
      )}

      <div className={`rounded-2xl ${result.tone} p-6 text-white sm:p-8`} aria-live="polite">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
            <Icon className="h-8 w-8" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold opacity-90">{passes} of 6 tests pass</div>
            <div className="text-3xl font-extrabold sm:text-4xl">{result.head}</div>
            <div className="mt-1 text-base sm:text-lg">{result.text}</div>
          </div>
        </div>
        <div className="mt-4 text-xs opacity-90">5-6 pass: scale · 3-4 pass: fix and rerun · 0-2 pass: stop</div>
      </div>

      <Card className="mt-6" title="The six results">
        <p className="mb-3 text-sm text-purple">
          Read from the{" "}
          <button className="font-semibold text-orange underline" onClick={() => goTo("tests")}>
            Six Tests
          </button>{" "}
          tab. Change any one here if the team decides differently.
        </p>
        <ul className="space-y-2">
          {rows.map((r) => (
            <li key={r.def.id} className="flex flex-col gap-2 rounded-xl bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                  {r.def.id}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold">{r.def.title}</div>
                  <div className="text-xs text-purple">
                    From tests: {r.status}
                    {r.overridden && " · changed here"}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusChip status={r.final} />
                <select
                  aria-label={`Override test ${r.def.id}`}
                  value={state.overrides[r.def.id] ?? ""}
                  onChange={(e) =>
                    update((s) => {
                      s.overrides[r.def.id] = e.target.value as Status | "";
                    })
                  }
                  className="rounded-lg border border-purple/20 bg-white px-2 py-1.5 text-xs"
                >
                  <option value="">Use test result</option>
                  <option value="PASS">PASS</option>
                  <option value="BETWEEN">BETWEEN</option>
                  <option value="STOP">STOP</option>
                </select>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <h2 className="mb-1 mt-10 text-lg font-bold sm:text-xl">What&apos;s at stake</h2>
      <p className="mb-4 text-xs text-purple">
        [Our per-order model; gross margin is our assumption until TechnoSport shares its cost sheet]
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        <Card icon={IndianRupee} title="Upside in general trade">
          <div className="text-2xl font-extrabold text-orange">~Rs 4.8 Cr a year</div>
          <p className="mt-1 text-sm">for each 1-point rise in women&apos;s share of general trade (1% of Rs 480 Cr)</p>
        </Card>
        <Card icon={ShoppingBag} title="Per Rs 620 website order">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-purple">
                <th className="pb-1 text-left font-semibold">Gross margin</th>
                <th className="pb-1 text-right font-semibold">Contribution</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["35%", "Rs 52"],
                ["45%", "Rs 99"],
                ["55%", "Rs 146"],
              ].map(([m, c]) => (
                <tr key={m} className="border-t border-white">
                  <td className="py-1.5">{m}</td>
                  <td className="py-1.5 text-right font-bold">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card icon={Boxes} title="All new stock at cost">
          <p className="mb-2 text-sm">700 units: 350 XS + 350 for 2 new styles</p>
          <table className="w-full text-sm">
            <tbody>
              {[
                ["35% margin", "Rs 2.69 lakh"],
                ["45% margin", "Rs 2.27 lakh"],
                ["55% margin", "Rs 1.86 lakh"],
              ].map(([m, c]) => (
                <tr key={m} className="border-t border-white">
                  <td className="py-1.5">{m}</td>
                  <td className="py-1.5 text-right font-bold">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
      <p className="mt-4 flex gap-2 rounded-xl bg-card p-4 text-xs text-purple">
        <Info className="h-4 w-4 shrink-0" />
        <span>
          Assumptions: Rs 620 price, 20% returns, Rs 90 shipping, Rs 60 per return, 2.5% website fee, 5% GST. Contribution per
          order, not EBITDA.
        </span>
      </p>
    </div>
  );
}
