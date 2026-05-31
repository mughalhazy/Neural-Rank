# Local Adapter Spec — rank_tracking

**Last updated:** 2026-05-31
**Status:** DRAFT — pending approval before implementation
**File to create:** `backend/src/integrations/adapters/rank-tracking.js`

---

## Purpose

Provide a zero-credential local fallback for `rank_tracking` that derives keyword visibility estimates from on-page HTML signals, making the module runnable without a SERP API key.

---

## What analysis.js needs

```
normalizedPayload: {
  rankEntries: [{
    rankId:           string,
    keyword:          string,
    currentPosition:  number,      // 1–100
    previousPosition: number|null, // null on first run (no historical data locally)
    clicks:           number|null, // null — not derivable without real GSC/SERP data
    impressions:      number|null, // null — not derivable without real SERP data
    ctr:              number|null, // null — not derivable without real SERP data
    rankingUrl:       string,
  }]
}
```

`previousPosition` is always `null` in local mode — the module classifies these as `movement_type: "new_tracking"`, which is valid and safe.

---

## Keyword source (priority order)

1. `request.keywords[]` — user-supplied list (preferred; used as-is)
2. Auto-extracted from page HTML:
   - Title words (weight 3)
   - H1 words (weight 2)
   - H2 words (weight 1.5)
   - Stop words removed, duplicates collapsed, max 20 keywords

---

## Position estimation

Fetch the target page. For each keyword compute a **prominence score**:

```
score = (inTitle ? 30 : 0)
      + (inH1    ? 20 : 0)
      + (inH2    ? 15 : 0)
      + (inMetaDesc ? 10 : 0)
      + min(occurrences_in_body × 2, 25)
```

Map score to estimated position:

| Prominence score | Estimated position bucket |
|---|---|
| 70–100 | 1–5 |
| 50–69 | 6–15 |
| 30–49 | 16–30 |
| 10–29 | 31–60 |
| 0–9 | 61–100 |

Within each bucket, assign a random position (seeded by keyword string hash for determinism across runs on the same URL).

---

## Normalized payload shape

```js
{
  status: "integration_connected",
  normalizedPayload: {
    rankEntries: [
      {
        rankId:          "rank_1",
        keyword:         "seo tools",
        currentPosition: 8,
        previousPosition: null,
        clicks:          null,
        impressions:     null,
        ctr:             null,
        rankingUrl:      "https://example.com",
      }
      // … one entry per keyword
    ],
    _meta: { source: "local_estimate", pagesFetched: 1 },
  },
}
```

`_meta.source = "local_estimate"` is passed through by `service.js` and surfaced in `integrationStatus`.

---

## Limitations

| What cannot be derived locally | Why |
|---|---|
| Real search position | Requires actual SERP API query |
| Position history / movement | No persistent store between runs |
| Clicks / impressions / CTR | Requires GSC or SERP provider data |
| Competitor ranking positions | Out of scope for single-URL fetch |

The module still produces full output: position-zero opportunities, CTR efficiency analysis (using estimated positions), and rank-improvement action items.

---

## Edge cases

- **URL unreachable** → return `status: "integration_error"` with reason
- **No keywords resolvable** → return one synthetic entry for the page title as keyword at position 50, so the module always has something to analyse
- **Keywords longer than 5 words** → truncate to first 5 words (SERP keyword norm)
