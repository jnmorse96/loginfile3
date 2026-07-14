# Longevity Wire

A live AI news site with two channels:

- **Supplement Wire** — worldwide supplement & healthspan science (trials, meta-analyses, EFSA/FDA/PMDA regulatory news)
- **Crohn's Watch** — Crohn's disease treatments, surgical advances, management guidelines, diet research, and quality-of-life news

Every briefing is a fresh, live web scan performed by Claude with web search, returned as structured story cards with evidence ratings, region/original-language tags, and one-tap translation into 10 languages.

## Stack

- **Frontend:** Vite + React (single-page, inline styles, no CSS framework)
- **Backend:** One Vercel serverless function (`api/claude.js`) that proxies to the Anthropic API — your API key stays server-side and is never shipped to the browser
- **Model:** Claude Sonnet with the web search tool

## Local development

```bash
npm install
npm i -g vercel          # if you don't have the Vercel CLI
vercel dev               # runs Vite + the /api routes together
```

Create a `.env` file (or set it when `vercel dev` prompts you):

```
ANTHROPIC_API_KEY=sk-ant-...
```

Get a key at https://console.anthropic.com → API Keys. Note: plain `npm run dev` runs only the frontend — `/api/claude` will 404. Use `vercel dev` so the serverless function runs too.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In https://vercel.com → **Add New Project** → import the repo. Vercel auto-detects Vite; the `api/` folder becomes serverless functions automatically. No config needed.
3. In the project's **Settings → Environment Variables**, add:
   - `ANTHROPIC_API_KEY` = your key (Production + Preview)
4. Deploy. Done — you'll get a `*.vercel.app` URL.

## Point your Porkbun domain at it

1. In Vercel: project → **Settings → Domains** → add `yourdomain.com` (and `www.yourdomain.com`).
2. Vercel shows you the DNS records it wants. In Porkbun → your domain → **DNS Records**:
   - `A` record, host blank (root), answer `76.76.21.21`
   - `CNAME` record, host `www`, answer `cname.vercel-dns.com`
   (Use whatever values Vercel's Domains page shows — they're authoritative.)
3. Wait for DNS to propagate (usually minutes). Vercel provisions HTTPS automatically.

## Costs & guardrails

- Each briefing run makes 1 API call with up to 6 web searches; deep dives and translations are additional calls. With Sonnet pricing this is cents per briefing, but on a public site it can add up.
- `api/claude.js` includes a naive per-IP rate limit (10 requests/minute per serverless instance). For a real public launch, add durable rate limiting (e.g. Upstash Redis) and/or require login before allowing runs.
- Set a monthly spend limit in the Anthropic Console so a traffic spike can't run up a surprise bill.

## Ideas for v2

- Cache the day's briefing server-side (e.g. Vercel KV) so all visitors share one scan per day per channel/language — massively cheaper and faster
- Email digest via a cron function
- User accounts + saved language/focus preferences (Supabase would slot right in)

## Disclaimer

Informational only — not medical advice. Crohn's treatment decisions belong with a gastroenterologist.
