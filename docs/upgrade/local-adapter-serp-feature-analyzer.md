# Local Adapter Spec — serp_feature_analyzer

**Last updated:** 2026-05-31
**Status:** DRAFT — pending approval before implementation
**File to create:** `backend/src/integrations/adapters/serp-feature-analyzer.js`

---

## Purpose

Provide a zero-credential local adapter for `serp_feature_analyzer` that derives SERP feature eligibility from a page's structured data and on-page markup. This is the most natural module for local analysis: what determines SERP feature eligibility is entirely visible in the page's HTML.

---

## What analysis.js needs

```
normalizedPayload: {
  serpEntries: [{
    keyword:         string,
    url:             string,
    currentPosition: number|null,
    featuresPresent: string[],   // features visible in SERP for this keyword
    featuresOwned:   string[],   // features the target page currently owns
  }]
}
```

Valid feature keys (from `FEATURE_CTR_IMPACT` in analysis.js):
`featured_snippet`, `knowledge_panel`, `local_pack`, `image_carousel`, `video_carousel`, `people_also_ask`, `sitelinks`

---

## Local derivation plan

### Keywords source

Same priority as rank_tracking adapter:
1. `request.keywords[]` — user-supplied
2. Auto-extract: title + H1 + H2s (stop-word filtered, max 15)

### featuresOwned — derived from page schema markup

Fetch the target page. Parse all `<script type="application/ld+json">` blocks. Map schema `@type` values to owned feature keys:

| Schema type(s) detected | featuresOwned += |
|---|---|
| `FAQPage` | `people_also_ask` |
| `HowTo` | `featured_snippet` |
| `Article` + word count ≥ 1500 | `featured_snippet` |
| `VideoObject` | `video_carousel` |
| `Product` + `Review` or `AggregateRating` | `image_carousel` |
| `BreadcrumbList` + internal links ≥ 20 | `sitelinks` |
| `LocalBusiness` | `local_pack` |
| `Organization` + Wikipedia/Wikidata link in page | `knowledge_panel` |

Also check non-schema signals:

| On-page signal | featuresOwned += |
|---|---|
| ≥ 3 H2/H3 headings ending in `?` (question format) | `people_also_ask` |
| `<iframe>` or `<video>` tag pointing to youtube.com | `video_carousel` |
| ≥ 5 `<img>` tags with non-empty alt text | `image_carousel` |

Deduplicate before returning.

### featuresPresent — what features appear in SERPs for this keyword

`featuresPresent` represents the SERP landscape for a keyword (what features Google currently shows). Without a real SERP API, we derive a conservative estimate from the keyword's intent and page content:

| Condition | featuresPresent += |
|---|---|
| Keyword is a question (contains who/what/how/why/when/best/vs) | `people_also_ask` |
| Keyword contains a local term (near me, in [city], location words) | `local_pack` |
| Keyword is short (≤ 2 words) and brand-like | `sitelinks` |
| Featured snippet schema found | `featured_snippet` |
| VideoObject schema found | `video_carousel` |

This is a pessimistic estimate — some real SERP features may not appear in our local list, but we never claim false ownership.

### currentPosition

Use the prominence scoring formula from `local-adapter-rank-tracking.md`. One entry per keyword, using the single crawled URL.

---

## Normalized payload shape

```js
{
  status: "integration_connected",
  normalizedPayload: {
    serpEntries: [
      {
        keyword:         "seo audit",
        url:             "https://example.com/seo-audit",
        currentPosition: 12,
        featuresPresent: ["people_also_ask", "featured_snippet"],
        featuresOwned:   ["people_also_ask"],
      },
      {
        keyword:         "technical seo checklist",
        url:             "https://example.com/",
        currentPosition: 24,
        featuresPresent: ["people_also_ask"],
        featuresOwned:   [],
      }
    ],
    _meta: { source: "local_estimate", pagesFetched: 1 },
  },
}
```

---

## Why this is the strongest local adapter

Unlike rank_tracking or analytics_integration (where local estimates are clearly approximate), SERP feature eligibility IS determined by on-page markup. Google's eligibility requirements are public and based on structured data presence. A page with `FAQPage` schema IS eligible for People Also Ask. This adapter's primary output — "which features does this page qualify for" — is authoritative from HTML alone.

The only weakness is `featuresOwned` vs `featuresPresent`: we can infer eligibility but not confirmed ownership. The analysis.js gap calculation (`featuresPresent` minus `featuresOwned`) still produces genuine, actionable output.

---

## Limitations

| What cannot be derived locally | Why |
|---|---|
| Confirmed SERP feature ownership | Requires live SERP API query |
| Real keyword search positions | Heuristic estimate only |
| SERP features for competitor keywords | Would require competitor URL crawl + SERP data |
| Knowledge panel verification | Requires Wikidata/entity graph lookup |
