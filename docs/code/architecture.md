# Architecture — Neural Rank

**Status:** LIVE | **Last updated:** 2026-05-30

---

## Overview

Neural Rank is a unified SEO analysis platform with three layers: a Node.js backend, a React owner dashboard, and a set of external data adapters. All three run locally in dev; the backend deploys to Render free tier.

```
Browser (port 3173)
  └─ React + Vite dashboard
       └─ /v1/* proxy → Node.js backend (port 10000)
                          ├─ 18 SEO modules
                          ├─ 17 data adapters
                          └─ Supabase (Postgres) — optional
```

---

## Backend

| Item | Detail |
|---|---|
| Runtime | Node.js 20, zero npm runtime dependencies |
| Server | Pure `node:http` — no Express/Fastify |
| Entry point | `backend/src/server.js` |
| Port | `10000` (env: `PORT`) |
| API prefix | All routes under `/v1/` |
| Response shape | `{ ok, data, error, meta }` on every route |
| Rate limiting | 60 req/min per IP (in-memory, resets on restart) |
| Auth | Optional Bearer JWT via `X-Neural-Rank-Actor` header |
| DB | Supabase/Postgres via `backend/src/db.js` — gracefully absent if not configured |

### Module execution flow

Every module follows: **INPUT → ANALYSIS → INSIGHTS → PRIORITIES → ACTIONS**

- `analysis.js` — reads raw data, produces `analysisPayload`
- `actions.js` — reads `analysisPayload`, produces `insightsPayload` + `actionsPayload`

Result shape from `POST /v1/modules/:key/run`:
```json
{
  "analysisResult": { "analysisPayload": { ... } },
  "actionResult":   { "insightsPayload": [...], "actionsPayload": [...] }
}
```

---

## Dashboard

| Item | Detail |
|---|---|
| Framework | React 18 + Vite 4 |
| Port | `3173` |
| Entry point | `dashboard/src/main.jsx` |
| Routing | React Router 6 |
| Styling | CSS custom properties + Tailwind utility classes |
| API client | `dashboard/src/api.js` — 30s timeout, unwraps `json.data` |
| Proxy | `vite.config.js` proxies `/v1/*` to `localhost:10000` |

### Key pages

| Route | Page | Purpose |
|---|---|---|
| `/` | `DashboardHome` | Entry / redirect |
| `/overview` | `Overview` | KPI cards, module grid |
| `/modules` | `ModulesList` | All 18 modules listed by group |
| `/modules/:key` | `ModulePage` | Run form + result renderer |
| `/run-all` | `RunAll` | Batch run all active modules |
| `/settings` | `Settings` | Env var hints, module status |

---

## Data Adapters

Each adapter in `backend/src/integrations/adapters/` wraps one external API or one HTML-fetch operation. Modules call adapters; adapters never call modules.

17 adapters exist. 8 require external credentials (see `docs/code/env-vars.md`). The rest work purely from HTML fetching via `html-fetcher.js`.

---

## Persistence

Supabase (Postgres) is optional. If `DATABASE_URL` is not set, all repositories fall back to in-memory storage. This means data does not persist across server restarts in the default local dev setup.

---

## Deployment

Backend deploys to Render free tier via `render.yaml`. Dashboard is owner-only — not deployed; run locally.
