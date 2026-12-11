"use client";

import { useRef, useState } from "react";
import Papa from "papaparse";
import { FileUp, Link2, Trash2, BarChart3 } from "lucide-react";
import { Card } from "./ui";
import { SurveyQuestion, SurveySummary, useStore } from "@/lib/store";

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const SKIP_HEADER_RE = /time\s*stamp|timestamp|e-?mail|submitted at|submission (time|date)/i;
const DATETIME_RE = /^\d{1,4}[/-]\d{1,2}[/-]\d{1,4}([ T]\d{1,2}:\d{2}(:\d{2})?( ?[AP]M)?)?$|^\d{4}-\d{2}-\d{2}T/i;
const MAX_ANSWERS = 12;

function summarise(name: string, rows: Record<string, string>[], headers: string[]): SurveySummary {
  const questions: SurveyQuestion[] = [];
  const skipped: string[] = [];
  headers.forEach((h, idx) => {
    const label = h?.trim() || `Column ${idx + 1}`;
    const values = rows.map((r) => String(r[h] ?? "").trim()).filter(Boolean);
    const emailish = values.filter((v) => EMAIL_RE.test(v)).length;
    const dateish = values.filter((v) => DATETIME_RE.test(v)).length;
    if (
      SKIP_HEADER_RE.test(label) ||
      EMAIL_RE.test(label) ||
      (values.length > 0 && (emailish / values.length > 0.3 || dateish / values.length > 0.6))
    ) {
      skipped.push(EMAIL_RE.test(label) ? "(a column with email addresses)" : label);
      return;
    }
    const map = new Map<string, number>();
    for (const v of values) {
      if (EMAIL_RE.test(v)) continue; // never show an email address
      map.set(v, (map.get(v) ?? 0) + 1);
    }
    const sorted = [...map.entries()].sort((a, b) => b[1] - a[1]);
    const top = sorted.slice(0, MAX_ANSWERS);
    const rest = sorted.slice(MAX_ANSWERS);
    if (rest.length) top.push([`Other answers (${rest.length} different)`, rest.reduce((s, [, n]) => s + n, 0)]);
    questions.push({ q: label, answered: values.length - emailish, counts: top });
  });
  return { name, total: rows.length, questions, skipped };
}

function toCsvUrl(raw: string): string {
  const u = raw.trim();
  // Published-to-web page link -> CSV link
  if (/docs\.google\.com\/spreadsheets\/d\/e\/.+\/pubhtml/.test(u)) return u.replace(/\/pubhtml.*$/, "/pub?output=csv");
  // Normal sheet link -> export link (works only if the sheet is shared publicly)
  const m = u.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)\/(edit|view)/);
  if (m) {
    const gid = u.match(/[#&?]gid=(\d+)/)?.[1];
    return `https://docs.google.com/spreadsheets/d/${m[1]}/export?format=csv${gid ? `&gid=${gid}` : ""}`;
  }
  return u;
}

export default function SurveyUpload() {
  const { state, update } = useStore();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const survey = state.survey;

  const parseText = (text: string, name: string) => {
    const res = Papa.parse<Record<string, string>>(text, { header: true, skipEmptyLines: "greedy" });
    const headers = res.meta.fields ?? [];
    if (!headers.length || !res.data.length) {
      setError("That file has no rows we could read. Check it is a CSV with a header row.");
      return;
    }
    const summary = summarise(name, res.data, headers);
    update((s) => {
      s.survey = summary;
    });
    setError("");
  };

  const onFile = (f: File | undefined) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => parseText(String(reader.result ?? ""), f.name);
    reader.onerror = () => setError("Could not read that file.");
    reader.readAsText(f);
    if (fileRef.current) fileRef.current.value = "";
  };

  const onLink = async () => {
    const target = toCsvUrl(url);
    if (!/^https:\/\//i.test(target)) {
      setError("Paste a link that starts with https://");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const r = await fetch(target);
      if (!r.ok) throw new Error(String(r.status));
      const text = await r.text();
      if (/^\s*<(!doctype|html)/i.test(text)) throw new Error("html");
      parseText(text, "Linked Google Sheet");
    } catch {
      setError(
        "Could not load that link. In Google Sheets use File → Share → Publish to web → choose CSV, and paste that link. Or download the CSV and upload it here."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card icon={BarChart3} title="Link or upload a new survey" source="Your uploaded survey; stays in this browser only">
      <p className="mb-4 text-sm text-purple">
        Google Forms: open the responses sheet → File → Share → Publish to web → choose <b>CSV</b> → copy the link. Or upload a
        .csv file. Timestamp and email columns are skipped, and email addresses are never shown or saved.
      </p>
      <div className="grid gap-3 md:grid-cols-[auto_1fr]">
        <button
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple"
        >
          <FileUp className="h-4 w-4" /> Upload CSV
        </button>
        <input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://docs.google.com/spreadsheets/d/e/.../pub?output=csv"
            className="min-w-0 flex-1 rounded-xl border border-purple/20 bg-white px-3 py-2.5 text-sm placeholder:text-purple/40 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/30"
            aria-label="Google Sheet CSV link"
          />
          <button
            onClick={onLink}
            disabled={!url.trim() || busy}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            <Link2 className="h-4 w-4" /> {busy ? "Loading…" : "Load link"}
          </button>
        </div>
      </div>
      {error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      {survey && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-bold">{survey.name}</div>
              <div className="text-sm text-purple">
                {survey.total} responses · {survey.questions.length} questions
                {survey.skipped.length > 0 && <> · skipped: {survey.skipped.join(", ")}</>}
              </div>
            </div>
            <button
              onClick={() =>
                update((s) => {
                  s.survey = null;
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-red-700 ring-1 ring-red-200 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" /> Clear survey
            </button>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {survey.questions.map((q) => {
              const max = Math.max(1, ...q.counts.map(([, n]) => n));
              return (
                <div key={q.q} className="rounded-xl bg-white p-4">
                  <div className="text-sm font-semibold">{q.q}</div>
                  <div className="mb-3 text-xs text-purple">{q.answered} answered</div>
                  <ul className="space-y-2">
                    {q.counts.map(([a, n]) => (
                      <li key={a}>
                        <div className="flex justify-between gap-3 text-xs">
                          <span className="break-words">{a}</span>
                          <span className="shrink-0 font-bold">{n}</span>
                        </div>
                        <div className="mt-1 h-2 rounded-full bg-card">
                          <div className="h-full rounded-full bg-purple" style={{ width: `${(n / max) * 100}%` }} />
                        </div>
                      </li>
                    ))}
                    {q.counts.length === 0 && <li className="text-xs text-purple">No answers.</li>}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
}
