// Optional Cloudflare Worker: proxy for IELTS 2.0 AI features.
// Deploy this, set secret ANTHROPIC_API_KEY, then set
//   window.IELTS_AI_ENDPOINT = "<this worker url>"
// in the deployed site. Without it, AI features stay disabled.
//
// The app POSTs { prompt, modelTier } and expects a JSON object back.
// This worker asks Claude to return JSON and forwards the parsed object.
//
// ABUSE PROTECTION — this Worker spends YOUR Anthropic credit, so it must not be
// callable by just anyone who finds the URL:
//   1. Set env var ALLOWED_ORIGIN to your site, e.g. https://ielts-2.pages.dev
//      (comma-separate several). Requests from other origins are rejected and
//      the browser's CORS check blocks other sites from calling it. REQUIRED.
//   2. Set MAX_PROMPT_CHARS (default 8000) to cap request size.
//   3. Turn on Cloudflare "Rate limiting rules" for this Worker (dashboard) and/or
//      put it behind Cloudflare Access — this is the only thing that stops a
//      determined caller using curl, since a browser app cannot hold a real secret.
// Leaving ALLOWED_ORIGIN unset falls back to "*" (open to all) and logs a warning;
// do not deploy it that way for anything but a quick test.

const MODEL = { quick: "claude-haiku-5-5", default: "claude-sonnet-5-6" };
// Adjust to a model your Anthropic account supports if these IDs change.

export default {
  async fetch(req, env) {
    const allowed = (env.ALLOWED_ORIGIN || "*").split(",").map((s) => s.trim());
    const origin = req.headers.get("Origin") || "";
    const open = allowed.includes("*");
    if (open) console.warn("IELTS worker: ALLOWED_ORIGIN unset — open to all origins");
    const okOrigin = open || allowed.includes(origin);
    const cors = {
      "Access-Control-Allow-Origin": open ? "*" : (okOrigin ? origin : allowed[0] || ""),
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST")
      return new Response("POST only", { status: 405, headers: cors });
    if (!okOrigin) return json({ error: "forbidden origin" }, 403, cors);

    let body;
    try { body = await req.json(); } catch (e) {
      return json({ error: "bad request" }, 400, cors);
    }
    const prompt = String(body.prompt || "");
    const maxChars = Number(env.MAX_PROMPT_CHARS) || 8000;
    const model = MODEL[body.modelTier] || MODEL.default;
    if (!prompt) return json({ error: "no prompt" }, 400, cors);
    if (prompt.length > maxChars) return json({ error: "prompt too long" }, 413, cors);

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: 4096,
        system: "You are a helpful IELTS tutor. Reply with ONLY valid JSON that matches what the user's prompt asks for. No markdown, no prose outside the JSON.",
        messages: [{ role: "user", content: prompt }],
      }),
    });
    if (!r.ok) {
      const t = await r.text();
      return json({ error: "upstream", status: r.status, detail: t.slice(0, 300) }, r.status === 429 ? 429 : 502, cors);
    }
    const data = await r.json();
    let text = (data.content || []).map((b) => b.text || "").join("").trim();
    // strip accidental code fences
    text = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
    let parsed;
    try { parsed = JSON.parse(text); } catch (e) {
      // try to find the first {...} or [...]
      const m = text.match(/[\{\[][\s\S]*[\}\]]/);
      try { parsed = JSON.parse(m ? m[0] : text); } catch (e2) {
        return json({ error: "parse", raw: text.slice(0, 300) }, 502, cors);
      }
    }
    return json(parsed, 200, cors);
  },
};

function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json", ...cors },
  });
}
