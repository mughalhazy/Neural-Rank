# Local Adapter Spec — analytics_integration

**Last updated:** 2026-05-31
**Status:** DRAFT — pending approval before implementation
**File updated:** `backend/src/integrations/adapters/google-analytics-4.js` — local logic inlined as `collectLocal()`. GSC adapter not updated (analytics_integration is mapped to GA4 only; GSC serves keyword_analysis and search_intent_classifier via their own wrapper adapters).

---

## Purpose

Add a local fallback path to the existing GSC and GA4 adapters so `analytics_integration` produces real structural analysis when credentials are absent. Real API data takes priority when credentials are present; the local path activates only when both `GSC_ACCESS_TOKEN` and `GA4_ACCESS_TOKEN` are unset.

---

## What analysis.js needs

```
normalizedPayload: {
  gsc: {
    searchAnalytics:  [{ query, page, clicks, impressions, ctr, position }],
    indexCoverage:    { validIndexed, warnings, errors, excluded },
    crawlErrors:      [{ url, type, statusCode }],
    coreWebVitals:    {},
  },
  ga4: {
    pageMetrics:          [{ url, organicSessions, organicSessionsPrev, conversions, bounceRate }],
    totalOrganicSessions: number|null,
  }
}
```

---

## Local derivation plan

### GSC — searchAnalytics

Fetch sitemap (up to 30 URLs). For each crawled page:

1. Extract title, H1, H2 keywords as query proxies (same stop-word filter as rank_tracking adapter)
2. Estimate position using the prominence scoring formula from `local-adapter-rank-tracking.md`
3. Derive impressions estimate from word count:
   - wordCount < 300 → impressions: 50
   - wordCount 300–800 → impressions: 200
   - wordCount 800–2000 → impressions: 800
   - wordCount > 2000 → impressions: 2000
4. clicks = Math.round(impressions × expectedCtr(estimatedPosition)) — uses `seoScorer.expectedCtrByPosition()`
5. ctr = clicks / impressions

### GSC — indexCoverage

Crawl all sitemap URLs (up to 50), record HTTP status:

| Status | Bucket |
|---|---|
| 200 | validIndexed |
| 301/302 | warnings |
| 404/410 | errors |
| 5xx / unreachable | errors |
| robots.txt disallowed | excluded |

### GSC — crawlErrors

Each non-200 URL from the sitemap crawl becomes a crawlError entry:
```js
{ url, type: "http_error" | "redirect" | "not_found", statusCode }
```

### GA4 — pageMetrics

For each crawled page:
- `organicSessions` — null (not derivable from HTML; no session data available locally)
- `organicSessionsPrev` — null
- `conversions` — null
- `bounceRate` — estimated from content quality:
  - wordCount < 300 AND internal links < 2 → bounceRate: 80
  - wordCount 300–800 → bounceRate: 65
  - wordCount > 800 AND internal links ≥ 3 → bounceRate: 50
  - Capped range: 40–90

`totalOrganicSessions` — null.

---

## Normalized payload shape

```js
{
  status: "integration_connected",
  normalizedPayload: {
    gscData: {
      searchAnalytics: [
        { query: "seo audit tool", page: "https://example.com/", clicks: 14, impressions: 320, ctr: 0.044, position: 8 },
      ],
      indexCoverage: { validIndexed: 24, warnings: 2, errors: 1, excluded: 0 },
      crawlErrors:   [{ url: "https://example.com/old-page", type: "not_found", statusCode: 404 }],
      coreWebVitals: {},
    },
    ga4Data: {
      pageMetrics: [
        { url: "https://example.com/", organicSessions: null, organicSessionsPrev: null, conversions: null, bounceRate: 55 }
      ],
      totalOrganicSessions: null,
    },
    _meta: { source: "local_estimate", pagesFetched: 25 },
  },
}
```

---

## Implementation note

`google-analytics-4.js` has a `collectLocal()` private function inlined at the top of the file (above the existing `collect()` function). It returns both `gscData` and `ga4Data` in a single payload. `google-search-console.js` is not modified — it serves `keyword_analysis` and `search_intent_classifier` only and does not need a local fallback for those modules.

```js
// In google-analytics-4.js collect()
const { accessToken, propertyId } = resolveCredentials(context);
if (!accessToken || !propertyId) return collectLocal(context, request);
// … existing GA4 API call
```

---

## Limitations

| What cannot be derived locally | Why |
|---|---|
| Real clicks / impressions | Requires GSC Search Analytics API |
| Real organic sessions | Requires GA4 data |
| Conversion data | Requires GA4 goals/events |
| Historical trend comparison | No persistent local data store |
| Core Web Vitals from field data | Requires Chrome UX Report API |
