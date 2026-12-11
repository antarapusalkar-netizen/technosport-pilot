"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

export type YesNo = "" | "yes" | "no";
export type TestResult = "" | "pass" | "fail"; // "" = Not yet

export type AppState = {
  version: 2;
  strategy: {
    day0: boolean[];
    p1: boolean[];
    pilotStores: string;
    xs: boolean[];
    stylesMissing: YesNo;
    stylesText: string;
    p2: Record<string, boolean>;
    gate60: YesNo;
    p3: boolean[];
    tests: { result: TestResult; notes: string }[];
  };
  /** Category Scorer weights, one per criterion, 0 to 3. */
  weights: number[];
};

const STORAGE_KEY = "technosport-pilot-tracker-v2";
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));

export function defaultState(): AppState {
  return {
    version: 2,
    strategy: {
      day0: Array(5).fill(false),
      p1: Array(4).fill(false),
      pilotStores: "HSR Layout",
      xs: Array(4).fill(false),
      stylesMissing: "",
      stylesText: "",
      p2: {},
      gate60: "",
      p3: Array(3).fill(false),
      tests: Array.from({ length: 6 }, () => ({ result: "" as TestResult, notes: "" })),
    },
    weights: Array(6).fill(1),
  };
}

const bools = (src: unknown, base: boolean[]) => base.map((_, i) => Boolean(Array.isArray(src) ? src[i] : false));
const yn = (v: unknown): YesNo => (v === "yes" || v === "no" ? v : "");
const str = (v: unknown, d = "") => (typeof v === "string" ? v : d);

/** Merge anything loaded (browser storage or an imported file) onto defaults so missing keys never crash the app. */
export function normalise(raw: unknown): AppState {
  const d = defaultState();
  const r = (raw && typeof raw === "object" ? raw : {}) as { strategy?: Partial<AppState["strategy"]>; weights?: unknown };
  const s = r.strategy ?? {};
  const p2: Record<string, boolean> = {};
  if (s.p2 && typeof s.p2 === "object") for (const [k, v] of Object.entries(s.p2)) p2[k] = Boolean(v);
  return {
    version: 2,
    strategy: {
      day0: bools(s.day0, d.strategy.day0),
      p1: bools(s.p1, d.strategy.p1),
      pilotStores: str(s.pilotStores, d.strategy.pilotStores),
      xs: bools(s.xs, d.strategy.xs),
      stylesMissing: yn(s.stylesMissing),
      stylesText: str(s.stylesText),
      p2,
      gate60: yn(s.gate60),
      p3: bools(s.p3, d.strategy.p3),
      tests: d.strategy.tests.map((t, i) => {
        const x = Array.isArray(s.tests) ? s.tests[i] : undefined;
        return {
          result: x?.result === "pass" || x?.result === "fail" ? x.result : "",
          notes: str(x?.notes),
        };
      }),
    },
    weights: d.weights.map((w, i) => {
      const v = Array.isArray(r.weights) ? Number(r.weights[i]) : NaN;
      return Number.isInteger(v) && v >= 0 && v <= 3 ? v : w;
    }),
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

/** Pilot store names typed in Tab 1 (comma or new-line separated). */
export function pilotStoreList(s: AppState): string[] {
  return s.strategy.pilotStores
    .split(/[,\n]/)
    .map((x) => x.trim())
    .filter(Boolean);
}
