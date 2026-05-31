# confidenceScore.js — Specification

**Last updated:** 2026-05-27
**Anchor:** [upgrade-plan.md](../../upgrade-plan.md) — Phase 2.1
**File to create:** `backend/src/core/confidenceScore.js`

This document is the authoritative specification for the `confidenceScore` core utility. It defines the scoring formula, output shape, API surface, and per-module configuration used by all 16 active module `analysis.js` files.

---

## Purpose

Attaches an honest confidence signal to every analysis payload so the frontend can communicate data reliability to the user. A confidence score prevents a finding from appearing authoritative when it is based on 2 pages rather than 50.

Consumed by: all 16 active module `analysis.js` files.
Displayed by: `ResultRenderer.jsx` — confidence chip inside the Analysis section header.

---

## Scoring formula

```
score = (fieldCompleteness × 0.4) + (sampleAdequacy × 0.35) + (signalAgreement × 0.25)
```

All three components are expressed as 0–100 values. The output `score` is 0–100 (float, rounded to nearest integer).

### Component: `fieldCompleteness`

```
fieldCompleteness = (filledFields / requiredFields) × 100
```

- `filledFields`: count of required fields that are present and non-null in the analysis payload
- `requiredFields`: total count of expected fields for this module (see per-module table below)
- Cap at 100

### Component: `sampleAdequacy`

```
sampleAdequacy = Math.min(sampleSize / sampleTarget, 1) × 100
```

- `sampleSize`: actual number of items analysed (pages, keywords, signals, etc.)
- `sampleTarget`: the module's baseline target for a reliable result (see per-module table below)
- Cap at 100 (more than target does not increase score beyond 100)

### Component: `signalAgreement`

```
signalAgreement = percentage of signals pointing in the same direction
```

- Optional — only compute when the module has multiple signals that can agree or conflict
- If not computable (e.g. single-metric module), use the default value: `75`
- Example: eeat_signals has 6 binary checks; if 5 of 6 say "present", agreement = 83%

---

## Output shape

```js
{
  score:  number,  // 0–100, integer
  label:  string,  // 'High' | 'Medium' | 'Low'
  detail: string,  // one plain-English sentence
}
```

### Label thresholds

| `score` | `label` |
|---|---|
| ≥ 75 | `'High'` |
| ≥ 50 | `'Medium'` |
| < 50 | `'Low'` |

### `detail` string format

The detail string is used as a tooltip in the UI. Format:

- High: `"High confidence · {N} {unit} analysed · all key fields present"`
- Medium: `"Medium confidence · {N} of {target} {unit} analysed · some fields incomplete"`
- Low: `"Low confidence · limited data · results are indicative only"`

---

## API

### `calculateConfidence({ fields, required, sampleSize, sampleTarget, signalAgreement })`

Full calculation using all three components.

```js
calculateConfidence({
  fields:          ['wordCount', 'readabilityScore', 'keywordDensity'],  // keys present in payload
  required:        ['wordCount', 'readabilityScore', 'keywordDensity', 'competitorData'], // all expected keys
  sampleSize:      3,      // pages actually analysed
  sampleTarget:    5,      // pages needed for reliable result
  signalAgreement: 80,     // optional; omit or pass null for default 75
})
// → { score: 67, label: 'Medium', detail: 'Medium confidence · 3 of 5 pages analysed · ...' }
```

### `quickConfidence(filledCount, totalCount)`

Shorthand when only field completeness is known. Uses `sampleAdequacy = 75` and `signalAgreement = 75` as neutral values.

```js
quickConfidence(4, 6)
// → { score: 75, label: 'High', detail: '...' }
```

---

## Per-module configuration table

Each `analysis.js` must call `calculateConfidence()` with the values listed here and attach the result to `analysisPayload.confidence`.

| Module | Required fields | `sampleTarget` | Sample unit |
|---|---|---|---|
| `on_page_seo_scorer` | title, meta, h1, altTags | 10 | pages |
| `eeat_signals` | aboutPage, contactPage, ssl, privacyPolicy, authorBio, schema | 6 | signals |
| `site_architecture` | depthMap, internalLinks, orphanList, redirectChains | 20 | pages |
| `content_listing_insights` | wordCount, readabilityScore, keywordDensity, competitorData | 5 | pages |
| `topical_authority` | coveragePct, topicList, pillarPages, competitorGaps | 10 | topics |
| `optimization_layer` | sections, readabilityScore, keywordDensityPct, freshnessMonths | 5 | sections |
| `creative_messaging_layer` | messageStrength, ctaCount, alignmentScore | 3 | assets |
| `keyword_analysis` | keywords, impressionData, positionData | 20 | keywords |
| `competitor_analysis` | competitorCount, gapDimensions, serpPositions | 5 | competitors |
| `search_intent_classifier` | classifiedKeywords, intentDistribution, misalignmentCount | 20 | keywords |
| `serp_feature_analyzer` | featuresDetected, ownershipData, gapList | 10 | keywords |
| `technical_seo_audit` | performanceScore, lcp, tbt, cls, fcp | 1 | URL |
| `backlink_intelligence` | domainAuthority, backlinkCount, referringDomains, anchorDistribution | 50 | backlinks |
| `rank_tracking` | trackedKeywords, positionData, clickData, impressionData | 20 | keywords |
| `analytics_integration` | sessions, bounceRate, conversionRate, trafficSources | 30 | days of data |
| `unified_workflow_layer` | sourceModuleCount, synthesisPct, actionCount | 8 | contributing modules |

---

## Attachment pattern in `analysis.js`

```js
const { calculateConfidence } = require('../../core/confidenceScore');

// After computing analysis, before returning analysisPayload:
const confidence = calculateConfidence({
  fields:      Object.keys(payload).filter(k => payload[k] != null),
  required:    ['wordCount', 'readabilityScore', 'keywordDensity', 'competitorData'],
  sampleSize:  pages.length,
  sampleTarget: 5,
});

return {
  ...payload,
  confidence,
};
```

---

## Implementation skeleton

```js
// backend/src/core/confidenceScore.js

function calculateConfidence({ fields = [], required = [], sampleSize = 0, sampleTarget = 1, signalAgreement = null }) {
  const filledFields = required.filter(f => fields.includes(f)).length;
  const fieldCompleteness = required.length > 0 ? (filledFields / required.length) * 100 : 75;
  const sampleAdequacy = Math.min(sampleSize / Math.max(sampleTarget, 1), 1) * 100;
  const agreement = signalAgreement != null ? signalAgreement : 75;

  const score = Math.round((fieldCompleteness * 0.4) + (sampleAdequacy * 0.35) + (agreement * 0.25));
  const label = score >= 75 ? 'High' : score >= 50 ? 'Medium' : 'Low';

  let detail;
  if (label === 'High') {
    detail = `High confidence · ${sampleSize} ${sampleTarget > 1 ? 'items' : 'URL'} analysed · all key fields present`;
  } else if (label === 'Medium') {
    detail = `Medium confidence · ${sampleSize} of ${sampleTarget} items analysed · some fields incomplete`;
  } else {
    detail = 'Low confidence · limited data · results are indicative only';
  }

  return { score, label, detail };
}

function quickConfidence(filledCount, totalCount) {
  return calculateConfidence({
    fields:   Array.from({ length: filledCount }, (_, i) => String(i)),
    required: Array.from({ length: totalCount },  (_, i) => String(i)),
    sampleSize:   totalCount,
    sampleTarget: totalCount,
  });
}

module.exports = { calculateConfidence, quickConfidence };
```
