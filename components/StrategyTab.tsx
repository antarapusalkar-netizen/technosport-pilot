"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles, Check as CheckIcon, Boxes, Play, FlaskConical, ChevronLeft, ChevronRight, Target } from "lucide-react";
import { Callout, Segmented, Source, inputClass, PageHeader } from "./ui";
import { Decision, useStore } from "@/lib/store";
import { P1, P2, P3, P4, PLAN_SRC, Group } from "@/lib/plan";
import { PHASES, demoState, phaseAt } from "@/lib/demoData";
import { confetti, takeDemoRequest } from "@/lib/confetti";
import NextStepCard from "./NextStepCard";
import DemoPlayer from "./DemoPlayer";

const META = [P1, P2, P3, P4];

/* ---------- the winding road ---------- */

const ROAD = "M 40 170 C 160 170, 160 60, 260 60 S 380 170, 480 170 S 600 60, 760 60";
const VB_W = 800;
const VB_H = 220;

function Journey({
  progress,
  phaseFrac,
  selected,
  onSelect,
}: {
  progress: number;
  phaseFrac: number[];
  selected: number;
  onSelect: (i: number) => void;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(0);
  useEffect(() => setLen(pathRef.current?.getTotalLength() ?? 0), []);
  const at = (f: number) => {
    const p = pathRef.current;
    if (!p || !len) return { x: 40 + f * 720, y: 120 };
    const pt = p.getPointAtLength(Math.max(0, Math.min(1, f)) * len);
    return { x: pt.x, y: pt.y };
  };
  const pos = (f: number) => {
    const { x, y } = at(f);
    return { left: `${(x / VB_W) * 100}%`, top: `${(y / VB_H) * 100}%` };
  };
  const current = phaseFrac.findIndex((f) => f < 1);

  return (
    <div className="relative w-full" style={{ aspectRatio: `${VB_W} / ${VB_H}` }}>
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <path d={ROAD} fill="none" stroke="#FBE4E1" strokeWidth="26" strokeLinecap="round" />
        <path
          ref={pathRef}
          d={ROAD}
          fill="none"
          stroke="#EC5043"
          strokeWidth="26"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - progress}
          style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(.2,.8,.2,1)" }}
        />
        <path d={ROAD} fill="none" stroke="white" strokeWidth="3" strokeDasharray="2 14" strokeLinecap="round" opacity="0.9" />
      </svg>

      {/* start flag */}
      <div className="absolute -translate-x-1/2 -translate-y-1/2" style={pos(0)}>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-base shadow ring-2 ring-orange/30 sm:h-10 sm:w-10 sm:text-lg">🏁</span>
        <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold text-muted sm:text-xs">Day 0</span>
      </div>

      {/* phase stops */}
      {PHASES.map((p, i) => {
        const done = phaseFrac[i] >= 1;
        const now = i === current;
        const above = i % 2 === 0; // labels sit away from the road
        return (
          <button
            key={p.n}
            type="button"
            onClick={() => onSelect(i)}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={pos((i + 1) / 4)}
            aria-label={`Open Phase ${p.n}: ${p.title}`}
          >
            <span
              className={`relative flex h-10 w-10 items-center justify-center rounded-full text-lg shadow-md transition hover:scale-110 sm:h-14 sm:w-14 sm:text-2xl ${
                done ? "bg-orange" : "bg-white"
              } ${selected === i ? "ring-4 ring-orange/40" : "ring-2 ring-orange/20"} ${now ? "animate-[floaty_2.4s_ease-in-out_infinite]" : ""}`}
            >
              {p.emoji}
              {done && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white ring-2 ring-white">
                  <CheckIcon className="h-3 w-3" strokeWidth={4} />
                </span>
              )}
            </span>
            <span
              className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold sm:text-xs ${above ? "bottom-full mb-1.5" : "top-full mt-1.5"} ${
                selected === i ? "text-orange-ink" : "text-muted"
              }`}
            >
              Day {p.to}
            </span>
          </button>
        );
      })}

      {/* the runner */}
      <div
        className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[85%] transition-all duration-500 ease-out"
        style={pos(progress)}
        aria-hidden
      >
        <span className="block -scale-x-100 text-2xl drop-shadow sm:text-4xl">🏃‍♀️</span>
      </div>
    </div>
  );
}

function Ring({ fraction }: { fraction: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-16 w-16 shrink-0">
      <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" aria-hidden>
        <circle cx="32" cy="32" r={r} fill="none" stroke="#FBE4E1" strokeWidth="8" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke="#EC5043"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - fraction)}
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-sm font-extrabold">{Math.round(fraction * 100)}%</span>
    </div>
  );
}

/* ---------- small pieces ---------- */

function Tick({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`group flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition ${
        checked ? "bg-[#FFF1EE]" : "bg-white ring-1 ring-ink/5 hover:-translate-y-px hover:ring-orange/40"
      }`}
    >
      <span
        className={`mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
          checked ? "tick-pop border-orange bg-orange text-white" : "border-ink/20 bg-white group-hover:border-orange"
        }`}
      >
        {checked && <CheckIcon className="h-3 w-3" strokeWidth={4} aria-hidden />}
      </span>
      <span className={checked ? "text-ink/50 line-through decoration-orange/60" : ""}>{children}</span>
    </button>
  );
}

function Bubble({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-4 rounded-2xl bg-[#FFF1EE] p-4 text-sm">
      <div className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">{label}</div>
      {children}
    </div>
  );
}

function Toast({ text }: { text: string }) {
  return (
    <div className="pop-in pointer-events-none fixed inset-x-0 bottom-6 z-[2000] flex justify-center px-4" role="status">
      <div className="rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-xl">{text}</div>
    </div>
  );
}

/* ---------- the tab ---------- */

export default function StrategyTab() {
  const { state, update } = useStore();
  const [demoDay, setDemoDay] = useState<number | null>(null);
  const demo = demoDay !== null;
  const shown = demo ? demoState(demoDay, state) : state;
  const st = shown.strategy;
  const set = (fn: (s: typeof st) => void) => {
    if (!demo) update((a) => fn(a.strategy));
  };
  const onDay = useCallback((d: number) => setDemoDay(d), []);
  const startDemo = useCallback(() => {
    setDemoDay(0);
    window.setTimeout(() => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "start" }), 450);
  }, []);

  useEffect(() => {
    if (takeDemoRequest()) startDemo();
    const on = () => {
      takeDemoRequest();
      startDemo();
    };
    window.addEventListener("start-demo", on);
    return () => window.removeEventListener("start-demo", on);
  }, [startDemo]);

  const c = (a: boolean[]) => a.filter(Boolean).length;
  const decided = st.skus.filter((k) => k.decision !== "").length;
  const scale = st.skus.filter((k) => k.decision === "scale");
  const stop = st.skus.filter((k) => k.decision === "stop");
  const notYet = st.skus.length - decided;
  const skuName = (i: number) => st.skus[i].name.trim() || `SKU ${i + 1}`;

  const items = [
    [c(st.p1), st.p1.length],
    [c(st.p2), st.p2.length],
    [c(st.p3), st.p3.length],
    [c(st.p4) + decided, st.p4.length + st.skus.length],
  ];
  const phaseFrac = items.map(([d, t]) => d / t);
  const progress = phaseFrac.reduce((a, b) => a + b, 0) / 4;
  const stepsDone = items.reduce((s, [d]) => s + d, 0);
  const stepsAll = items.reduce((s, [, t]) => s + t, 0);
  const firstOpen = phaseFrac.findIndex((f) => f < 1);

  // Which phase is open: you can pick one; otherwise it follows your progress (or the demo).
  const [picked, setPicked] = useState<number | null>(null);
  const selected = demo ? phaseAt(demoDay).n - 1 : (picked ?? (firstOpen < 0 ? 3 : firstOpen));

  // Automation: finishing a phase throws confetti and moves you on to the next one.
  const [toast, setToast] = useState("");
  const doneCount = phaseFrac.filter((f) => f >= 1).length;
  const prev = useRef({ doneCount, demo });
  useEffect(() => {
    const was = prev.current;
    prev.current = { doneCount, demo };
    if (demo || was.demo !== demo || doneCount <= was.doneCount) return;
    confetti();
    if (firstOpen < 0) {
      setToast("🏆 All four phases done. Time to scale the winners!");
    } else {
      const next = PHASES[firstOpen];
      setToast(`🎉 Phase done! On to Phase ${next.n}: ${next.title} ${next.emoji}`);
      const t = window.setTimeout(() => setPicked(firstOpen), 1100);
      return () => window.clearTimeout(t);
    }
  }, [doneCount, demo, firstOpen]);
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const groups = (gs: Group[], key: "p2" | "p3", extra?: (idx: number) => React.ReactNode) => {
    let idx = 0;
    return gs.map((g) => (
      <div key={g.title} className="mt-4">
        <span className="mb-2 inline-block rounded-full bg-ink px-3 py-1 text-[11px] font-bold text-white">{g.title}</span>
        <div className="space-y-2">
          {g.items.map((t) => {
            const i = idx++;
            return (
              <div key={t}>
                <Tick checked={st[key][i]} onChange={(v) => set((s) => void (s[key][i] = v))}>
                  {t}
                </Tick>
                {extra?.(i)}
              </div>
            );
          })}
        </div>
      </div>
    ));
  };
  const ebosIdx = P2.groups[0].items.length + P2.groups[1].items.length; // "Select five best-performing EBOs"

  const ph = PHASES[selected];
  const meta = META[selected];
  const [done, total] = items[selected];

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageHeader kicker="The solution roadmap" title="A 180-day plan to grow women's wear" hand="Four phases, one pilot, one scale-or-stop decision." />

      {demo ? (
        <>
          <DemoPlayer day={demoDay} onDay={onDay} onExit={() => setDemoDay(null)} />
          <div className="flex items-center gap-2 rounded-2xl bg-[#FFF1EE] px-4 py-3 text-sm text-ink">
            <FlaskConical className="h-4 w-4 shrink-0 text-orange" aria-hidden />
            The journey below is following the demo. Your own ticks are safe and come back when you close the demo.
          </div>
        </>
      ) : (
        <button
          onClick={startDemo}
          className="group flex w-full items-center gap-4 rounded-3xl p-5 text-left text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl sm:p-6"
          style={{ background: "linear-gradient(120deg,#F47C70,#EC5043 45%,#C9372B)" }}
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-orange shadow transition group-hover:scale-110">
            <Play className="h-6 w-6 translate-x-0.5" aria-hidden />
          </span>
          <span className="flex-1">
            <span className="block font-display text-xl font-extrabold sm:text-2xl">Play the 180-day demo</span>
            <span className="block text-sm text-white/85">Watch the pilot run from Day 0 to Day 180 in about 20 seconds, using assumed data.</span>
          </span>
          <span className="hidden text-4xl transition group-hover:translate-x-1 sm:block" aria-hidden>
            🏃‍♀️
          </span>
        </button>
      )}

      {/* Journey */}
      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5 sm:p-6">
        <div className="flex items-center gap-4">
          <Ring fraction={stepsDone / stepsAll} />
          <div className="min-w-0">
            <div className="font-display text-lg font-extrabold leading-tight sm:text-xl">
              {firstOpen < 0 ? "Journey complete! 🏆" : `You're in Phase ${firstOpen + 1}: ${PHASES[firstOpen].title}`}
            </div>
            <div className="text-xs text-muted sm:text-sm">
              {stepsDone} of {stepsAll} steps done · tap a stop to open that phase
            </div>
          </div>
        </div>
        <div className="mt-8 px-3 pb-6 sm:mt-10 sm:px-6">
          <Journey progress={progress} phaseFrac={phaseFrac} selected={selected} onSelect={(i) => !demo && setPicked(i)} />
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PHASES.map((p, i) => {
            const on = selected === i;
            const f = phaseFrac[i];
            return (
              <button
                key={p.n}
                type="button"
                onClick={() => !demo && setPicked(i)}
                className={`rounded-2xl p-3 text-left transition ${on ? "bg-orange text-white shadow-md" : "bg-[#FFF6F4] hover:-translate-y-0.5 hover:bg-[#FFEDEA]"}`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className={on ? "text-white/80" : "text-muted"}>
                    P{p.n} · Days {p.from}–{p.to}
                  </span>
                  <span>{f >= 1 ? "✓" : p.emoji}</span>
                </div>
                <div className="mt-0.5 font-display text-sm font-extrabold leading-tight">{p.title}</div>
                <div className={`mt-2 h-1.5 overflow-hidden rounded-full ${on ? "bg-white/30" : "bg-orange/15"}`}>
                  <div className={`h-full rounded-full transition-all duration-500 ${on ? "bg-white" : "bg-orange"}`} style={{ width: `${f * 100}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <NextStepCard override={demo ? shown : undefined} />

      {/* The open phase */}
      <div key={selected} className="pop-in">
        <section className="relative overflow-hidden rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5 sm:p-6">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#FFF1EE]" aria-hidden />
          <div className="relative flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1EE] text-3xl">{ph.emoji}</span>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">{meta.kicker}</div>
              <h3 className="text-2xl font-extrabold leading-tight">{meta.title}</h3>
              <div className="mt-1 text-xs font-semibold text-muted">
                {done} of {total} done
              </div>
            </div>
          </div>
          <div className="relative mt-4 flex items-start gap-2 rounded-2xl bg-ink px-4 py-3 text-sm text-white">
            <Target className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden />
            <span>
              <b>Objective: </b>
              {meta.objective}
            </span>
          </div>

          <div className="relative mt-4">
            {selected === 0 && (
              <div className="space-y-2">
                {P1.items.map((t, i) => (
                  <Tick key={t} checked={st.p1[i]} onChange={(v) => set((s) => void (s.p1[i] = v))}>
                    {t}
                  </Tick>
                ))}
              </div>
            )}

            {selected === 1 && (
              <>
                {groups(P2.groups, "p2", (i) =>
                  i === ebosIdx ? (
                    <label className="mt-2 mb-1 ml-8 block text-xs text-muted">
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
                <Bubble label="Pilot inventory">
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      ["3", "improved SKUs"],
                      ["5", "selected EBOs"],
                      ["500", "units per SKU per EBO"],
                    ].map(([n, l], i) => (
                      <span key={l} className="flex items-center gap-2">
                        {i > 0 && <span className="font-bold text-orange">×</span>}
                        <span className="rounded-xl bg-white px-3 py-1.5 shadow-sm">
                          <b className="font-display text-xl font-extrabold">{n}</b> <span className="text-xs">{l}</span>
                        </span>
                      </span>
                    ))}
                    <span className="font-bold text-orange">=</span>
                    <span className="flex items-center gap-1.5 rounded-xl bg-orange px-3 py-1.5 text-white shadow">
                      <Boxes className="h-4 w-4" aria-hidden />
                      <b className="font-display text-xl font-extrabold">7,500</b> <span className="text-xs">units</span>
                    </span>
                  </div>
                </Bubble>
                <div className="mt-4">
                  <Callout label="Phase 2 outcome">{P2.outcome}</Callout>
                </div>
              </>
            )}

            {selected === 2 && (
              <>
                {groups(P3.groups, "p3")}
                <Bubble label="Pilot success metrics">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {P3.metrics.map((m) => {
                      const [h, ...rest] = m.split(":");
                      return (
                        <div key={m} className="rounded-xl bg-white p-3 shadow-sm">
                          <div className="font-bold">{h}</div>
                          <div className="text-xs text-muted">{rest.join(":").trim()}</div>
                        </div>
                      );
                    })}
                  </div>
                </Bubble>
                <div className="mt-4">
                  <Callout label="Phase 3 outcome">{P3.outcome}</Callout>
                </div>
              </>
            )}

            {selected === 3 && (
              <>
                <div className="space-y-2">
                  {P4.items.map((t, i) => (
                    <Tick key={t} checked={st.p4[i]} onChange={(v) => set((s) => void (s.p4[i] = v))}>
                      {t}
                    </Tick>
                  ))}
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="overflow-hidden rounded-2xl border-2 border-orange bg-white p-4 text-sm">
                    <div className="font-display font-extrabold text-orange-ink">PATH 01 · SCALE 🚀</div>
                    <div className="mt-1 font-semibold text-muted">Products that:</div>
                    <ul className="mt-1 space-y-0.5">
                      {P4.scale.map((x) => (
                        <li key={x}>• {x}</li>
                      ))}
                    </ul>
                    <div className="-mx-4 -mb-4 mt-3 bg-orange px-4 py-3 font-bold text-white">Decision: expand winning products across more outlets and channels.</div>
                  </div>
                  <div className="overflow-hidden rounded-2xl border-2 border-ink/20 bg-panel p-4 text-sm">
                    <div className="font-display font-extrabold">PATH 02 · DISCONTINUE</div>
                    <div className="mt-1 font-semibold text-muted">Products that:</div>
                    <ul className="mt-1 space-y-0.5">
                      {P4.stop.map((x) => (
                        <li key={x}>• {x}</li>
                      ))}
                    </ul>
                    <div className="-mx-4 -mb-4 mt-3 bg-ink px-4 py-3 font-bold text-white">Decision: stop further investment and redirect resources.</div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted">{P4.rule}</p>

                <ol className="mt-4 space-y-3">
                  {st.skus.map((k, i) => (
                    <li
                      key={i}
                      className={`rounded-2xl p-4 transition ${k.decision === "scale" ? "bg-[#FFF1EE] ring-2 ring-orange" : k.decision === "stop" ? "bg-panel ring-2 ring-ink/15" : "bg-panel"}`}
                    >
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
                            { value: "scale", label: "Scale 🚀", tone: "mint" },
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

                <div
                  className={`mt-5 rounded-3xl p-6 ${scale.length ? "bg-[#FFF1EE]" : stop.length === st.skus.length ? "bg-coral" : "bg-peach"}`}
                  aria-live="polite"
                >
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="h-4 w-4 text-orange" aria-hidden />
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
              </>
            )}
          </div>

          <div className="relative mt-5 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={selected === 0 || demo}
              onClick={() => setPicked(selected - 1)}
              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-2 text-xs font-bold ring-1 ring-ink/15 transition hover:bg-panel disabled:opacity-0"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden /> {selected > 0 ? PHASES[selected - 1].title : ""}
            </button>
            <button
              type="button"
              disabled={selected === 3 || demo}
              onClick={() => setPicked(selected + 1)}
              className="inline-flex items-center gap-1 rounded-full bg-orange px-3 py-2 text-xs font-bold text-white shadow transition hover:brightness-95 disabled:opacity-0"
            >
              {selected < 3 ? PHASES[selected + 1].title : ""} <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <Source>{PLAN_SRC}</Source>
        </section>
      </div>

      {toast && <Toast text={toast} />}
    </div>
  );
}
