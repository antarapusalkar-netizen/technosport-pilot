"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { EMPTY_VALUES, SAMPLE_VALUES, Status, TESTS, statusFor } from "./tests";

export type LogRow = { week: string; value: string };
export type TestSet = {
  vals: Record<number, Record<string, string>>;
  logs: Record<number, LogRow[]>;
  manual: Record<number, Status | "">;
};
export type PhaseState = { tasks: boolean[]; owner: string; start: string; end: string; gate: "" | "yes" | "no" };
export type SurveyQuestion = { q: string; answered: number; counts: [string, number][] };
export type SurveySummary = { name: string; total: number; questions: SurveyQuestion[]; skipped: string[] };

export type AppState = {
  version: 1;
  plan: { phases: PhaseState[]; xs: boolean[] };
  showSample: boolean;
  sample: TestSet;
  real: TestSet;
  overrides: Record<number, Status | "">;
  survey: SurveySummary | null;
};

export const PHASE_TASK_COUNTS = [5, 4, 3];
const STORAGE_KEY = "technosport-pilot-tracker-v1";

const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));
const emptySet = (vals: Record<number, Record<string, string>>): TestSet => ({ vals: clone(vals), logs: {}, manual: {} });

export function defaultState(): AppState {
  return {
    version: 1,
    plan: {
      phases: PHASE_TASK_COUNTS.map((n) => ({ tasks: Array(n).fill(false), owner: "", start: "", end: "", gate: "" })),
      xs: [false, false, false, false],
    },
    showSample: true,
    sample: emptySet(SAMPLE_VALUES),
    real: emptySet(EMPTY_VALUES),
    overrides: {},
    survey: null,
  };
}

/** Merge anything loaded (localStorage or an imported file) onto defaults so missing keys never crash the app. */
export function normalise(raw: unknown): AppState {
  const d = defaultState();
  if (!raw || typeof raw !== "object") return d;
  const r = raw as Partial<AppState>;
  const phases = d.plan.phases.map((p, i) => {
    const rp = r.plan?.phases?.[i];
    if (!rp) return p;
    return {
      tasks: p.tasks.map((_, j) => Boolean(rp.tasks?.[j])),
      owner: String(rp.owner ?? ""),
      start: String(rp.start ?? ""),
      end: String(rp.end ?? ""),
      gate: rp.gate === "yes" || rp.gate === "no" ? rp.gate : "",
    } as PhaseState;
  });
  const set = (src: TestSet | undefined, base: TestSet): TestSet => ({
    vals: Object.fromEntries(TESTS.map((t) => [t.id, { ...base.vals[t.id], ...(src?.vals?.[t.id] ?? {}) }])),
    logs: src?.logs && typeof src.logs === "object" ? src.logs : {},
    manual: src?.manual && typeof src.manual === "object" ? src.manual : {},
  });
  return {
    version: 1,
    plan: { phases, xs: d.plan.xs.map((_, i) => Boolean(r.plan?.xs?.[i])) },
    showSample: typeof r.showSample === "boolean" ? r.showSample : true,
    sample: set(r.sample, d.sample),
    real: set(r.real, d.real),
    overrides: r.overrides && typeof r.overrides === "object" ? r.overrides : {},
    survey: r.survey && Array.isArray(r.survey.questions) ? r.survey : null,
  };
}

type Ctx = {
  state: AppState;
  loaded: boolean;
  update: (fn: (s: AppState) => void) => void;
  replace: (s: AppState) => void;
};
const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);
  const [loaded, setLoaded] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setState(normalise(JSON.parse(raw)));
    } catch {
      /* storage blocked or corrupt: start fresh */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (first.current) {
      first.current = false;
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, [state, loaded]);

  const update = useCallback((fn: (s: AppState) => void) => {
    setState((prev) => {
      const next = clone(prev);
      fn(next);
      return next;
    });
  }, []);
  const replace = useCallback((s: AppState) => setState(s), []);

  return <StoreCtx.Provider value={{ state, loaded, update, replace }}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore outside provider");
  return c;
}

export function activeSet(s: AppState): TestSet {
  return s.showSample ? s.sample : s.real;
}

export function computedStatuses(s: AppState) {
  const set = activeSet(s);
  return TESTS.map((t) => ({ def: t, ...statusFor(t, set.vals[t.id], set.manual[t.id] ?? "") }));
}
