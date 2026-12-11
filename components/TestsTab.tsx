"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, Plus, RotateCcw, X, CheckCircle2, OctagonX } from "lucide-react";
import { StatusChip } from "./ui";
import { activeSet, computedStatuses, useStore } from "@/lib/store";
import { SAMPLE_VALUES, Status, toNum } from "@/lib/tests";

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex items-center gap-3 rounded-xl bg-card px-4 py-2.5 text-sm font-semibold"
    >
      <span className={`relative h-6 w-11 rounded-full transition ${on ? "bg-orange" : "bg-purple/30"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
      </span>
      Show sample numbers
    </button>
  );
}

export default function TestsTab() {
  const { state, update } = useStore();
  const set = activeSet(state);
  const key = state.showSample ? "sample" : "real";
  const results = computedStatuses(state);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold sm:text-xl">Six tests</h2>
        <div className="flex flex-wrap items-center gap-2">
          {state.showSample && (
            <button
              onClick={() =>
                update((s) => {
                  s.sample = { vals: JSON.parse(JSON.stringify(SAMPLE_VALUES)), logs: {}, manual: {} };
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-purple ring-1 ring-purple/20 hover:bg-card"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset sample
            </button>
          )}
          <Toggle
            on={state.showSample}
            onChange={(v) =>
              update((s) => {
                s.showSample = v;
              })
            }
          />
        </div>
      </div>

      {state.showSample ? (
        <div className="mb-5 flex items-center gap-3 rounded-xl border-2 border-yellow-400 bg-yellow-100 p-4 font-bold text-yellow-900">
          <AlertTriangle className="h-5 w-5 shrink-0" /> SAMPLE NUMBERS for demo only. Not real results.
        </div>
      ) : (
        <div className="mb-5 rounded-xl bg-card p-4 text-sm text-purple">
          Real mode: enter TechnoSport&apos;s own numbers. They are saved in this browser. Use Export to share them.
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        {results.map(({ def, status, note }) => {
          const vals = set.vals[def.id] ?? {};
          const logs = set.logs[def.id] ?? [];
          const chartData = logs
            .map((l) => ({ week: toNum(l.week), value: toNum(l.value) }))
            .filter((d) => d.week !== null && d.value !== null)
            .sort((a, b) => (a.week as number) - (b.week as number));
          const anyNum = def.fields.some((f) => toNum(vals[f.key]) !== null);
          return (
            <section key={def.id} className="flex flex-col rounded-2xl bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-base font-extrabold">
                  <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs text-white">
                    {def.id}
                  </span>
                  {def.title}
                </h3>
                <StatusChip status={status} />
              </div>
              <p className="mt-2 text-sm">
                <span className="font-semibold">We measure:</span> {def.measure}
              </p>
              <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <div className="flex gap-2 rounded-xl bg-white p-3">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />
                  <span>
                    <b>Pass:</b> {def.pass}
                  </span>
                </div>
                <div className="flex gap-2 rounded-xl bg-white p-3">
                  <OctagonX className="h-4 w-4 shrink-0 text-red-600" />
                  <span>
                    <b>Stop:</b> {def.stop}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {def.fields.map((f) => (
                  <label key={f.key} className="block text-xs font-semibold text-purple">
                    {f.label}
                    <div className="mt-1 flex items-center rounded-lg border border-purple/20 bg-white focus-within:border-orange focus-within:ring-2 focus-within:ring-orange/30">
                      {f.unit === "Rs" && <span className="pl-3 text-sm text-purple">Rs</span>}
                      <input
                        inputMode="decimal"
                        value={vals[f.key] ?? ""}
                        placeholder="-"
                        onChange={(e) =>
                          update((s) => {
                            const t = s[key];
                            t.vals[def.id] = { ...(t.vals[def.id] ?? {}), [f.key]: e.target.value };
                          })
                        }
                        className="w-full min-w-0 rounded-lg bg-transparent px-3 py-2 text-sm font-normal text-navy focus:outline-none"
                      />
                      {f.unit === "%" && <span className="pr-3 text-sm text-purple">%</span>}
                    </div>
                  </label>
                ))}
              </div>
              <p className="mt-2 text-xs text-purple">{note}</p>

              {def.manualFallback && !anyNum && (
                <div className="mt-3">
                  <div className="mb-1 text-xs font-semibold text-purple">No numbers yet? Pick a status:</div>
                  <div className="grid grid-cols-3 gap-2">
                    {(["PASS", "BETWEEN", "STOP"] as Status[]).map((s) => (
                      <button
                        key={s}
                        onClick={() =>
                          update((st) => {
                            const cur = st[key].manual[def.id];
                            st[key].manual[def.id] = cur === s ? "" : s;
                          })
                        }
                        aria-pressed={set.manual[def.id] === s}
                        className={`rounded-lg px-2 py-2 text-xs font-bold ring-1 ${
                          set.manual[def.id] === s ? "bg-navy text-white ring-navy" : "bg-white ring-navy/20"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Weekly log */}
              <div className="mt-4 rounded-xl bg-white p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-purple">Weekly log: {def.logLabel}</span>
                  <button
                    onClick={() =>
                      update((s) => {
                        const t = s[key];
                        const rows = t.logs[def.id] ?? [];
                        const lastWeek = rows.reduce((m, r) => Math.max(m, toNum(r.week) ?? 0), 0);
                        t.logs[def.id] = [...rows, { week: String(lastWeek + 1), value: "" }];
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-card px-2 py-1 text-xs font-semibold hover:bg-purple/10"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add week
                  </button>
                </div>
                {logs.length === 0 ? (
                  <p className="text-xs text-purple/70">No weeks logged yet.</p>
                ) : (
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-xs text-purple">
                        <th className="w-20 pb-1 font-semibold">Week</th>
                        <th className="pb-1 font-semibold">Value</th>
                        <th className="w-8" />
                      </tr>
                    </thead>
                    <tbody>
                      {logs.map((row, idx) => (
                        <tr key={idx}>
                          {(["week", "value"] as const).map((k) => (
                            <td key={k} className="pr-2 pb-1">
                              <input
                                inputMode="decimal"
                                value={row[k]}
                                aria-label={k}
                                onChange={(e) =>
                                  update((s) => {
                                    s[key].logs[def.id][idx][k] = e.target.value;
                                  })
                                }
                                className="w-full rounded-md border border-purple/20 px-2 py-1 text-sm focus:border-orange focus:outline-none"
                              />
                            </td>
                          ))}
                          <td className="pb-1">
                            <button
                              aria-label="Remove week"
                              onClick={() =>
                                update((s) => {
                                  s[key].logs[def.id].splice(idx, 1);
                                })
                              }
                              className="rounded p-1 text-purple/60 hover:bg-red-50 hover:text-red-600"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {chartData.length > 0 && (
                  <div className="mt-2 h-36">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                        <CartesianGrid stroke="#EFEEF5" />
                        <XAxis dataKey="week" type="number" domain={["dataMin", "dataMax"]} allowDecimals={false} tick={{ fontSize: 11, fill: "#44377B" }} />
                        <YAxis tick={{ fontSize: 11, fill: "#44377B" }} />
                        <Tooltip labelFormatter={(w) => `Week ${w}`} formatter={(v) => [v, def.logLabel]} />
                        <Line type="monotone" dataKey="value" stroke="#FF7B00" strokeWidth={2.5} dot={{ r: 3 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-6 rounded-xl bg-card p-4 text-xs text-purple">
        Test sizes to read a result (80% power, 5% error): fit test about 1,448 orders per group; XS about 174 units per group. At
        least 4 weeks of data per call. [Our calculation]
      </p>
    </div>
  );
}
