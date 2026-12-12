// Server-only: the OpenAI key is read from the OPENAI_API_KEY environment variable (set in Vercel).
// It is never sent to the browser.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SYSTEM = `You are the pilot coach inside "TechnoSport Women's Pilot Tracker", a student concept tool (MESA School of Business).
The plan: a 180-day, four-phase plan to grow TechnoSport's women's wear (Listen & Learn, Improve & Prepare, Launch & Activate, Evaluate & Scale), ending in a scale-or-discontinue decision per SKU. The problem it tackles: women can't easily find the range, evaluate the products or feel confident buying them.
You receive the full plan with what the team has marked done, plus a rule-based next step.

Reply with exactly three short lines, in plain simple English for a non-technical student:
Next step: <one concrete action, taken from the plan>
Why: <one sentence linking it to what is already done or to the phase it moves forward>
Watch out: <one sentence on a risk or dependency visible in the plan>

Hard rules:
- Only recommend steps that appear in the plan. Normally agree with the rule-based next step; you may add context from the user's notes.
- Never invent numbers, prices, dates, stores, products, sources or results. Use only numbers that appear in the plan text.
- Never claim a test passed or failed unless the plan says so.
- No markdown, no bullet symbols, at most 70 words in total.`;

// Tried in order; set OPENAI_MODEL in Vercel to force a specific model.
const MODELS = [process.env.OPENAI_MODEL, "gpt-5-mini", "gpt-4.1-mini", "gpt-4o-mini"].filter(Boolean) as string[];

export async function POST(req: Request) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return Response.json({ error: "no_key" }, { status: 503 });

  let status = "";
  try {
    const body = await req.json();
    status = typeof body?.status === "string" ? body.status.slice(0, 6000) : "";
  } catch {
    /* fall through */
  }
  if (!status) return Response.json({ error: "bad_request" }, { status: 400 });

  for (const model of MODELS) {
    try {
      const r = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: SYSTEM },
            { role: "user", content: status },
          ],
          max_completion_tokens: 2000,
        }),
        signal: AbortSignal.timeout(25000),
      });
      const j = await r.json().catch(() => null);
      if (!r.ok) {
        const code = j?.error?.code || j?.error?.type || String(r.status);
        // Try the next model only when this one isn't available to the key.
        if (r.status === 404 || code === "model_not_found") continue;
        return Response.json({ error: r.status === 401 ? "bad_key" : r.status === 429 ? "limit" : "openai_error" }, { status: 502 });
      }
      const text: string = j?.choices?.[0]?.message?.content?.trim() ?? "";
      if (!text) continue;
      return Response.json({ text, model });
    } catch {
      return Response.json({ error: "timeout" }, { status: 504 });
    }
  }
  return Response.json({ error: "no_model" }, { status: 502 });
}
