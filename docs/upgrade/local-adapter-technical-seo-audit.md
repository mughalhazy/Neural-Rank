# Local Adapter Spec — technical_seo_audit

**Last updated:** 2026-05-31
**Status:** DRAFT — pending approval before implementation
**File to update:** `backend/src/integrations/adapters/pagespeed-insights.js`

---

## Purpose

Add a local fallback path to the existing PageSpeed Insights adapter. When `PAGESPEED_API_KEY` is absent, the adapter fetches the target URL directly, measures observable technical signals, and returns an equivalent payload — making `technical_seo_audit` fully operational without an API key.

---

## What analysis.js needs

```
normalizedPayload: {
  pageSpeedData: {
    url:              string,
    lcp:              number|null,   // ms
    lcpStatus:        "good"|"needs_improvement"|"poor"|"unknown",
    cls:              number|null,   // unitless
    clsStatus:        string,
    inp:              number|null,   // ms
    inpStatus:        string,
    performanceScore: number|null,   // 0–100
    byStrategy:       object,
  },
  crawlData:    [{ url, statusCode, redirectUrl, responseTimeMs, htmlSize, ... }],
  robotsData:   { found, disallows, sitemapUrls, crawlDelay },
  sitemapData:  { found, urlCount, urls },
  schemaData:   [{ type, url }],
}
```

---

## Local derivation plan

### pageSpeedData

Fetch the target URL and measure:

| Signal | How measured | Maps to |
|---|---|---|
| Response time (ms) | `Date.now()` delta around `fetchUrl()` | `lcp` proxy |
| HTML body size (bytes) | `response.body.length` | performance penalty |
| Script tag count | regex count `<script` | performance penalty |
| CSS link tag count | regex count `<link rel="stylesheet"` | performance penalty |
| Has viewport meta | `<meta name="viewport"` present | mobile signal |
| Is HTTPS | `url.startsWith("https")` | security signal |

**LCP proxy rule:**

```
lcp = responseTimeMs  (honest: we measure TTFB, not true LCP)
lcpStatus = responseTimeMs <= 2500 ? "good"
           : responseTimeMs <= 4000 ? "needs_improvement"
           : "poor"
```

`cls` and `inp` cannot be measured without a real browser → always `null` / `"unknown"`.

**performanceScore formula:**

```
base = 100
- (responseTimeMs > 500 ? 20 : responseTimeMs > 200 ? 10 : 0)
- (htmlSizeKb > 500 ? 20 : htmlSizeKb > 200 ? 10 : 0)
- (scriptCount > 20 ? 15 : scriptCount > 10 ? 7 : 0)
- (hasViewportMeta ? 0 : 10)
clamp(base, 0, 95)    // local estimates capped at 95 to signal non-authoritative
```

### crawlData

Crawl up to 10 URLs from sitemap. For each:

```js
{
  url:            string,
  statusCode:     number,
  redirectUrl:    string|null,      // final URL if redirected
  responseTimeMs: number,
  htmlSize:       number,           // bytes
  hasViewportMeta: boolean,
  isHttps:        boolean,
  scriptCount:    number,
  cssLinkCount:   number,
  internalLinks:  number,
}
```

### robotsData

Fetch `{base}/robots.txt`:

```js
{
  found:       boolean,
  disallows:   string[],           // all Disallow: paths for *
  sitemapUrls: string[],           // Sitemap: directives
  crawlDelay:  number|null,        // Crawl-delay: value if present
}
```

### sitemapData

Fetch `{base}/sitemap.xml` (and `sitemap_index.xml` as fallback):

```js
{
  found:    boolean,
  urlCount: number,
  urls:     string[],   // up to 50
}
```

### schemaData

Parse all `<script type="application/ld+json">` blocks from homepage HTML:

```js
[
  { type: "Article", url: "https://example.com/" },
  { type: "BreadcrumbList", url: "https://example.com/" },
]
```

Extract `@type` from each valid JSON-LD block (handle both single object and array forms).

---

## Normalized payload shape

```js
{
  status: "integration_connected",
  normalizedPayload: {
    pageSpeedData: {
      url:              "https://example.com",
      lcp:              840,
      lcpStatus:        "good",
      cls:              null,
      clsStatus:        "unknown",
      inp:              null,
      inpStatus:        "unknown",
      performanceScore: 73,
      byStrategy:       {},
    },
    crawlData: [
      { url: "https://example.com/", statusCode: 200, responseTimeMs: 840,
        htmlSize: 48200, hasViewportMeta: true, isHttps: true,
        scriptCount: 7, cssLinkCount: 2, internalLinks: 18, redirectUrl: null }
    ],
    robotsData:  { found: true, disallows: ["/admin"], sitemapUrls: ["https://example.com/sitemap.xml"], crawlDelay: null },
    sitemapData: { found: true, urlCount: 42, urls: ["https://example.com/", "https://example.com/blog"] },
    schemaData:  [{ type: "Article", url: "https://example.com/blog/post-1" }],
    _meta:       { source: "local_estimate", pagesFetched: 10 },
  },
}
```

---

## Implementation note

The existing `pagespeed-insights.js` `collect()` function checks for `apiKey` first. When absent, it delegates to the new local path:

```js
if (!apiKey) return collectLocal(url, request);
// … existing API call
```

`collectLocal()` is a private function in the same file — no new file needed.

---

## Limitations

| What cannot be derived locally | Why |
|---|---|
| True LCP / CLS / INP | Requires browser rendering engine |
| Field data (CrUX) | Requires Google Chrome UX Report data |
| Lighthouse opportunity audits | Requires Lighthouse runner |
| Performance score above 95 | Capped to signal estimate, not authoritative |
