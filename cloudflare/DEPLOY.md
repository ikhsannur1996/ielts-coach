# Deploy IELTS 2.0 to Cloudflare Pages

IELTS 2.0 runs as a **static site** — no build step, no server. Everything in
`site/` is served as-is.

## 1. What works without any backend

- All lessons, exam banks, question bank, writing/speaking practice.
- Audio & text-to-speech (browser `speechSynthesis`).
- Voice dictation (browser mic).
- Downloads (export files).
- **Progress saving** — stored per-browser in `localStorage` (see note below).

When the app does not run inside claude.ai (no `window.claude`), it switches to
standalone mode automatically: `db` is backed by `localStorage`, so a learner's
progress persists on that device/browser.

> Note: progress is **per browser/device**, not synced across devices, and is
> cleared if the user clears site data. This is expected for a static deploy.

## 2. Deploy steps (Cloudflare Pages)

1. Push this repo to GitHub (already done: `ikhsannur1996/ielts-coach`).
2. In Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git** → pick the repo.
3. Build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `site`
4. Deploy. The site serves from `site/index.html`.

`site/_headers` sets sensible caching (HTML not cached, content/audio cached).

## 3. Optional: AI features (New practice by Claude, feedback, auto-marking)

These need the Claude API, which a static site cannot call directly (the API key
must stay secret). To enable them, deploy the small Worker in
`cloudflare/worker-ai.js`:

1. Create a Worker, paste `worker-ai.js`.
2. Add a secret: `ANTHROPIC_API_KEY` = your Anthropic API key.
3. Note the Worker URL (e.g. `https://ielts-ai.<you>.workers.dev`).
4. In the deployed site, set the endpoint. Easiest: add this one line in
   `site/index.html` just before `</head>`:
   ```html
   <script>window.IELTS_AI_ENDPOINT="https://ielts-ai.<you>.workers.dev";</script>
   ```
   (Also add it to `words.js`'s page if words runs standalone.)

Without this, the AI buttons simply stay disabled — the rest of the app works.
Using the API will incur Anthropic usage costs on your account.
