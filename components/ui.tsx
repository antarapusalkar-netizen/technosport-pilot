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
  const bar = { lavender: "bg-lavender", peach: "bg-peach", mint: "bg-mint", coral: "bg-coral" }[accent ?? "lavender"];
  return (
    <section className={`relative overflow-hidden rounded-3xl bg-white p-5 shadow-[0_1px_3px_rgba(46,42,59,0.06)] ring-1 ring-ink/5 sm:p-6 ${className}`}>
      <div className={`absolute inset-x-0 top-0 h-1.5 ${bar}`} aria-hidden />
      {(title || kicker) && (
        <header className="mb-4 flex items-start gap-3">
          {Icon && (
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${bar}`}>
              <Icon className="h-5 w-5 text-ink" aria-hidden />
            </span>
          )}
          <div className="min-w-0">
            {kicker && <div className="text-xs font-medium uppercase tracking-wide text-muted">{kicker}</div>}
            {title && <h3 className="text-lg font-semibold leading-tight">{title}</h3>}
          </div>
        </header>
      )}
      {locked ? (
        <div className="flex items-center gap-3 rounded-2xl bg-bg p-4 text-sm text-muted">
          <Lock className="h-4 w-4 shrink-0" aria-hidden />
          {lockedText}
        </div>
      ) : (
        children
      )}
    </section>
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
    <label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-2 text-sm transition hover:bg-bg">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer rounded accent-[#8E7FD6]"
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
  const toneOn = { mint: "bg-mint", coral: "bg-coral", lavender: "bg-lavender" };
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-2xl bg-bg p-1 sm:flex-nowrap">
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
              on ? `${toneOn[o.tone ?? "lavender"]} text-ink shadow-sm` : "text-muted hover:text-ink"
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
  "block w-full rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-[#8E7FD6] focus:outline-none focus:ring-4 focus:ring-lavender/50";

export function MiniProgress({ done, total }: { done: number; total: number }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="mb-3 flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-bg">
        <div className="h-full rounded-full bg-lavender transition-all" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-muted">
        {done}/{total}
      </span>
    </div>
  );
}
