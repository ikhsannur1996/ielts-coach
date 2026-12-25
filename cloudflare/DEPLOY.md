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

> **Branch note:** the 2.0 / Cloudflare changes currently live on the branch
> `claude/project-thread-wsnutd` (pull request #1), **not** on `main`. Before you
> deploy, either **merge PR #1 into `main`**, or in step 2 set Cloudflare's
> **Production branch** to `claude/project-thread-wsnutd`. If you deploy from
> `main` without doing either, you'll get the old version without standalone mode.

1. Push this repo to GitHub (already done: `ikhsannur1996/ielts-coach`).
2. In Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git** → pick the repo. Set the production branch (see branch note).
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
3. **Protect it from abuse** (the Worker spends your API credit, so a public URL
   that anyone can call would let strangers run up your bill):
   - Set the env var `ALLOWED_ORIGIN` to your deployed site, e.g.
     `https://ielts-2.pages.dev` (comma-separate several). The Worker then rejects
     requests from any other origin, and browsers block other sites from calling
     it. **This is required** — if you leave it unset it defaults to open.
   - Optionally set `MAX_PROMPT_CHARS` (default 8000) to cap request size.
   - Turn on a **Rate limiting rule** for the Worker in the Cloudflare dashboard
     (and/or put it behind **Cloudflare Access**). An origin check stops casual
     browser abuse, but only rate limiting / Access stops a determined caller
     using `curl`, because a browser app can't hold a real secret.
4. Note the Worker URL (e.g. `https://ielts-ai.<you>.workers.dev`).
5. In the deployed site, set the endpoint. Easiest: add this one line in
   `site/index.html` just before `</head>`:
   ```html
   <script>window.IELTS_AI_ENDPOINT="https://ielts-ai.<you>.workers.dev";</script>
   ```
   (Also add it to `words.js`'s page if words runs standalone.)

Without this, the AI buttons simply stay disabled — the rest of the app works.
Using the API will incur Anthropic usage costs on your account.
