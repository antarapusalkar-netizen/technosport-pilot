"use client";

import { P1, P2_ITEMS, P3_ITEMS, P4, SKU_COUNT } from "./plan";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

export type Decision = "" | "scale" | "stop"; // "" = Not yet

export type AppState = {
  version: 3;
  strategy: {
    p1: boolean[];
    p2: boolean[];
    pilotStores: string;
    p3: boolean[];
    p4: boolean[];
    skus: { name: string; decision: Decision; notes: string }[];
  };
  /** Category Scorer weights, one per criterion, 0 to 3. */
  weights: number[];
};

const STORAGE_KEY = "technosport-pilot-tracker-v3";
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));

export function defaultState(): AppState {
  return {
    version: 3,
    strategy: {
      p1: Array(P1.items.length).fill(false),
      p2: Array(P2_ITEMS.length).fill(false),
      pilotStores: "",
      p3: Array(P3_ITEMS.length).fill(false),
      p4: Array(P4.items.length).fill(false),
      skus: Array.from({ length: SKU_COUNT }, () => ({ name: "", decision: "" as Decision, notes: "" })),
    },
    weights: Array(6).fill(1),
  };
}

const bools = (src: unknown, base: boolean[]) => base.map((_, i) => Boolean(Array.isArray(src) ? src[i] : false));
const str = (v: unknown, d = "") => (typeof v === "string" ? v : d);

/** Merge anything loaded (browser storage or an imported file) onto defaults so missing keys never crash the app. */
export function normalise(raw: unknown): AppState {
  const d = defaultState();
  const r = (raw && typeof raw === "object" ? raw : {}) as { strategy?: Partial<AppState["strategy"]>; weights?: unknown };
  const s = r.strategy ?? {};
  return {
    version: 3,
    strategy: {
      p1: bools(s.p1, d.strategy.p1),
      p2: bools(s.p2, d.strategy.p2),
      pilotStores: str(s.pilotStores, d.strategy.pilotStores),
      p3: bools(s.p3, d.strategy.p3),
      p4: bools(s.p4, d.strategy.p4),
      skus: d.strategy.skus.map((k, i) => {
        const x = Array.isArray(s.skus) ? s.skus[i] : undefined;
        return {
          name: str(x?.name),
          decision: x?.decision === "scale" || x?.decision === "stop" ? x.decision : "",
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

/** Pilot EBO names typed in the 180-Day Plan (comma or new-line separated). */
export function pilotStoreList(s: AppState): string[] {
  return s.strategy.pilotStores
    .split(/[,\n]/)
    .map((x) => x.trim())
    .filter(Boolean);
}
