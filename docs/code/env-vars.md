# Environment Variables — Neural Rank

**Status:** LIVE | **Last updated:** 2026-05-31

Never commit `.env`. Set secrets in the Render dashboard (backend) only. Copy `.env.example` for local dev.

---

## Core Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `PORT` | No | `10000` | Backend HTTP port — Render sets this automatically |
| `NODE_ENV` | No | `development` | `production` disables stack traces in error responses |
| `DATABASE_URL` | No | _(none)_ | Supabase Postgres connection string. If absent, falls back to in-memory storage |
| `SUPABASE_URL` | No | _(none)_ | Supabase project URL (e.g. `https://<ref>.supabase.co`) |
| `SUPABASE_ANON_KEY` | No | _(none)_ | Supabase anon public key |
| `ALLOWED_ORIGIN` | No | `*` | CORS allowed origin — set to dashboard domain in prod |
| `TRUSTED_PROXY_COUNT` | No | `1` | Proxy hops in front of server — Render uses 1 |
| `MODULE_TIMEOUT_MS` | No | `10000` | Per-module execution timeout in ms |
| `RENDERER_ENDPOINT` | No | _(none)_ | URL of optional headless renderer for JS-rendered DOM analysis |
| `SENTRY_DSN` | No | _(none)_ | Sentry DSN for error tracking — leave blank to disable |

---

## Google Search Console (GSC)

Required by: `keyword_analysis`, `search_intent_classifier` — `rank_tracking` now has a local HTML-based adapter and does not need GSC

| Variable | Description |
|---|---|
| `GSC_ACCESS_TOKEN` | OAuth2 access token for GSC API |
| `GSC_SITE_URL` | Verified site URL in GSC (e.g. `https://example.com/`) |

---

## Google Analytics 4 (GA4)

Upgrades: `analytics_integration` — module runs without these via local fallback (sitemap crawl + content signals); real traffic data requires the credentials

| Variable | Description |
|---|---|
| `GA4_ACCESS_TOKEN` | OAuth2 access token for GA4 Data API |
| `GA4_PROPERTY_ID` | GA4 property ID (numeric, e.g. `123456789`) |

---

## Google PageSpeed Insights

Upgrades: `technical_seo_audit` — module runs without this key via local fallback (TTFB + HTML audit); real CWV data requires the key

| Variable | Description |
|---|---|
| `PAGESPEED_API_KEY` | Free API key from console.cloud.google.com — PageSpeed Insights API |

---

## SERP Provider

Required by: `competitor_analysis` — `serp_feature_analyzer` now has a local schema-based adapter and does not need SERP credentials

| Variable | Description |
|---|---|
| `SERP_PROVIDER` | Provider name — supported: `serpapi`, `dataforseo`, `serperdev` |
| `SERP_API_KEY` | API key for the chosen SERP provider |

---

## Backlink Provider

Upgrades: `backlink_intelligence` — module runs without these via local fallback (trust signal scoring + outbound link analysis); real backlink data requires provider + key

| Variable | Description |
|---|---|
| `BACKLINK_PROVIDER` | Provider name — supported: `ahrefs`, `semrush`, `moz` |
| `BACKLINK_API_KEY` | API key for the chosen backlink provider |
| `BACKLINK_TARGET` | Default target domain for backlink queries (optional) |

---

## Dashboard (Vite)

Set in `dashboard/.env` or as Vite env vars. Prefix with `VITE_` to expose to browser.

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_API_BASE` | No | `/v1` | Backend API base path. Change if backend is on a different URL |

---

## Where to set them

| Environment | Where |
|---|---|
| Local dev | `D:\Neural Rank\.env` (copied from `.env.example`) |
| Render (backend) | Render dashboard → Environment → `sync: false` vars |
| Dashboard dev | `dashboard/.env.local` |
