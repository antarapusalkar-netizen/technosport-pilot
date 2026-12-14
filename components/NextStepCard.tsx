"use client";

import { useRef, useState } from "react";
import { Compass, Sparkles, Loader2 } from "lucide-react";
import { useStore, type AppState } from "@/lib/store";
import { computeNext, planStatus } from "@/lib/nextStep";

const ERRORS: Record<string, string> = {
  no_key: "The AI coach isn't switched on yet.",
  bad_key: "The AI key was refused.",
  limit: "The AI account hit its usage limit.",
  timeout: "The AI took too long to answer.",
};

export default function NextStepCard({ override }: { override?: AppState }) {
  const { state: own } = useStore();
  const state = override ?? own;
  const next = computeNext(state);
  const status = planStatus(state);

  const cache = useRef(new Map<string, string>());
  const [ai, setAi] = useState<{ text: string; forStatus: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const ask = async () => {
    setErr("");
    const hit = cache.current.get(status);
    if (hit) return setAi({ text: hit, forStatus: status });
    setLoading(true);
    try {
      const r = await fetch("/api/next-step", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.text) throw new Error(j.error || "failed");
      cache.current.set(status, j.text);
      setAi({ text: j.text, forStatus: status });
    } catch (e) {
      setErr(ERRORS[(e as Error).message] ?? "The AI coach couldn't answer right now.");
    } finally {
      setLoading(false);
    }
  };

  const stale = ai && ai.forStatus !== status;

  return (
    <section className="rounded-3xl bg-ink p-5 text-white shadow-lg sm:p-6" style={{ backgroundImage: "radial-gradient(circle at 100% 0%, rgba(236,80,67,0.35), transparent 45%)" }} aria-live="polite">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange text-white">
          <Compass className="h-5 w-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <div className="text-xs font-medium uppercase tracking-wide text-white/60">Your next step · {next.where}</div>
          <div className="mt-0.5 text-lg font-semibold leading-snug">{next.step}</div>
          {next.note && <div className="mt-1 text-sm text-white/70">{next.note}</div>}
        </div>
      </div>

      {!override && <div className="mt-4 rounded-2xl bg-white/10 p-4">
        {ai && !stale ? (
          <>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-peach">
              <Sparkles className="h-3.5 w-3.5" aria-hidden /> AI suggestion
            </div>
            <div className="space-y-1.5 text-sm leading-relaxed">
              {ai.text
                .split("\n")
                .filter((l) => l.trim())
                .map((l, i) => {
                  const m = l.match(/^\s*(Next step|Why|Watch out)\s*:\s*(.*)$/i);
                  return m ? (
                    <p key={i}>
                      <b>{m[1]}:</b> {m[2]}
                    </p>
                  ) : (
                    <p key={i}>{l}</p>
                  );
                })}
            </div>
          </>
        ) : (
          <p className="text-sm text-white/70">
            {stale ? "You've ticked more since the last answer. Ask again for an updated suggestion." : "Ask the AI coach why this is next and what to watch out for."}
          </p>
        )}
        {err && <p className="mt-2 text-sm text-coral">{err} The next step above still applies.</p>}
        <button
          type="button"
          onClick={ask}
          disabled={loading}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-orange px-4 py-2 text-sm font-bold text-white transition hover:brightness-95 disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Sparkles className="h-4 w-4" aria-hidden />}
          {loading ? "Thinking…" : ai && !stale ? "Ask again" : "Ask the AI coach"}
        </button>
        <p className="mt-2 text-[11px] text-white/50">AI suggestion based only on the plan and what you ticked; check it before acting.</p>
      </div>}
    </section>
  );
}
