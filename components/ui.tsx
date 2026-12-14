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
  color,
}: {
  title?: string;
  kicker?: string;
  icon?: LucideIcon;
  children?: React.ReactNode;
  className?: string;
  accent?: "lavender" | "peach" | "mint" | "coral";
  locked?: boolean;
  lockedText?: string;
  /** Optional phase colour: tints the icon and a strip along the top. */
  color?: string;
}) {
  const fun = { lavender: "#EC5043", peach: "#C9372B", mint: "#F47C70", coral: "#1E1E1E" }[accent ?? "lavender"];
  const tint = color ?? fun;
  return (
    <section
      className={`relative overflow-hidden rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5 transition hover:shadow-md sm:p-6 ${className}`}
    >
      <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: tint }} aria-hidden />
      {(title || kicker) && (
        <header className="mb-4 flex items-center gap-3">
          {Icon && (
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm" style={{ background: tint }}>
              <Icon className="h-5 w-5" aria-hidden />
            </span>
          )}
          <div className="min-w-0">
            {kicker && <div className="text-[11px] font-extrabold uppercase tracking-[0.12em]" style={{ color: tint }}>{kicker}</div>}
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
      <div className="inline-block rounded-full bg-orange/10 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-orange-ink">{kicker}</div>
      <h2 className="mt-2 max-w-3xl text-[1.6rem] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">{title}</h2>
      {hand && <p className="mt-2 max-w-3xl text-base text-ink/80 sm:text-lg">{hand}</p>}
    </div>
  );
}

/** Deck-style black banner: red caps label on the left, white text on the right. */
export function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl bg-ink px-5 py-4 text-white sm:flex-row sm:items-center sm:gap-6">
      <div className="shrink-0 text-xs font-extrabold uppercase tracking-[0.12em] text-orange sm:w-44">{label}</div>
      <div className="text-sm font-semibold sm:text-right sm:text-base sm:flex-1">{children}</div>
    </div>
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
        className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer rounded accent-[#EC5043] transition checked:scale-110"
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
  "block w-full rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-[#EC5043] focus:outline-none focus:ring-4 focus:ring-orange/20";

export function MiniProgress({ done, total }: { done: number; total: number }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="mb-3 flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-panel">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#C9372B,#F47C70)" }} />
      </div>
      <span className="text-xs text-muted">
        {done}/{total}
      </span>
    </div>
  );
}
