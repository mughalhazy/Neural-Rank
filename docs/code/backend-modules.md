# Backend Modules — Neural Rank

**Status:** LIVE | **Last updated:** 2026-05-31

18 modules total. 17 active by default. 1 opt-in (`local_seo`).

---

## Module Table

| Key | Display Name | Group | Active | Adapter | Needs API? |
|---|---|---|---|---|---|
| `review_analysis` | Review Analysis | Core | ✓ | html-fetcher | No |
| `content_listing_insights` | Content Insights | Core | ✓ | content-listing-insights | No |
| `keyword_analysis` | Keyword Analysis | Core | ✓ | keyword-analysis | Yes — GSC |
| `rank_tracking` | Rank Tracking | Core | ✓ | **rank-tracking** (local estimate; SERP API when added) | No |
| `competitor_analysis` | Competitor Analysis | Intelligence | ✓ | competitor-analysis | Yes — SERP |
| `serp_feature_analyzer` | SERP Features | Intelligence | ✓ | **serp-feature-analyzer** (local schema analysis) | No |
| `search_intent_classifier` | Search Intent | Intelligence | ✓ | search-intent-classifier | Yes — GSC |
| `topical_authority` | Topical Authority | Intelligence | ✓ | topical-authority | No |
| `technical_seo_audit` | Technical SEO Audit | SEO | ✓ | pagespeed-insights (local fallback when no key) | No |
| `on_page_seo_scorer` | On-Page SEO Scorer | SEO | ✓ | on-page-seo-scorer | No |
| `backlink_intelligence` | Backlink Intelligence | SEO | ✓ | backlink-provider (local fallback when no key) | No |
| `eeat_signals` | E-E-A-T Signals | SEO | ✓ | eeat-signals | No |
| `site_architecture` | Site Architecture | SEO | ✓ | site-architecture | No |
| `optimization_layer` | Optimization Layer | Content | ✓ | optimization-layer | No |
| `creative_messaging_layer` | Creative & Messaging | Content | ✓ | creative-messaging-layer | No |
| `analytics_integration` | Analytics Integration | Content | ✓ | google-analytics-4 (local fallback when no key) | No |
| `unified_workflow_layer` | Unified Workflow | Workflow | ✓ | unified-workflow-layer | No |
| `local_seo` | Local SEO | Local | ✗ | _(none)_ | Yes — Google Business Profile |

---

## Free Modules (no API key required)

All 17 active modules run without external credentials. Modules are either fully local or have a local fallback:

**Always local (HTML fetch + local analysis):**
`review_analysis`, `content_listing_insights`, `topical_authority`, `on_page_seo_scorer`, `eeat_signals`, `site_architecture`, `optimization_layer`, `creative_messaging_layer`, `unified_workflow_layer`, `rank_tracking`, `serp_feature_analyzer`

**Local fallback when credentials absent (real API when credentials set):**
`technical_seo_audit` (pagespeed → TTFB + HTML audit), `backlink_intelligence` (backlink API → trust signal scoring), `analytics_integration` (GA4 → sitemap crawl + content signals)

**Require credentials, no local fallback:**
`keyword_analysis`, `search_intent_classifier`, `competitor_analysis` — return `integration_not_connected` until GSC/SERP credentials are set

---

## Module File Contract

Every module has exactly 5 files under `backend/src/modules/<module-name>/`:

| File | Role |
|---|---|
| `index.js` | Module entry — exports `run()` |
| `analysis.js` | Fetches data + produces `analysisPayload` |
| `actions.js` | Reads `analysisPayload` → produces `insightsPayload` + `actionsPayload` |
| `repository.js` | Persistence — Postgres + in-memory fallback |
| `schema.js` | Zod/manual validation for module inputs |

---

## Key Input Fields

| Module group | Required input |
|---|---|
| All modules | `websiteUrl` or `url` or `domain` |
| Keyword modules | `keyword` (optional but improves output) |
| GSC modules | `GSC_ACCESS_TOKEN`, `GSC_SITE_URL` env vars |
| Analytics | `GA4_ACCESS_TOKEN`, `GA4_PROPERTY_ID` env vars |
| SERP modules | `SERP_PROVIDER`, `SERP_API_KEY` env vars |
| Backlinks | `BACKLINK_PROVIDER`, `BACKLINK_API_KEY` env vars |
| Technical SEO | `PAGESPEED_API_KEY` env var |
