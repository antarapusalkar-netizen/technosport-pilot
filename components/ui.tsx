"use client";

import type { LucideIcon } from "lucide-react";
import { Lock } from "lucide-react";

/** Small source label shown under every number. */
export function Source({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 text-[11px] leading-snug text-muted">Source: {children}</p>;
}

export function Card({
  title,
  kicker,
  icon: Icon,
  children,
  className = "",
  accent,
  locked,
  lockedText,
}: {
  title?: string;
  kicker?: string;
  icon?: LucideIcon;
  children?: React.ReactNode;
  className?: string;
  accent?: "lavender" | "peach" | "mint" | "coral";
  locked?: boolean;
  lockedText?: string;
}) {
  const chip = {
    lavender: "bg-navy text-white",
    peach: "bg-orange text-white",
    mint: "bg-mint text-ink",
    coral: "bg-coral text-ink",
  }[accent ?? "lavender"];
  return (
    <section
      className={`relative rounded-[22px] bg-white p-5 shadow-[4px_4px_0_0_rgba(48,75,125,0.10)] ring-1 ring-ink/15 sm:p-6 ${className}`}
    >
      {(title || kicker) && (
        <header className="mb-4 flex items-center gap-3">
          {Icon && (
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${chip}`}>
              <Icon className="h-5 w-5" aria-hidden />
            </span>
          )}
          <div className="min-w-0">
            {kicker && <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-orange-ink">{kicker}</div>}
            {title && <h3 className="text-lg font-extrabold leading-tight text-ink sm:text-xl">{title}</h3>}
          </div>
        </header>
      )}
      {locked ? (
        <div className="flex items-center gap-3 rounded-2xl bg-panel p-4 text-sm text-muted">
          <Lock className="h-4 w-4 shrink-0" aria-hidden />
          {lockedText}
        </div>
      ) : (
        children
      )}
    </section>
  );
}

/** Deck-style page header: orange caps kicker, big navy headline, optional handwritten note. */
export function PageHeader({ kicker, title, hand }: { kicker: string; title: string; hand?: string }) {
  return (
    <div className="mb-6">
      <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-orange-ink sm:text-sm">{kicker}</div>
      <h2 className="mt-1 max-w-3xl text-[1.7rem] font-black leading-[1.1] tracking-tight text-ink sm:text-4xl">{title}</h2>
      {hand && <p className="mt-2 font-hand text-2xl text-orange-ink sm:text-3xl">{hand}</p>}
    </div>
  );
}

/** Deck-style "→ Fix: ..." pill. */
export function FixPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-start gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-orange-ink shadow-sm ring-1 ring-ink/5">
      <span aria-hidden>→</span>
      <span>{children}</span>
    </span>
  );
}

export function Check({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-2 text-sm transition hover:bg-panel">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer rounded accent-[#E18D3D]"
      />
      <span className={checked ? "text-muted line-through decoration-muted/50" : ""}>{children}</span>
    </label>
  );
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string; tone?: "mint" | "coral" | "lavender" }[];
  onChange: (v: T) => void;
  label: string;
}) {
  const toneOn = { mint: "bg-mint text-ink", coral: "bg-coral text-ink", lavender: "bg-navy text-white" };
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-2xl bg-panel p-1 sm:flex-nowrap">
      {options.map((o) => {
        const on = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition sm:px-4 ${
              on ? `${toneOn[o.tone ?? "lavender"]} shadow-sm` : "text-muted hover:text-ink"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export const inputClass =
  "block w-full rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-[#E18D3D] focus:outline-none focus:ring-4 focus:ring-orange/20";

export function MiniProgress({ done, total }: { done: number; total: number }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="mb-3 flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-panel">
        <div className="h-full rounded-full bg-orange transition-all" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-muted">
        {done}/{total}
      </span>
    </div>
  );
}
