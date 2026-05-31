# anomalyDetector.js — Specification

**Last updated:** 2026-05-27
**Anchor:** [upgrade-plan.md](../../upgrade-plan.md) — Phase 3.3
**File to create:** `backend/src/core/anomalyDetector.js`

This document is the authoritative specification for the `anomalyDetector` core utility. It defines the statistical outlier detection functions used by `site-architecture` and `topical-authority` to surface non-obvious patterns.

---

## Purpose

Moves anomaly detection from a binary threshold (hardcoded "> 3 links is too many") to a data-driven statistical method that adapts to each site's actual distribution. A page with 12 internal links is an anomaly on a small 10-page site but normal on a 500-page site.

Consumed by:
- `backend/src/modules/site-architecture/analysis.js` — flags pages with abnormal internal link counts
- `backend/src/modules/topical-authority/analysis.js` — flags topic clusters where coverage drops sharply

---

## Algorithm: z-score method

```
z = (value - mean) / standardDeviation
```

A value is an outlier if `Math.abs(z) > threshold` (default threshold: `2.5`).

- `threshold = 2.5` catches ~1.2% of a normal distribution as outliers (roughly 1-in-80 items)
- Lower threshold (e.g. `2.0`) is more sensitive; higher (e.g. `3.0`) catches only extremes
- Returns empty array if `values.length < 3` — insufficient data for reliable statistics

---

## API

### `detectOutlier(values: number[], threshold = 2.5) → number[]`

Returns the **indices** of values that are statistical outliers.

```js
detectOutlier([2, 3, 2, 3, 2, 45, 3, 2], 2.5)
// → [5]   (index 5, value 45, is the outlier)

detectOutlier([1, 2], 2.5)
// → []    (insufficient data — fewer than 3 values)

detectOutlier([10, 12, 11, 10, 13, 11], 2.5)
// → []    (no outliers — values are tightly clustered)
```

**Behaviour:**
- Returns `[]` when `values.length < 3`
- Returns `[]` when standard deviation is 0 (all values identical)
- Only returns indices — callers look up original items by index

---

### `flagPageAnomaly(pages: object[], metric: string, threshold = 2.5) → object[]`

Takes an array of page objects, extracts the named `metric` from each, and returns only the anomalous pages with their z-score and a plain-English label.

```js
flagPageAnomaly(
  [
    { url: '/home',    internalLinks: 3  },
    { url: '/blog',    internalLinks: 4  },
    { url: '/pricing', internalLinks: 2  },
    { url: '/about',   internalLinks: 47 },
  ],
  'internalLinks',
  2.5
)
// → [
//   {
//     url:    '/about',
//     value:  47,
//     zscore: 2.97,
//     label:  'Unusually high internalLinks (47 vs avg 14) — review for silo imbalance',
//   }
// ]
```

**Output shape per anomaly:**

```js
{
  url:    string,   // page URL or identifier
  value:  number,   // the anomalous metric value
  zscore: number,   // z-score (2 decimal places)
  label:  string,   // plain-English description of the anomaly
}
```

**`label` format:**
- High outlier: `"Unusually high {metric} ({value} vs avg {mean}) — {hint}"`
- Low outlier: `"Unusually low {metric} ({value} vs avg {mean}) — {hint}"`

**Hints by metric:**
| `metric` | hint |
|---|---|
| `internalLinks` | `"review for silo imbalance"` |
| `depth` | `"page may be hard to crawl"` |
| `coveragePct` | `"topic cluster has a sharp coverage gap"` |
| _(any other)_ | `"investigate for root cause"` |

---

### `detectDropoff(values: number[], threshold = 0.5) → number[]`

Returns **indices** where a value drops by more than `threshold × previous value` relative to the preceding item in the sequence.

Used by `topical-authority/analysis.js` to detect sharp coverage drops between consecutive topic clusters.

```js
detectDropoff([80, 75, 70, 30, 68, 65], 0.5)
// → [3]   (index 3: value 30 is less than 50% of value 70 at index 2)

detectDropoff([80, 60, 40, 20], 0.5)
// → []    (each drop is exactly 50% — not greater than threshold)
```

**Behaviour:**
- Returns `[]` when `values.length < 2`
- Threshold is relative: `values[i] < (1 - threshold) × values[i - 1]`

---

## Implementation skeleton

```js
// backend/src/core/anomalyDetector.js

function mean(values) {
  return values.reduce((s, v) => s + v, 0) / values.length;
}

function stdDev(values, avg) {
  const variance = values.reduce((s, v) => s + Math.pow(v - avg, 2), 0) / values.length;
  return Math.sqrt(variance);
}

function detectOutlier(values, threshold = 2.5) {
  if (!Array.isArray(values) || values.length < 3) return [];
  const avg = mean(values);
  const sd = stdDev(values, avg);
  if (sd === 0) return [];
  return values
    .map((v, i) => ({ i, z: Math.abs((v - avg) / sd) }))
    .filter(({ z }) => z > threshold)
    .map(({ i }) => i);
}

function flagPageAnomaly(pages, metric, threshold = 2.5) {
  if (!Array.isArray(pages) || pages.length < 3) return [];
  const values = pages.map(p => Number(p[metric] ?? 0));
  const avg = mean(values);
  const sd = stdDev(values, avg);
  if (sd === 0) return [];

  const HINTS = {
    internalLinks: 'review for silo imbalance',
    depth:         'page may be hard to crawl',
    coveragePct:   'topic cluster has a sharp coverage gap',
  };
  const hint = HINTS[metric] || 'investigate for root cause';

  return pages
    .map((page, i) => {
      const v = values[i];
      const z = (v - avg) / sd;
      if (Math.abs(z) <= threshold) return null;
      const dir = z > 0 ? 'high' : 'low';
      return {
        url:    page.url || page.id || String(i),
        value:  v,
        zscore: Math.round(z * 100) / 100,
        label:  `Unusually ${dir} ${metric} (${v} vs avg ${Math.round(avg)}) — ${hint}`,
      };
    })
    .filter(Boolean);
}

function detectDropoff(values, threshold = 0.5) {
  if (!Array.isArray(values) || values.length < 2) return [];
  return values
    .map((v, i) => {
      if (i === 0) return null;
      const prev = values[i - 1];
      return v < (1 - threshold) * prev ? i : null;
    })
    .filter(i => i !== null);
}

module.exports = { detectOutlier, flagPageAnomaly, detectDropoff };
```
