"use client";

import { ClipboardList, Search, Package, TrendingUp, Flag, DoorOpen, Sparkles, CircleAlert, Check as CheckIcon } from "lucide-react";
import { Card, Check, MiniProgress, Segmented, Source, inputClass, PageHeader } from "./ui";
import { TestResult, YesNo, useStore } from "@/lib/store";
import NextStepCard from "./NextStepCard";

const PLAN_SRC = "our pilot plan, MESA project, Dec 2026";

export const DAY0 = [
  "One owner at TechnoSport",
  "3–5 own stores and 10–15 hero general-trade retailers",
  "Sales by size and style",
  "Return reasons",
  "Cost sheet and lead time",
];

export const P1 = [
  "Pick 3–5 own stores and 10–15 hero retailers",
  "Pull size-wise sales and return reasons",
  "Survey women",
  "Add measurements and a size guide to the top women's product pages",
];

export const XS_SIGNALS = [
  "S sells out fastest",
  "S is returned as “too big”",
  "Women say S is too big",
  "Stores log XS requests",
];

export const P3 = [
  "Sell online, in stores and at the hero retailers",
  "Read the results weekly against the baseline",
  "At least 4 weeks of data",
];

export const TESTS = [
  { name: "Fit info", line: "Size returns fall (assumed baseline 20% → 16%)", src: "assumed baseline, " + PLAN_SRC },
  { name: "XS", line: "XS sells and returns like S" },
  { name: "New styles", line: "New styles sell at least as well as the range average" },
  { name: "Store fit checks", line: "Store fit checks turn more try-ons into sales" },
  { name: "Hero retailers", line: "Hero retailers reorder more women's than similar shops" },
  { name: "Exchanges", line: "Exchanges raise earnings per order" },
];

type P2Item = { key: string; label: string; note?: string };

export function phase2Items(xsGo: boolean, styles: YesNo): P2Item[] {
  const items: P2Item[] = [];
  if (xsGo) items.push({ key: "xs", label: "Make the XS batch", note: "about 350 pieces" });
  if (styles === "yes") items.push({ key: "styles", label: "Make the new-style batch", note: "about 350 pieces" });
  items.push(
    { key: "racks", label: "Set up women's racks and size guides at the hero retailers" },
    { key: "train", label: "Train fit-check staff in the pilot stores" },
    { key: "exchange", label: "Start free size exchange on pieces above ₹999" }
  );
  return items;
}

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
      <div className="mt-5 grid grid-cols-4 text-center text-xs">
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

