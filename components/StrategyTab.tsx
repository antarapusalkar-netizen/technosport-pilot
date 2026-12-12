"use client";

import { Search, Package, Megaphone, Flag, Sparkles, Check as CheckIcon, Boxes } from "lucide-react";
import { Callout, Card, Check, MiniProgress, Segmented, Source, inputClass, PageHeader } from "./ui";
import { Decision, useStore } from "@/lib/store";
import { P1, P2, P3, P4, PLAN_SRC, Group } from "@/lib/plan";
import NextStepCard from "./NextStepCard";

function Timeline({ stages, fraction }: { stages: { label: string; done: boolean }[]; fraction: number }) {
  return (
    <div className="rounded-3xl bg-white p-5 ring-1 ring-ink/5 sm:p-6">
      <div className="mb-4 flex items-baseline justify-between">
        <span className="text-sm font-semibold">Pilot progress</span>
        <span className="text-xs text-muted">{Math.round(fraction * 100)}% of steps done</span>
      </div>
      <div className="relative mx-3 h-2 rounded-full bg-panel">
        <div className="absolute inset-y-0 left-0 rounded-full bg-orange transition-all" style={{ width: `${fraction * 100}%` }} />
        {stages.map((s, i) => (
          <div
            key={s.label}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(i / (stages.length - 1)) * 100}%` }}
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-white ${
                s.done ? "bg-navy text-white" : fraction * (stages.length - 1) >= i ? "bg-orange" : "bg-panel ring-ink/10"
              }`}
            >
              {s.done && <CheckIcon className="h-3.5 w-3.5" aria-hidden />}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-5 grid text-center text-xs" style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}>
        {stages.map((s, i) => (
          <div
            key={s.label}
            className={`${i === 0 ? "text-left" : i === stages.length - 1 ? "text-right" : ""} ${s.done ? "font-semibold" : "text-muted"}`}
          >
            {s.label}
          </div>
        ))}
      </div>
    </div>
  );
}

function Objective({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-sm">
      <span className="font-semibold">Objective: </span>
      {children}
    </p>
  );
}

function Outcome({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <Callout label={label}>{children}</Callout>
    </div>
  );
}

export default function StrategyTab() {
  const { state, update } = useStore();
  const st = state.strategy;
  const set = (fn: (s: typeof st) => void) => update((a) => fn(a.strategy));
  const c = (a: boolean[]) => a.filter(Boolean).length;

  const decided = st.skus.filter((k) => k.decision !== "").length;
  const scale = st.skus.filter((k) => k.decision === "scale");
  const stop = st.skus.filter((k) => k.decision === "stop");
  const notYet = st.skus.length - decided;
  const skuName = (i: number) => st.skus[i].name.trim() || `SKU ${i + 1}`;

  // Progress across the 180 days
  const items = [
    [c(st.p1), st.p1.length],
    [c(st.p2), st.p2.length],
    [c(st.p3), st.p3.length],
    [c(st.p4) + decided, st.p4.length + st.skus.length],
  ];
  const fraction = items.reduce((s, [d]) => s + d, 0) / items.reduce((s, [, t]) => s + t, 0);
  const full = (i: number) => items[i][0] === items[i][1];
  const stages = [
    { label: "Day 0", done: st.p1[0] },
    { label: "Day 30", done: full(0) },
    { label: "Day 90", done: full(1) },
    { label: "Day 120", done: full(2) },
    { label: "Day 180", done: full(3) },
  ];

  // Phase 2 and 3 store their ticks as one flat list, shown in groups.
  const groups = (gs: Group[], key: "p2" | "p3", extra?: (idx: number) => React.ReactNode) => {
    let idx = 0;
    return gs.map((g) => (
      <div key={g.title} className="mt-3">
        <p className="mb-1 text-sm font-semibold">{g.title}</p>
        {g.items.map((t) => {
          const i = idx++;
          return (
            <div key={t}>
              <Check checked={st[key][i]} onChange={(v) => set((s) => void (s[key][i] = v))}>
                {t}
              </Check>
              {extra?.(i)}
            </div>
          );
        })}
      </div>
    ));
  };
  const ebosIdx = P2.groups[0].items.length + P2.groups[1].items.length; // "Select five best-performing EBOs"

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageHeader kicker="The solution roadmap" title="A 180-day plan to grow women's wear" hand="Four phases, one pilot, one scale-or-stop decision." />
      <Timeline stages={stages} fraction={fraction} />
      <NextStepCard />

      {/* Phase 1 */}
      <Card kicker={P1.kicker} title={P1.title} icon={Search} accent="lavender">
        <Objective>{P1.objective}</Objective>
        <MiniProgress done={c(st.p1)} total={st.p1.length} />
        {P1.items.map((t, i) => (
          <Check key={t} checked={st.p1[i]} onChange={(v) => set((s) => void (s.p1[i] = v))}>
            {t}
          </Check>
        ))}
        <Source>{PLAN_SRC}</Source>
      </Card>

      {/* Phase 2 */}
      <Card kicker={P2.kicker} title={P2.title} icon={Package} accent="peach">
        <Objective>{P2.objective}</Objective>
        <MiniProgress done={c(st.p2)} total={st.p2.length} />
        {groups(P2.groups, "p2", (i) =>
          i === ebosIdx ? (
            <label className="mb-2 ml-9 block text-xs text-muted">
              Pilot EBOs (separate with commas)
              <input
                className={`${inputClass} mt-1`}
                value={st.pilotStores}
                placeholder="Type the five EBO names"
                onChange={(e) => set((s) => void (s.pilotStores = e.target.value))}
              />
            </label>
          ) : null
        )}
        <div className="mt-4 rounded-2xl bg-panel p-4">
          <div className="mb-2 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">
            <Boxes className="h-4 w-4" aria-hidden /> Pilot inventory
          </div>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm">
            <span><b className="text-2xl font-black">3</b> improved SKUs</span>
            <span className="text-muted">×</span>
            <span><b className="text-2xl font-black">5</b> selected EBOs</span>
            <span className="text-muted">×</span>
            <span><b className="text-2xl font-black">500</b> units per SKU per EBO</span>
            <span className="text-muted">=</span>
            <span className="bg-orange px-2 py-1 text-white"><b className="font-display text-2xl font-extrabold">7,500</b> units</span>
          </div>
        </div>
        <Outcome label="Phase 2 outcome">{P2.outcome}</Outcome>
        <Source>{PLAN_SRC}</Source>
      </Card>

      {/* Phase 3 */}
      <Card kicker={P3.kicker} title={P3.title} icon={Megaphone} accent="lavender">
        <Objective>{P3.objective}</Objective>
        <MiniProgress done={c(st.p3)} total={st.p3.length} />
        {groups(P3.groups, "p3")}
        <div className="mt-4 rounded-2xl bg-panel p-4 text-sm">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">Pilot success metrics</div>
          <ul className="mt-2 space-y-1">
            {P3.metrics.map((m) => (
              <li key={m}>• {m}</li>
            ))}
          </ul>
        </div>
        <Outcome label="Phase 3 outcome">{P3.outcome}</Outcome>
        <Source>{PLAN_SRC}</Source>
      </Card>

      {/* Phase 4 */}
      <Card kicker={P4.kicker} title={P4.title} icon={Flag} accent="mint">
        <Objective>{P4.objective}</Objective>
        <MiniProgress done={c(st.p4)} total={st.p4.length} />
        {P4.items.map((t, i) => (
          <Check key={t} checked={st.p4[i]} onChange={(v) => set((s) => void (s.p4[i] = v))}>
            {t}
          </Check>
        ))}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="border-2 border-orange bg-white p-4 text-sm">
            <div className="font-display font-extrabold text-orange-ink">PATH 01 - SCALE</div>
            <div className="mt-1 font-semibold text-muted">Products that:</div>
            <ul className="mt-1 space-y-0.5">
              {P4.scale.map((x) => (
                <li key={x}>• {x}</li>
              ))}
            </ul>
            <div className="-mx-4 -mb-4 mt-3 bg-orange px-4 py-3 font-bold text-white">Decision: expand winning products across more outlets and channels.</div>
          </div>
          <div className="border-t-[6px] border-[#555] bg-coral p-4 text-sm">
            <div className="font-display font-extrabold">PATH 02 - DISCONTINUE</div>
            <div className="mt-1 font-semibold text-muted">Products that:</div>
            <ul className="mt-1 space-y-0.5">
              {P4.stop.map((x) => (
                <li key={x}>• {x}</li>
              ))}
            </ul>
            <div className="-mx-4 -mb-4 mt-3 bg-black px-4 py-3 font-bold text-white">Decision: stop further investment and redirect resources.</div>
          </div>
        </div>
        <p className="mt-3 text-sm text-muted">{P4.rule}</p>

        <ol className="mt-4 space-y-3">
          {st.skus.map((k, i) => (
            <li key={i} className="rounded-2xl bg-panel p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <input
                  className={`${inputClass} sm:max-w-[16rem]`}
                  value={k.name}
                  placeholder={`SKU ${i + 1} name`}
                  aria-label={`SKU ${i + 1} name`}
                  onChange={(e) => set((s) => void (s.skus[i].name = e.target.value))}
                />
                <Segmented<Decision>
                  label={`SKU ${i + 1} decision`}
                  value={k.decision}
                  onChange={(v) => set((s) => void (s.skus[i].decision = v))}
                  options={[
                    { value: "scale", label: "Scale", tone: "mint" },
                    { value: "stop", label: "Discontinue", tone: "coral" },
                    { value: "", label: "Not yet", tone: "lavender" },
                  ]}
                />
              </div>
              <input
                className={`${inputClass} mt-3`}
                value={k.notes}
                placeholder="Notes (optional)"
                aria-label={`SKU ${i + 1} notes`}
                onChange={(e) => set((s) => void (s.skus[i].notes = e.target.value))}
              />
            </li>
          ))}
        </ol>

        <div className={`mt-5 rounded-3xl p-6 ${scale.length ? "bg-mint" : stop.length === st.skus.length ? "bg-coral" : "bg-peach"}`} aria-live="polite">
          <div className="flex items-center gap-2 text-sm">
            <Sparkles className="h-4 w-4" aria-hidden />
            {decided} of {st.skus.length} SKUs decided
            {notYet > 0 && <span className="text-ink/70">· {notYet} not decided yet</span>}
          </div>
          <div className="mt-1 text-3xl font-black tracking-tight">
            {scale.length} to scale · {stop.length} to discontinue
          </div>
          <div className="mt-3 border-t border-ink/10 pt-3 text-sm">
            {scale.length > 0 && `Scale: ${st.skus.map((k, i) => (k.decision === "scale" ? skuName(i) : "")).filter(Boolean).join(", ")}. `}
            {stop.length > 0 && `Discontinue: ${st.skus.map((k, i) => (k.decision === "stop" ? skuName(i) : "")).filter(Boolean).join(", ")}. `}
            Build a women&apos;s wear portfolio around products women want to buy, and invest behind the ones that prove they can grow.
          </div>
        </div>
        <Source>{PLAN_SRC}</Source>
      </Card>
    </div>
  );
}
