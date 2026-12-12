import type { AppState } from "./store";
import { P1, P2, P2_ITEMS, P3, P3_ITEMS, P4 } from "./plan";

export type Next = { where: string; step: string; note?: string };

/** The next step, straight from the plan's own order (no AI). */
export function computeNext(s: AppState): Next {
  const st = s.strategy;

  const p1 = P1.items.findIndex((_, i) => !st.p1[i]);
  if (p1 >= 0) return { where: `${P1.kicker} · ${P1.title}`, step: P1.items[p1] };

  const p2 = P2_ITEMS.findIndex((_, i) => !st.p2[i]);
  if (p2 >= 0) return { where: `${P2.kicker} · ${P2.title}`, step: P2_ITEMS[p2] };

  const p3 = P3_ITEMS.findIndex((_, i) => !st.p3[i]);
  if (p3 >= 0) return { where: `${P3.kicker} · ${P3.title}`, step: P3_ITEMS[p3] };

  const p4 = P4.items.findIndex((_, i) => !st.p4[i]);
  if (p4 >= 0) return { where: `${P4.kicker} · ${P4.title}`, step: P4.items[p4] };

  const open = st.skus.findIndex((k) => k.decision === "");
  if (open >= 0)
    return {
      where: `${P4.kicker} · Decide`,
      step: `Decide: scale or discontinue ${st.skus[open].name.trim() || `SKU ${open + 1}`}`,
      note: `${st.skus.filter((k) => k.decision === "").length} of ${st.skus.length} SKUs not decided yet.`,
    };

  const scale = st.skus.filter((k) => k.decision === "scale").length;
  return {
    where: "Day 180 · Decision",
    step: scale ? "Expand the winning products across more outlets and channels" : "Stop further investment and redirect resources",
    note: `${scale} of ${st.skus.length} SKUs to scale.`,
  };
}

/** Plain-text status of the whole plan, sent to the AI. Contains only plan text and what the user ticked or typed. */
export function planStatus(s: AppState): string {
  const st = s.strategy;
  const tick = (b: boolean) => (b ? "[done]" : "[not done]");
  const lines: string[] = [];
  const phase = (p: { kicker: string; title: string; objective: string }, items: string[], done: boolean[]) => {
    lines.push(`${p.kicker.toUpperCase()} - ${p.title}. Objective: ${p.objective}`);
    items.forEach((t, i) => lines.push(`  ${tick(done[i])} ${t}`));
  };
  phase(P1, P1.items, st.p1);
  phase(P2, P2_ITEMS, st.p2);
  lines.push(`  Pilot EBOs typed: ${st.pilotStores.trim() || "(none)"}`);
  lines.push(`  Pilot inventory: 3 SKUs x 5 EBOs x 500 units = 7,500 units. Outcome: ${P2.outcome}`);
  phase(P3, P3_ITEMS, st.p3);
  lines.push(`  Success metrics: ${P3.metrics.join("; ")}`);
  phase(P4, P4.items, st.p4);
  lines.push(`  Rule: ${P4.rule}`);
  lines.push("  Per-SKU decision (scale or discontinue):");
  st.skus.forEach((k, i) =>
    lines.push(`  ${k.name.trim() || `SKU ${i + 1}`}: ${k.decision === "scale" ? "scale" : k.decision === "stop" ? "discontinue" : "not decided yet"}${k.notes.trim() ? ` (notes: ${k.notes.trim()})` : ""}`)
  );
  const n = computeNext(s);
  lines.push(`RULE-BASED NEXT STEP: ${n.where}: ${n.step}${n.note ? ` (${n.note})` : ""}`);
  return lines.join("\n").slice(0, 6000);
}
