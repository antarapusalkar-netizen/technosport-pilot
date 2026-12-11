"use client";

import type { LucideIcon } from "lucide-react";
import type { Status } from "@/lib/tests";

export function Source({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-xs text-purple/80">[{children}]</p>;
}

export function Card({
  title,
  icon: Icon,
  source,
  children,
  className = "",
  tone = "light",
}: {
  title?: string;
  icon?: LucideIcon;
  source?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "white";
}) {
  return (
    <section
      className={`rounded-2xl p-5 ${tone === "light" ? "bg-card" : "bg-white ring-1 ring-card"} ${className}`}
    >
      {title && (
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-navy">
          {Icon && <Icon className="h-5 w-5 shrink-0 text-orange" aria-hidden />}
          {title}
        </h3>
      )}
      {children}
      {source && <Source>{source}</Source>}
    </section>
  );
}

export function SectionTitle({ letter, children }: { letter?: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-4 mt-10 flex items-center gap-3 text-lg font-bold text-navy first:mt-0 sm:text-xl">
      {letter && (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm text-white">
          {letter}
        </span>
      )}
      {children}
    </h2>
  );
}

const CHIP: Record<Status, string> = {
  PASS: "bg-green-100 text-green-800 ring-green-300",
  BETWEEN: "bg-amber-100 text-amber-800 ring-amber-300",
  STOP: "bg-red-100 text-red-800 ring-red-300",
  "NO DATA": "bg-gray-100 text-gray-600 ring-gray-300",
};

export function StatusChip({ status, big = false }: { status: Status; big?: boolean }) {
  const label = status === "BETWEEN" ? "BETWEEN: fix and rerun" : status;
  return (
    <span
      className={`inline-flex items-center rounded-full font-bold ring-1 ${CHIP[status]} ${
        big ? "px-4 py-1.5 text-sm" : "px-3 py-1 text-xs"
      }`}
    >
      {label}
    </span>
  );
}

export function Progress({ value, label }: { value: number; label?: string }) {
  const pct = Math.round(value * 100);
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs font-semibold text-purple">
        <span>{label ?? "Progress"}</span>
        <span>{pct}% done</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-orange transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const { label, className = "", ...rest } = props;
  return (
    <label className={`block text-xs font-semibold text-purple ${className}`}>
      {label}
      <input
        {...rest}
        className="mt-1 block w-full rounded-lg border border-purple/20 bg-white px-3 py-2 text-sm font-normal text-navy placeholder:text-purple/40 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/30"
      />
    </label>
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
    <label className="flex cursor-pointer items-start gap-3 rounded-lg px-1 py-1.5 text-sm hover:bg-white/60">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-orange"
      />
      <span className={checked ? "text-purple/60 line-through" : "text-navy"}>{children}</span>
    </label>
  );
}
