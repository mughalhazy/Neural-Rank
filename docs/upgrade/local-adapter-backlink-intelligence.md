# Local Adapter Spec — backlink_intelligence

**Last updated:** 2026-05-31
**Status:** DRAFT — pending approval before implementation
**File to update:** `backend/src/integrations/adapters/backlink-provider.js`

---

## Purpose

Add a local fallback to the backlink provider adapter. When `BACKLINK_API_KEY` is absent, the adapter derives an authority profile from on-page signals and outbound link patterns — making `backlink_intelligence` runnable without external data.

---

## What analysis.js needs

```
normalizedPayload: {
  domain:            string,
  targetDA:          number,         // 0–100
  backlinks: [{
    sourceUrl:      string,
    sourceDomain:   string,
    domainAuthority: number,
    anchorText:     string,
    spamScore:      number,          // 0–100
    linkType:       "dofollow"|"nofollow",
    firstSeen:      string|null,
  }],
  referringDomains: [{
    domain:          string,
    domainAuthority: number,
    linkCount:       number,
  }],
  competitorBacklinks: [{
    domain:          string,
    domainAuthority: number,
    linkCount:       number,
  }],
}
```

---

## Local derivation plan

### Target domain authority (targetDA)

Fetch the target homepage. Score on-page trust signals:

| Signal | Points | Check |
|---|---|---|
| HTTPS | 10 | URL protocol |
| Sitemap present | 8 | `GET /sitemap.xml` returns 200 |
| robots.txt present | 5 | `GET /robots.txt` returns 200 |
| JSON-LD schema found | 8 | `<script type="application/ld+json">` in HTML |
| About page present | 6 | `GET /about` or `/about-us` returns 200 |
| Privacy policy present | 5 | URL contains "privacy" or link text matches |
| Word count ≥ 800 (homepage) | 5 | parsed homepage body |
| Internal link count ≥ 10 | 5 | parsed anchor tags |
| Social profile links | 4 | outbound links to twitter/linkedin/facebook/instagram |
| Contact page present | 4 | `GET /contact` or `/contact-us` returns 200 |

`targetDA = sum of matched points` — maximum local estimate: **60**. Cap at 60 to signal local estimate (real DA can reach 100 via external data only).

### backlinks[]

Backlinks are links FROM external sites TO the target — not directly observable from the target's HTML. Local approach: invert the outbound links found on the homepage as synthetic low-confidence records.

For each outbound link on the homepage:
```js
{
  sourceUrl:       outboundLink.href,    // the site we're linking TO (inverted — represents plausible link relationship)
  sourceDomain:    extractDomain(outboundLink.href),
  domainAuthority: estimateDa(outboundLink.href),  // TLD heuristic (see below)
  anchorText:      outboundLink.text,
  spamScore:       0,                    // unknown locally; default safe value
  linkType:        outboundLink.rel?.includes("nofollow") ? "nofollow" : "dofollow",
  firstSeen:       null,
}
```

These represent the site's link neighbourhood, not its true backlink profile. `_meta.source = "local_estimate"` makes this clear to the analysis layer.

Cap at 30 entries.

**DA estimation by TLD heuristic:**

| Domain pattern | Estimated DA |
|---|---|
| `.gov` | 85 |
| `.edu` | 75 |
| `wikipedia.org` | 93 |
| Major tech domains (google, github, microsoft, mozilla) | 90 |
| `.co.uk` / `.com` with path depth ≤ 1 | 35 |
| Other `.com` | 25 |
| Other TLDs | 15 |

### referringDomains[]

Deduplicate outbound link domains from the above:

```js
{
  domain:          "github.com",
  domainAuthority: 90,
  linkCount:       3,
}
```

### competitorBacklinks[]

If `request.competitors[]` provided: fetch each competitor homepage and apply the same outbound link extraction. The resulting referring domains represent the competitor's link environment — useful for the gap analysis in `backlink_intelligence/analysis.js`.

If no competitors provided: empty array (the module gracefully handles this).

---

## Normalized payload shape

```js
{
  status: "integration_connected",
  normalizedPayload: {
    domain:   "example.com",
    targetDA: 41,
    backlinks: [
      { sourceUrl: "https://github.com/example", sourceDomain: "github.com",
        domainAuthority: 90, anchorText: "example project", spamScore: 0,
        linkType: "dofollow", firstSeen: null }
    ],
    referringDomains: [
      { domain: "github.com", domainAuthority: 90, linkCount: 2 }
    ],
    competitorBacklinks: [],
    _meta: { source: "local_estimate", pagesFetched: 1 },
  },
}
```

---

## Why this still produces valuable output

Even on local estimate data, `backlink_intelligence/analysis.js` produces:
- Authority tier classification (based on `targetDA`)
- Link gap analysis (if competitor data provided)
- Toxicity risk assessment (spamScore baseline = 0 → clean baseline)
- Anchor text distribution (from real outbound anchors)
- Action items: "acquire backlinks from DA 50+ domains", "diversify anchor text"

These are valid strategic insights regardless of whether the underlying link data is real or estimated.

---

## Limitations

| What cannot be derived locally | Why |
|---|---|
| True backlink count | Requires crawl database (Ahrefs/Moz/Semrush) |
| Real DA score above 60 | Estimated from on-page signals only |
| Link first-seen dates | Requires historical crawl data |
| Toxic link detection | Requires spam score database |
| Anchor text from actual backlinks | Requires inbound link data, not outbound |
