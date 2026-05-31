# Data Adapters — Neural Rank

**Status:** LIVE | **Last updated:** 2026-05-31

All adapters live in `backend/src/integrations/adapters/`. Each wraps one data source. Modules call adapters; adapters never call modules.

---

## Adapter Table

| File | Module(s) using it | Data source | Needs credentials? |
|---|---|---|---|
| `html-fetcher.js` | `review_analysis`, fallback for others | HTTP fetch of target URL HTML | No |
| `rank-tracking.js` | `rank_tracking` | HTML fetch + keyword prominence scoring → estimated positions | No (local); Yes when SERP credentials added |
| `google-search-console.js` | (auxiliary) | Google Search Console API — available but not in ADAPTER_MAP | Yes — GSC |
| `keyword-analysis.js` | `keyword_analysis` | Wraps GSC adapter — filters/reshapes GSC data for keyword use | Yes — GSC |
| `search-intent-classifier.js` | `search_intent_classifier` | Wraps GSC adapter — filters top 100 queries by impressions | Yes — GSC |
| `google-analytics-4.js` | `analytics_integration` | GA4 API when credentials set; local fallback (sitemap crawl + content signals) when absent | No (local); Yes — GA4 when set |
| `pagespeed-insights.js` | `technical_seo_audit` | PageSpeed API when key set; local fallback (TTFB + HTML audit + robots/sitemap/schema) when absent | No (local); Yes — PageSpeed key when set |
| `serp-provider.js` | `competitor_analysis` | SERP API — supported: serpapi, dataforseo, serperdev | Yes — SERP |
| `serp-feature-analyzer.js` | `serp_feature_analyzer` | HTML fetch + JSON-LD schema parsing → SERP feature eligibility | No (local); Yes when SERP credentials added |
| `backlink-provider.js` | `backlink_intelligence` | Backlink API (Ahrefs/Moz/Semrush) when set; local fallback (trust signals + outbound link analysis) when absent | No (local); Yes — Backlink API when set |
| `on-page-seo-scorer.js` | `on_page_seo_scorer` | HTML fetch + local scoring | No |
| `eeat-signals.js` | `eeat_signals` | HTML fetch + heuristics | No |
| `site-architecture.js` | `site_architecture` | HTML fetch + link graph | No |
| `topical-authority.js` | `topical_authority` | HTML fetch + topic extraction | No |
| `content-listing-insights.js` | `content_listing_insights` | HTML fetch + content analysis | No |
| `optimization-layer.js` | `optimization_layer` | HTML fetch + section audit | No |
| `creative-messaging-layer.js` | `creative_messaging_layer` | HTML fetch + copy analysis | No |
| `competitor-analysis.js` | `competitor_analysis` | HTML fetch + SERP API | Yes — SERP |
| `unified-workflow-layer.js` | `unified_workflow_layer` | Aggregates other module outputs | No |

---

## Free Adapters (no API key)

These adapters work purely from fetching and parsing the target website's HTML:

`html-fetcher`, `rank-tracking`, `serp-feature-analyzer`, `on-page-seo-scorer`, `eeat-signals`, `site-architecture`, `topical-authority`, `content-listing-insights`, `optimization-layer`, `creative-messaging-layer`, `unified-workflow-layer`

Adapters with **local fallback** (work without credentials, use real API when credentials are set):

`google-analytics-4`, `pagespeed-insights`, `backlink-provider`

---

## HTML Fetcher

`html-fetcher.js` is the base adapter used by all non-API modules. It:
- Fetches the target URL with a real browser User-Agent
- Returns raw HTML + status code + response headers
- Used by most free modules as their data source

---

## Adding a New Adapter

1. Create `backend/src/integrations/adapters/<name>.js`
2. Export a `collect(input, context)` function
3. Register it in `backend/src/integrations/adapters/index.js`
4. Reference it in the consuming module's `analysis.js`
5. Add credentials to `.env.example` and `docs/code/env-vars.md`
