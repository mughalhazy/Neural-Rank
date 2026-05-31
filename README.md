# Neural Rank

[![CI](https://github.com/mughalhazy/Neural-Rank/actions/workflows/ci.yml/badge.svg)](https://github.com/mughalhazy/Neural-Rank/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Neural Rank is a unified SEO intelligence platform — a 18-module backend SEO OS powering keyword analysis, rank tracking, technical audits, backlink intelligence, content scoring, and more.

---

## Project structure

```
Neural Rank/
├── app/                  Flutter mobile app (BLoC architecture — canonical production app)
├── backend/              Node.js SEO OS backend (18 modules)
├── design/               All design assets
│   ├── inspiration/      Raw reference images
│   ├── library/          HTML design review library (captures, inspection tool)
│   ├── mockups/
│   │   └── archetypes/   HTML archetype mockups
│   └── screenshots/      UI screenshots
├── docs/
│   ├── backend/
│   │   ├── reference/    Live backend specs (master spec, module boundaries, APIs)
│   │   ├── decisions/    One-time architectural decisions (dual classifier, service routes)
│   │   ├── implementation/ Completed work records (domain services, QC, schema alignment)
│   │   └── archive/      Phase 1 freeze records (historical, superseded)
│   └── frontend/
│       ├── reference/    Live design system rules (UI baseline, content system, design language)
│       ├── planning/     Active planning docs (master plan, screen archetypes, capability maps)
│       ├── deliverables/ Completed phase deliverables phase-01–phase-13 (historical)
│       ├── archive/      Superseded frontend docs
│       └── logs/         Frontend protocol docs (image-protocol.md)
│   ├── ops/              Ops docs — gap registers, build specs, runbooks, logs, market research
│   │   ├── rebuild-plan.md           Enterprise gap register — 77 items across Tier 1/2/3
│   │   ├── production-readiness-gaps.md  Live P0/P1/P2 gap register
│   │   ├── product-seo-os-build-plan.md  Authoritative full-product build plan
│   │   ├── runbook.md                Operational runbook — 7 scenarios
│   │   ├── slo.md                    Service Level Objectives
│   │   ├── progress.md               Session milestone log and resume anchors
│   │   └── changelog.md              All notable changes — keepachangelog.com format
│   └── audit/            Audit support — normalisation plan, log, catalogue process docs
├── scripts/              CI and build scripts (check-syntax, check-secrets, check-migrations, scaffold-module)
├── supabase/             Database migrations (12 applied)
├── ui/                   Flutter UI prototype (design archetype layer — pending consolidation into app/)
├── .dockerignore         Docker build excludes
├── .env.example          Environment variable reference — copy to .env for local dev
├── .eslintrc.json        ESLint config (no-unused-vars, no-undef)
├── .husky/               Git hooks — pre-commit (lint + secrets), pre-push (ci)
├── .nvmrc                Node.js version pin (20)
├── CONTRIBUTING.md       Branch naming, commit style, doc update rules
├── docker-compose.yml    Local dev — api + postgres:16-alpine
├── Dockerfile            Production image — node:20-alpine, non-root user
├── DOC_CATALOGUE.md      Index of all 93 docs (92 .md + 1 .yaml) — ops section + repo/code section
├── SECURITY.md           Responsible disclosure policy
├── package.json          Root scripts — start, check, lint, test, ci, scaffold, db:dump
└── render.yaml           Render free-tier deployment blueprint (env vars via dashboard)
```

---

## Backend

**Status:** Live on Render free tier · 18 modules · 30/30 tests passing · grade 91/100

| | |
|---|---|
| Health endpoint | `https://neural-rank-backend.onrender.com/v1/health` |
| Entry point | `backend/src/server.js` |
| Start | `npm start` |
| Test | `npm run test:backend` |
| Lint | `npm run lint` (ESLint — no-unused-vars, no-undef) |
| CI | `npm run ci` (syntax + secrets + lint + 80% coverage gate) |
| New module | `npm run scaffold -- <moduleKey> "Display Name"` |
| Migration check | `npm run check:migrations` (requires `DATABASE_URL`) |
| DB backup | `npm run db:dump` (requires Supabase CLI) |

### 18 active modules

| Module | Default active |
|---|---|
| Technical SEO Audit | ✅ |
| On-Page SEO Scorer | ✅ |
| Keyword Analysis | ✅ |
| Rank Tracking | ✅ |
| Competitor Analysis | ✅ |
| Backlink Intelligence | ✅ |
| E-E-A-T Signals | ✅ |
| Search Intent Classifier | ✅ |
| SERP Feature Analyzer | ✅ |
| Topical Authority | ✅ |
| Site Architecture | ✅ |
| Analytics Integration | ✅ |
| Content / Listing Insights | ✅ |
| Optimization Layer | ✅ |
| Creative / Messaging Layer | ✅ |
| Review Analysis | ✅ |
| Unified Workflow Layer | ✅ |
| Local SEO | opt-in |

### API surface (25 routes — all under `/v1/`)

All routes are versioned under `/v1/`. Legacy unversioned paths (e.g. `/health`) redirect 301 → `/v1/health`.

| Route | Purpose |
|---|---|
| `GET /v1/health` | Health + active module count |
| `GET /v1/ready` | Readiness check |
| `GET /v1/modules` | Full module catalog |
| `POST /v1/run/default` | Run all 17 active modules |
| `POST /v1/run/activation-aware` | Run with activation overrides |
| `POST /v1/modules/:key/run` | Run a single module |
| `GET/POST /v1/execution/recommendations` | Recommendation lifecycle |
| `PATCH /v1/execution/recommendations/:id/status` | Approve / reject |
| `POST /v1/execution/recommendations/:id/tasks` | Create task from recommendation |
| `GET /v1/execution/tasks` | List tasks |
| `GET /v1/execution/tasks/:id` | Get task |
| `PATCH /v1/execution/tasks/:id/status` | Update task status |
| `GET /v1/execution/tasks/:id/history` | Task status history |
| `GET /v1/execution/audit-logs` | Audit log |
| `GET /v1/measurement/metrics` | Metric source registry |
| `POST /v1/measurement/snapshots` | Record baseline / post-change snapshot |
| `POST /v1/measurement/attributions` | Record attribution link |
| `GET /v1/measurement/attributions/:id` | Get attribution by ID |
| `POST /v1/technical-operations/audit` | Source HTML audit |
| `POST /v1/search-intelligence/classify` | Intent classification |
| `POST /v1/search-intelligence/analyze` | Full SERP query analysis |
| `GET/POST /v1/business-intelligence/profiles` | Business profiles |
| `GET /v1/openapi.json` | OpenAPI 3.1 spec (machine-readable) |
| `GET /v1/docs` | Swagger UI (browser) |
| `GET /v1/metrics` | Prometheus text format metrics |

### Rate limiting

All requests are rate-limited by IP address: **120 req/min** default, **30 req/min** for mutation endpoints (POST/PATCH with identity). Limits are enforced in-process and reset on restart. A Redis-backed persistent limiter (T3-04) requires Upstash setup by the owner. Rate limit state is exposed via `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset` response headers.

### Database (Supabase)

- Project: `neural-rank` · ref `bvujfwwwwzlpsxbshxyn` · `us-east-1` · free tier
- Dashboard: `https://supabase.com/dashboard/project/bvujfwwwwzlpsxbshxyn`
- Migrations: 12 applied · 33 tables in `app_public`
- **Keep-alive:** The `/v1/health` probe runs `SELECT 1` on every call. UptimeRobot (T2-17) pings `/v1/health` every 5 minutes, preventing Supabase from pausing after 7 days of inactivity. **Do not disable the UptimeRobot monitor.**

---

## Operations

### Database backup

Supabase free tier does not include PITR. Manual export procedure:

```bash
npm run db:dump   # runs: supabase db dump --project-ref bvujfwwwwzlpsxbshxyn -f backup_$(date +%Y%m%d).sql
```

Store backup files outside the repo. See `docs/ops/runbook.md` for the full restore procedure. Supabase Pro ($25/month) enables daily automated PITR.

---

## Key docs

| Doc | Purpose |
|---|---|
| `docs/backend/reference/backend-master-spec.md` | Full backend specification |
| `docs/backend/reference/backend-module-boundaries.md` | Per-module boundaries (all 18) |
| `docs/backend/reference/backend-domain-boundaries.md` | All 18 modules mapped to 8 bounded contexts |
| `docs/backend/reference/backend-api-hardening-endpoint-audit-report.md` | API route audit |
| `docs/ops/slo.md` | Service Level Objectives — availability, latency, error rate |
| `docs/ops/runbook.md` | Operational runbook — 7 scenarios |
| `docs/backend/implementation/backend-qc-phase2.md` | Phase 2 QC — 10 expansion modules |
| `docs/ops/seo-os-backend-gap-fill-report.md` | Production readiness gaps |
| `docs/ops/product-seo-os-build-plan.md` | Full expansion build plan (authoritative) |
| `docs/ops/production-readiness-gaps.md` | Live gap register — P0/P1/P2 backlog with fix instructions |
| `CONTRIBUTING.md` | Branch naming, commit style, doc update rules |
| `docs/ops/progress.md` | Session milestone log and resume anchors |

---

## Environment variables

All vars are documented in `.env.example`. Copy it to `.env` for local dev. Production values live in the Render dashboard only — `render.yaml` uses `sync: false` and contains no plaintext secrets.

**Core vars:**

| Variable | Purpose |
|---|---|
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Supabase anon key for JWT verification |
| `SERP_PROVIDER` | `serpapi` or `dataforseo` |
| `SERP_API_KEY` | API key for the SERP provider |
| `RENDERER_ENDPOINT` | URL of a headless renderer service (optional) |
| `DATABASE_URL` | PostgreSQL connection string for persistent execution data |
| `PORT` | Server port (default 10000 on Render) |
| `ALLOWED_ORIGIN` | CORS allowed origin (`*` for dev) |
| `TRUSTED_PROXY_COUNT` | Proxy hops in front of server (default 1 for Render) |
| `MODULE_TIMEOUT_MS` | Per-module execution timeout ms (default 10000) |
| `SENTRY_DSN` | Sentry DSN for error tracking (optional) |

**Integration adapter credentials (optional — modules degrade gracefully when absent):**

| Variable | Module(s) |
|---|---|
| `GSC_ACCESS_TOKEN` | keyword_analysis, search_intent_classifier |
| `GSC_SITE_URL` | keyword_analysis, search_intent_classifier |
| `GA4_ACCESS_TOKEN` | analytics_integration (local fallback active without this) |
| `GA4_PROPERTY_ID` | analytics_integration (local fallback active without this) |
| `PAGESPEED_API_KEY` | technical_seo_audit (local fallback active without this) |
| `SERP_PROVIDER` | competitor_analysis |
| `SERP_API_KEY` | competitor_analysis |
| `BACKLINK_PROVIDER` | backlink_intelligence (local fallback active without this) |
| `BACKLINK_API_KEY` | backlink_intelligence (local fallback active without this) |
| `BACKLINK_TARGET` | backlink_intelligence |