export default function StrategyTab() {
  const { state, update } = useStore();
  const st = state.strategy;
  const set = (fn: (s: typeof st) => void) => update((a) => fn(a.strategy));

  const xsCount = st.xs.filter(Boolean).length;
  const xsGo = xsCount >= 2;
  const gate30Answered = st.stylesMissing !== "";
  const p2 = phase2Items(xsGo, st.stylesMissing);
  const p2Done = p2.filter((i) => st.p2[i.key]).length;

  const passes = st.tests.filter((t) => t.result === "pass");
  const fails = st.tests.filter((t) => t.result === "fail");
  const notYet = st.tests.filter((t) => t.result === "").length;
  const names = (r: TestResult) => TESTS.filter((_, i) => st.tests[i].result === r).map((t) => t.name);

  // Progress across the 90 days
  const c = (a: boolean[]) => a.filter(Boolean).length;
  const items = [
    [c(st.day0), DAY0.length],
    [c(st.p1) + (gate30Answered ? 1 : 0), P1.length + 1],
    [(gate30Answered ? p2Done : 0) + (st.gate60 === "yes" ? 1 : 0), p2.length + 1],
    [c(st.p3) + (6 - notYet), P3.length + 6],
  ];
  const fraction = items.reduce((s, [d]) => s + d, 0) / items.reduce((s, [, t]) => s + t, 0);
  const stages = [
    { label: "Day 0", done: items[0][0] === items[0][1] },
    { label: "Day 30", done: items[1][0] === items[1][1] },
    { label: "Day 60", done: items[2][0] === items[2][1] },
    { label: "Day 90", done: items[3][0] === items[3][1] },
  ];

  const result =
    passes.length >= 5
      ? { tone: "bg-mint", head: "SCALE", text: "All own stores, marketplaces, more retailers" }
      : passes.length >= 3
      ? { tone: "bg-peach", head: "FIX", text: "Fix what failed, run 60 more days" }
      : { tone: "bg-coral", head: "STOP", text: "At most about ₹2.7 lakh was at risk" };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageHeader kicker="The 90-day plan" title="Test first, then bet on stock" />
      <Timeline stages={stages} fraction={fraction} />
      <NextStepCard />

      {/* Day 0 */}
      <Card kicker="Day 0" title="What we need to start" icon={ClipboardList} accent="lavender">
        <MiniProgress done={c(st.day0)} total={DAY0.length} />
        {DAY0.map((t, i) => (
          <Check key={t} checked={st.day0[i]} onChange={(v) => set((s) => void (s.day0[i] = v))}>
            {t}
          </Check>
        ))}
        <Source>{PLAN_SRC}</Source>
      </Card>

      {/* Phase 1 */}
      <Card kicker="Phase 1 · Days 1–30" title="Find out" icon={Search} accent="lavender">
        <MiniProgress done={c(st.p1)} total={P1.length} />
        {P1.map((t, i) => (
          <div key={t}>
            <Check checked={st.p1[i]} onChange={(v) => set((s) => void (s.p1[i] = v))}>
              {t}
            </Check>
            {i === 0 && (
              <label className="mb-2 ml-9 block text-xs text-muted">
                Pilot own stores (separate with commas)
                <input
                  className={`${inputClass} mt-1`}
                  value={st.pilotStores}
                  placeholder="HSR Layout, …"
                  onChange={(e) => set((s) => void (s.pilotStores = e.target.value))}
                />
              </label>
            )}
          </div>
        ))}
        <Source>{PLAN_SRC}</Source>
      </Card>

      {/* Day-30 gate */}
      <Card kicker="Day-30 gate" title="Go / no-go on XS and new styles" icon={DoorOpen} accent="peach">
        <p className="mb-1 text-sm font-medium">Which XS signals do you see?</p>
        {XS_SIGNALS.map((t, i) => (
          <Check key={t} checked={st.xs[i]} onChange={(v) => set((s) => void (s.xs[i] = v))}>
            ({i + 1}) {t}
          </Check>
        ))}
        <div className={`mt-3 rounded-2xl p-4 text-sm ${xsGo ? "bg-mint" : "bg-panel"}`} aria-live="polite">
          <div className="text-xs text-muted">{xsCount} of 4 signals ticked</div>
          <div className="mt-1 font-semibold">
            {xsGo
              ? "Make XS: about 350 pieces on 2–3 bestselling leggings (about ₹0.9–1.3 lakh at cost)"
              : "Skip XS for now: put the effort into fit info"}
          </div>
          {xsGo && <Source>{PLAN_SRC} (team estimate)</Source>}
        </div>

        <div className="mt-5">
          <p className="mb-2 text-sm font-medium">Did the survey and sales show missing styles?</p>
          <Segmented<YesNo>
            label="Missing styles"
            value={st.stylesMissing}
            onChange={(v) => set((s) => void (s.stylesMissing = v))}
            options={[
              { value: "yes", label: "Yes", tone: "mint" },
              { value: "no", label: "No", tone: "lavender" },
            ]}
          />
          {st.stylesMissing === "yes" && (
            <label className="mt-3 block text-xs text-muted">
              Which styles
              <input
                className={`${inputClass} mt-1`}
                value={st.stylesText}
                placeholder="Type the styles women asked for"
                onChange={(e) => set((s) => void (s.stylesText = e.target.value))}
              />
            </label>
          )}
          {st.stylesMissing !== "" && (
            <p className="mt-3 text-sm text-muted">
              {st.stylesMissing === "yes"
                ? "Added to Phase 2: make about 350 new-style pieces."
                : "No new-style batch in Phase 2."}
            </p>
          )}
        </div>
      </Card>

      {/* Phase 2 */}
      <Card
        kicker="Phase 2 · Days 31–60"
        title="Make and place"
        icon={Package}
        accent="lavender"
        locked={!gate30Answered}
        lockedText="Answer the Day-30 gate above (missing styles: Yes or No) to unlock Phase 2."
      >
        <MiniProgress done={p2Done} total={p2.length} />
        {p2.map((it) => (
          <Check key={it.key} checked={Boolean(st.p2[it.key])} onChange={(v) => set((s) => void (s.p2[it.key] = v))}>
            {it.label}
            {it.note && <span className="text-muted"> ({it.note})</span>}
            {it.key === "styles" && st.stylesText.trim() && <span className="text-muted">: {st.stylesText.trim()}</span>}
          </Check>
        ))}
        <Source>{PLAN_SRC}</Source>

        <div className="mt-5 rounded-2xl bg-panel p-4">
          <p className="mb-2 text-sm font-medium">Day-60 gate: Is everything live by day 60?</p>
          <Segmented<YesNo>
            label="Everything live by day 60"
            value={st.gate60}
            onChange={(v) => set((s) => void (s.gate60 = v))}
            options={[
              { value: "yes", label: "Yes", tone: "mint" },
              { value: "no", label: "No", tone: "coral" },
            ]}
          />
          {st.gate60 === "no" && (
            <p className="mt-3 flex items-center gap-2 rounded-xl bg-coral/60 px-3 py-2 text-sm">
              <CircleAlert className="h-4 w-4 shrink-0" /> A late batch moves Phase 3 back.
            </p>
          )}
        </div>
      </Card>

      {/* Phase 3 */}
      <Card kicker="Phase 3 · Days 61–90" title="Sell and read" icon={TrendingUp} accent="lavender">
        <MiniProgress done={c(st.p3)} total={P3.length} />
        {P3.map((t, i) => (
          <Check key={t} checked={st.p3[i]} onChange={(v) => set((s) => void (s.p3[i] = v))}>
            {t}
          </Check>
        ))}
        <Source>{PLAN_SRC}</Source>
      </Card>

      {/* Day-90 decision */}
      <Card kicker="Day 90" title="Decision: six tests" icon={Flag} accent="mint">
        <ol className="space-y-3">
          {TESTS.map((t, i) => {
            const r = st.tests[i];
            return (
              <li key={t.name} className="rounded-2xl bg-panel p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold">
                      {i + 1}. {t.name}
                    </div>
                    <div className="text-sm text-muted">Pass line: {t.line}</div>
                    {t.src && <Source>{t.src}</Source>}
                  </div>
                  <Segmented<TestResult>
                    label={`Test ${i + 1} result`}
                    value={r.result}
                    onChange={(v) => set((s) => void (s.tests[i].result = v))}
                    options={[
                      { value: "pass", label: "Pass", tone: "mint" },
                      { value: "fail", label: "Fail", tone: "coral" },
                      { value: "", label: "Not yet", tone: "lavender" },
                    ]}
                  />
                </div>
                <input
                  className={`${inputClass} mt-3`}
                  value={r.notes}
                  placeholder="Notes (optional)"
                  aria-label={`Test ${i + 1} notes`}
                  onChange={(e) => set((s) => void (s.tests[i].notes = e.target.value))}
                />
              </li>
            );
          })}
        </ol>

        <div className={`mt-5 rounded-3xl ${result.tone} p-6`} aria-live="polite">
          <div className="flex items-center gap-2 text-sm">
            <Sparkles className="h-4 w-4" aria-hidden />
            {passes.length} of 6 tests pass
            {notYet > 0 && <span className="text-ink/70">· provisional, {notYet} not read yet</span>}
          </div>
          <div className="mt-1 text-3xl font-black tracking-tight">{result.head}</div>
          <div className="text-base">{result.text}</div>
          <div className="mt-3 border-t border-ink/10 pt-3 text-sm">
            <span className="font-medium">Why: </span>
            {passes.length > 0 ? `Passed: ${names("pass").join(", ")}. ` : "No test has passed yet. "}
            {fails.length > 0 && `Failed: ${names("fail").join(", ")}. `}
            {notYet > 0 && `Not yet: ${names("").join(", ")}. `}
            Rule: 5–6 pass = scale, 3–4 = fix, 0–2 = stop.
          </div>
          {result.head === "STOP" && <Source>{PLAN_SRC} (worst case)</Source>}
        </div>
      </Card>
    </div>
  );
}
