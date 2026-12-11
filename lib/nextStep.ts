import type { AppState } from "./store";
import { DAY0, P1, P3, TESTS, XS_SIGNALS, phase2Items } from "@/components/StrategyTab";

export type Next = { where: string; step: string; note?: string };

/** The next step, straight from the plan's own order and gates (no AI). */
export function computeNext(s: AppState): Next {
  const st = s.strategy;
  const xsCount = st.xs.filter(Boolean).length;
  const xsGo = xsCount >= 2;

  const d0 = DAY0.findIndex((_, i) => !st.day0[i]);
  if (d0 >= 0) return { where: "Day 0 · What we need to start", step: DAY0[d0] };

  const p1 = P1.findIndex((_, i) => !st.p1[i]);
  if (p1 >= 0) return { where: "Phase 1 · Days 1–30", step: P1[p1] };

  if (st.stylesMissing === "")
    return {
      where: "Day-30 gate",
      step: "Tick the XS signals you saw and answer whether styles are missing",
      note: `XS signals so far: ${xsCount} of 4 (${xsGo ? "XS goes ahead" : "XS does not pass yet"}).`,
    };

  const p2 = phase2Items(xsGo, st.stylesMissing).find((i) => !st.p2[i.key]);
  if (p2) return { where: "Phase 2 · Days 31–60", step: p2.label, note: p2.note };

  if (st.gate60 === "") return { where: "Day-60 gate", step: "Check that everything is live by day 60" };

  const p3 = P3.findIndex((_, i) => !st.p3[i]);
  if (p3 >= 0)
    return {
      where: "Phase 3 · Days 61–90",
      step: P3[p3],
      note: st.gate60 === "no" ? "A late batch moves Phase 3 back." : undefined,
    };

  const unread = TESTS.filter((_, i) => st.tests[i].result === "");
  if (unread.length) return { where: "Day 90 · Six tests", step: `Read the "${unread[0].name}" test`, note: `${unread.length} of 6 not read yet.` };

  const passes = st.tests.filter((t) => t.result === "pass").length;
  const decision = passes >= 5 ? "SCALE" : passes >= 3 ? "FIX" : "STOP";
  return { where: "Day 90 · Decision", step: `All tests read: the decision is ${decision}`, note: `${passes} of 6 tests passed.` };
}

/** Plain-text status of the whole plan, sent to the AI. Contains only plan text and what the user ticked or typed. */
export function planStatus(s: AppState): string {
  const st = s.strategy;
  const tick = (b: boolean) => (b ? "[done]" : "[not done]");
  const xsGo = st.xs.filter(Boolean).length >= 2;
  const lines: string[] = [];
  lines.push("DAY 0 - What we need to start:");
  DAY0.forEach((t, i) => lines.push(`  ${tick(st.day0[i])} ${t}`));
  lines.push("PHASE 1 (days 1-30) - Find out:");
  P1.forEach((t, i) => lines.push(`  ${tick(st.p1[i])} ${t}`));
  lines.push(`  Pilot stores typed: ${st.pilotStores.trim() || "(none)"}`);
  lines.push("DAY-30 GATE - XS signals seen (XS batch of about 350 pieces goes ahead if 2 or more):");
  XS_SIGNALS.forEach((t, i) => lines.push(`  ${st.xs[i] ? "[seen]" : "[not seen]"} ${t}`));
  lines.push(`  Missing styles shown by survey and sales: ${st.stylesMissing || "not answered yet"}${st.stylesText.trim() ? ` (styles: ${st.stylesText.trim()})` : ""}`);
  lines.push("PHASE 2 (days 31-60) - Make and set up:");
  if (st.stylesMissing === "") lines.push("  (locked until the Day-30 gate is answered)");
  else phase2Items(xsGo, st.stylesMissing).forEach((i) => lines.push(`  ${tick(!!st.p2[i.key])} ${i.label}${i.note ? ` (${i.note})` : ""}`));
  lines.push(`DAY-60 GATE - Everything live by day 60: ${st.gate60 || "not answered yet"}${st.gate60 === "no" ? " (a late batch moves Phase 3 back)" : ""}`);
  lines.push("PHASE 3 (days 61-90) - Sell and read:");
  P3.forEach((t, i) => lines.push(`  ${tick(st.p3[i])} ${t}`));
  lines.push("DAY 90 - Six tests (5-6 pass = SCALE, 3-4 = FIX, 0-2 = STOP):");
  TESTS.forEach((t, i) => {
    const r = st.tests[i];
    lines.push(`  ${t.name}: ${t.line} -> ${r.result || "not read yet"}${r.notes.trim() ? ` (notes: ${r.notes.trim()})` : ""}`);
  });
  const n = computeNext(s);
  lines.push(`RULE-BASED NEXT STEP: ${n.where}: ${n.step}${n.note ? ` (${n.note})` : ""}`);
  return lines.join("\n").slice(0, 6000);
}
