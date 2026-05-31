# Module Analysis Output Contracts

**Last updated:** 2026-05-27
**Anchor:** [upgrade-plan.md](../../upgrade-plan.md) — Phase 3.1
**Related:** [confidence-score-spec.md](confidence-score-spec.md) · [anomaly-detector-spec.md](anomaly-detector-spec.md)

This document defines the exact output shape each `analysis.js` file must produce after the Phase 3 severity gradient work. Every module section lists: (a) what new/changed fields are required, (b) severity gradient rules, and (c) anomaly detection usage where applicable.

All existing fields are **preserved**. Only additions and upgrades are listed here — nothing is removed.

Every `analysisPayload` must also include `confidence` (see [confidence-score-spec.md](confidence-score-spec.md)).

---

## 1. on_page_seo_scorer

**File:** `backend/src/modules/on-page-seo-scorer/analysis.js`

### New / upgraded fields

```js
{
  // Per-page title analysis — replaces simple 'title_too_short' flag
  title: {
    current:  string | null,   // actual title text found
    charCount: number | null,  // character count
    target:   '50–60 chars',
    gap:      number | null,   // target_mid - charCount (positive = too short, negative = too long)
    severity: 'high' | 'medium' | 'low' | 'ok',
    // severity rules: gap > 20 → 'high'; gap 5–20 → 'medium'; gap < 5 → 'low'; within range → 'ok'
  },

  // Per-page meta description analysis
  metaDescription: {
    current:  string | null,
    charCount: number | null,
    target:   '155–160 chars',
    gap:      number | null,
    severity: 'high' | 'medium' | 'low' | 'ok',
  },

  // H1 analysis
  h1: {
    found:   boolean,
    count:   number,           // 0 = missing; 1 = good; >1 = multiple (problem)
    current: string | null,    // actual H1 text
    severity: 'high' | 'medium' | 'ok',
    // severity rules: count === 0 → 'high'; count > 1 → 'medium'; count === 1 → 'ok'
  },

  // Image alt tags
  imageAlts: {
    total:   number,           // total images on page(s)
    missing: number,           // count without alt text
    severity: 'high' | 'medium' | 'ok',
    // severity rules: missing > 5 → 'high'; missing 1–5 → 'medium'; missing === 0 → 'ok'
  },

  // Keyword density per page
  keywordDensity: {
    current:  number,    // percentage, e.g. 0.3
    target:   { min: 0.5, max: 2.0 },
    gap:      number,    // target.min - current (positive = too sparse)
    severity: 'high' | 'medium' | 'ok',
  },

  confidence: { score, label, detail },  // from calculateConfidence()
}
```

**Severity rules summary:**

| Signal | High | Medium | Low/OK |
|---|---|---|---|
| Title char gap | > 20 chars | 5–20 chars | < 5 chars or within range |
| Meta char gap | > 30 chars | 10–30 chars | < 10 chars or within range |
| H1 count | 0 | > 1 | exactly 1 |
| Missing alts | > 5 | 1–5 | 0 |
| Keyword density gap | > 1.0% | 0.5–1.0% | < 0.5% |

---

## 2. eeat_signals

**File:** `backend/src/modules/eeat-signals/analysis.js`

### New / upgraded fields

```js
{
  signalSummary: {
    total:    number,   // always 6 (the 6 checked signals)
    present:  number,
    absent:   number,
    criticalAbsent: string[],  // subset of absent signals classified as critical
    // critical signals: 'ssl', 'aboutPage', 'contactPage'
    // medium signals:   'privacyPolicy', 'authorBio', 'schema'
  },

  signals: {
    ssl:           { present: boolean, severity: 'high' | 'ok' },
    aboutPage:     { present: boolean, severity: 'high' | 'ok' },
    contactPage:   { present: boolean, severity: 'high' | 'ok' },
    privacyPolicy: { present: boolean, severity: 'medium' | 'ok' },
    authorBio:     { present: boolean, severity: 'medium' | 'ok' },
    schema:        { present: boolean, severity: 'medium' | 'ok' },
  },

  overallSeverity: 'high' | 'medium' | 'low',
  // rules: any critical absent → 'high'; any medium absent → 'medium'; all present → 'low'

  confidence: { score, label, detail },
}
```

---

## 3. site_architecture

**File:** `backend/src/modules/site-architecture/analysis.js`

### New / upgraded fields

```js
{
  depthDistribution: {
    byDepth: { [depth: number]: number },  // { 1: 1, 2: 8, 3: 24, 4: 3 }
    maxDepth: number,
    avgDepth: number,
    deepPages: string[],   // URLs at depth > 3 (hard-to-crawl risk)
    severity: 'high' | 'medium' | 'ok',
    // severity: maxDepth > 4 → 'high'; maxDepth === 4 → 'medium'; ≤ 3 → 'ok'
  },

  orphanPages: {
    count:    number,
    pages:    string[],   // orphan page URLs
    severity: 'high' | 'medium' | 'ok',
    // severity: count > 10 → 'high'; count 1–10 → 'medium'; 0 → 'ok'
  },

  redirectChains: {
    count:    number,
    chains:   Array<{ from: string, to: string, steps: number }>,
    severity: 'high' | 'medium' | 'ok',
    // severity: any chain → 'medium'; count > 5 → 'high'; 0 → 'ok'
  },

  internalLinkAnomalies: Array<{   // from flagPageAnomaly(pages, 'internalLinks')
    url:    string,
    value:  number,
    zscore: number,
    label:  string,
  }>,

  mostLinkedPages: Array<{ url: string, inboundLinks: number }>,  // top 5

  confidence: { score, label, detail },
}
```

---

## 4. content_listing_insights

**File:** `backend/src/modules/content-listing-insights/analysis.js`

### New / upgraded fields

```js
{
  contentDepth: {
    wordCount:          number,
    competitorAvgWords: number | null,
    wordCountGap:       number | null,   // competitorAvgWords - wordCount (positive = behind)
    gapSeverity: 'high' | 'medium' | 'ok',
    // severity: gap > 500 → 'high'; gap 200–500 → 'medium'; gap < 200 → 'ok'
  },

  readability: {
    fleschScore:   number | null,   // 0–100
    gradeLabel:    string,          // plain English: 'University level' | 'High school' | 'Easy to read'
    // grade rules: score < 30 → 'University level'; 30–60 → 'High school'; > 60 → 'Easy to read'
    severity: 'high' | 'medium' | 'ok',
    // severity: score < 30 → 'high'; 30–60 → 'medium'; > 60 → 'ok'
  },

  keywordCoverage: {
    density:       number,    // percentage
    target:        { min: 0.5, max: 2.0 },
    gap:           number,    // target.min - density
    severity:      'high' | 'medium' | 'ok',
  },

  confidence: { score, label, detail },
}
```

**`gradeLabel` mapping:**

| Flesch score | `gradeLabel` |
|---|---|
| ≥ 70 | `'Easy to read'` |
| 60–69 | `'Standard (high school)'` |
| 50–59 | `'Fairly difficult'` |
| 30–49 | `'Difficult (university level)'` |
| < 30 | `'Very difficult (academic)'` |

---

## 5. topical_authority

**File:** `backend/src/modules/topical-authority/analysis.js`

### New / upgraded fields

```js
{
  coverage: {
    pct:        number,   // 0–100, e.g. 42
    topicCount: number,   // total topics evaluated
    covered:    number,   // topics covered
    uncovered:  number,   // topics missing
    tier: 'established' | 'developing' | 'thin',
    // tier: pct >= 70 → 'established'; pct >= 40 → 'developing'; < 40 → 'thin'
    severity: 'high' | 'medium' | 'ok',
    // severity: tier === 'thin' → 'high'; 'developing' → 'medium'; 'established' → 'ok'
  },

  pillarPages: {
    count:       number,
    missing:     string[],   // core topic names without a pillar page
    hasPillars:  boolean,
    severity:    'high' | 'medium' | 'ok',
    // severity: !hasPillars → 'high'; partial → 'medium'; all present → 'ok'
  },

  competitorGap: {
    competitorCoveragePct: number | null,
    gap: number | null,    // competitorCoveragePct - coverage.pct (positive = behind competitor)
  },

  clusterAnomalies: Array<{   // from flagPageAnomaly(clusters, 'coveragePct')
    url:    string,
    value:  number,
    zscore: number,
    label:  string,
  }>,

  confidence: { score, label, detail },
}
```

---

## 6. optimization_layer

**File:** `backend/src/modules/optimization-layer/analysis.js`

### New / upgraded fields

Per-section (each section in `sections[]` gains these fields):

```js
{
  // Existing section fields preserved
  sectionId:   string,
  sectionTitle: string,

  // New gradient fields per section
  optimizationScore: number,     // 0–100
  scoreSeverity:     'high' | 'medium' | 'ok',
  // severity: score < 40 → 'high'; 40–70 → 'medium'; > 70 → 'ok'

  readability: {
    fleschScore:  number | null,
    gradeLabel:   string,          // same mapping as content_listing_insights
    severity:     'high' | 'medium' | 'ok',
  },

  keywordDensity: {
    current:   number,     // percentage
    target:    { min: 0.5, max: 2.0 },
    gap:       number,
    severity:  'high' | 'medium' | 'ok',
  },

  freshness: {
    ageMonths:  number | null,
    label:      string,            // 'Up to date' | 'Getting stale' | 'Potentially stale'
    isStale:    boolean,
    // stale: ageMonths > 12; getting stale: ageMonths 6–12; up to date: < 6
    severity:   'high' | 'medium' | 'ok',
  },
}
```

**Top-level additions:**

```js
{
  overallScore:    number,     // average of all section optimizationScore values
  overallSeverity: 'high' | 'medium' | 'ok',
  staleCount:      number,     // sections where isStale === true
  confidence:      { score, label, detail },
}
```

---

## 7. creative_messaging_layer

**File:** `backend/src/modules/creative-messaging-layer/analysis.js`

### New / upgraded fields

```js
{
  messageStrength: {
    score:    number,    // 0–50
    max:      50,
    pct:      number,    // score / 50 * 100
    tier:     'strong' | 'developing' | 'poor',
    // tier: score >= 35 → 'strong'; score >= 20 → 'developing'; < 20 → 'poor'
    severity: 'high' | 'medium' | 'ok',
    // severity: tier === 'poor' → 'high'; 'developing' → 'medium'; 'strong' → 'ok'
  },

  cta: {
    count:       number,
    hasCta:      boolean,
    severity:    'high' | 'ok',
    // severity: !hasCta → 'high'; has at least one → 'ok'
  },

  themeAlignment: {
    score:       number,    // 0–100
    severity:    'high' | 'medium' | 'ok',
  },

  confidence: { score, label, detail },
}
```

---

## 8. keyword_analysis

**File:** `backend/src/modules/keyword-analysis/analysis.js`

### New / upgraded fields

Per keyword in `keywords[]`:

```js
{
  keyword:        string,
  position:       number | null,
  impressions:    number | null,
  clicks:         number | null,
  ctr:            number | null,   // 0.0–1.0
  trend:          'rising' | 'declining' | 'stable',
  opportunityBand: 'quick_win' | 'opportunity' | 'monitor' | 'unknown',
  // quick_win:  position 4–10, impressions > 100
  // opportunity: position 11–20
  // monitor:    position > 20
  positionGap:    number | null,   // position - 3 (positive = how far from top 3)
}
```

**Top-level additions:**

```js
{
  quickWinCount:    number,   // keywords in quick_win band
  opportunityCount: number,
  avgPosition:      number | null,
  confidence:       { score, label, detail },
}
```

---

## 9. competitor_analysis

**File:** `backend/src/modules/competitor-analysis/analysis.js`

### New / upgraded fields

Per competitor in `competitors[]`:

```js
{
  competitor:          string,   // domain or name
  overallPosition:     'leading' | 'parity' | 'trailing',
  // leading: site scores higher on majority of dimensions
  // trailing: competitor scores higher on majority

  gapDimensions: Array<{
    dimension:   string,    // e.g. 'Content depth', 'Backlink authority', 'Topical coverage'
    yourScore:   number,    // 0–100
    theirScore:  number,    // 0–100
    gap:         number,    // theirScore - yourScore (positive = you are behind)
    direction:   'ahead' | 'behind' | 'parity',
    severity:    'high' | 'medium' | 'ok',
    // severity: gap > 25 → 'high'; gap 10–25 → 'medium'; gap < 10 → 'ok'
  }>,
}
```

**Top-level additions:**

```js
{
  competitivePosition: 'leading' | 'mixed' | 'trailing',
  highestGaps: Array<{ dimension, gap }>,   // top 3 gaps across all competitors
  confidence:  { score, label, detail },
}
```

---

## 10. search_intent_classifier

**File:** `backend/src/modules/search-intent-classifier/analysis.js`

### New / upgraded fields

```js
{
  intentDistribution: {
    informational: number,   // percentage 0–100
    transactional: number,
    commercial:    number,
    navigational:  number,
  },

  // Plain-English distribution description
  dominantIntent: string,   // e.g. 'informational'
  dominantPct:    number,

  misalignment: {
    count:         number,
    pct:           number,    // misalignedCount / totalKeywords * 100
    keywords:      Array<{    // misaligned keywords
      keyword:     string,
      detectedIntent: string,
      pageIntent:  string,   // what the current page signals
    }>,
    severity: 'high' | 'medium' | 'ok',
    // severity: pct > 30 → 'high'; pct 10–30 → 'medium'; pct < 10 → 'ok'
  },

  confidence: { score, label, detail },
}
```

---

## 11. serp_feature_analyzer

**File:** `backend/src/modules/serp-feature-analyzer/analysis.js`

### New / upgraded fields

```js
{
  featuresOwned: string[],   // feature types currently captured

  featuresGap: Array<{
    feature:     string,    // e.g. 'Featured Snippet', 'People Also Ask', 'Image Pack'
    owned:       false,
    ctrBoost:    string,    // e.g. '+20–30%'
    ctrBoostMax: number,    // numeric max for sorting, e.g. 30
    requirement: string,    // plain English: what content change is needed
    keywords:    string[],  // keywords where this feature appears
  }>,

  highValueGaps: Array<{ feature, ctrBoostMax, requirement }>,  // gaps with ctrBoostMax > 15

  overallSeverity: 'high' | 'medium' | 'ok',
  // severity: highValueGaps.length > 2 → 'high'; > 0 → 'medium'; 0 → 'ok'

  confidence: { score, label, detail },
}
```

---

## 12. technical_seo_audit

**File:** `backend/src/modules/technical-seo-audit/analysis.js`

### New / upgraded fields

```js
{
  coreWebVitals: {
    lcp: {
      value:    number | null,   // seconds, e.g. 3.2
      target:   2.5,
      gap:      number | null,   // value - target (positive = failing)
      severity: 'high' | 'medium' | 'ok',
      // severity: value > 4.0 → 'high'; 2.5–4.0 → 'medium'; < 2.5 → 'ok'
    },
    tbt: {
      value:    number | null,   // milliseconds
      target:   200,
      gap:      number | null,
      severity: 'high' | 'medium' | 'ok',
      // severity: value > 600 → 'high'; 200–600 → 'medium'; < 200 → 'ok'
    },
    cls: {
      value:    number | null,   // dimensionless, e.g. 0.15
      target:   0.1,
      gap:      number | null,
      severity: 'high' | 'medium' | 'ok',
      // severity: value > 0.25 → 'high'; 0.1–0.25 → 'medium'; < 0.1 → 'ok'
    },
    fcp: {
      value:    number | null,   // seconds
      target:   1.8,
      gap:      number | null,
      severity: 'high' | 'medium' | 'ok',
    },
  },

  performanceScore: {
    value:    number | null,   // 0–100
    target:   90,
    gap:      number | null,   // target - value
    severity: 'high' | 'medium' | 'ok',
    // severity: value < 50 → 'high'; 50–90 → 'medium'; >= 90 → 'ok'
  },

  overallSeverity: 'high' | 'medium' | 'ok',
  // highest severity across all CWV + performance score

  confidence: { score, label, detail },
}
```

---

## 13. backlink_intelligence

**File:** `backend/src/modules/backlink-intelligence/analysis.js`

### New / upgraded fields

```js
{
  domainAuthority: {
    current:  number | null,   // 0–100
    target:   number,          // bracket target: ceil to next 10 (DA 28 → target 40)
    gap:      number | null,   // target - current
    severity: 'high' | 'medium' | 'ok',
    // severity: current < 20 → 'high'; 20–40 → 'medium'; > 40 → 'ok'
  },

  linkProfile: {
    totalBacklinks:    number | null,
    referringDomains:  number | null,
    linkVelocity:      'growing' | 'stable' | 'declining',
    toxicLinkCount:    number | null,
    anchorDiversity:   number | null,   // percentage of diverse anchors (non-exact-match)
  },

  toxicSeverity: 'high' | 'medium' | 'ok',
  // severity: toxicLinkCount > 20 → 'high'; 5–20 → 'medium'; < 5 → 'ok'

  confidence: { score, label, detail },
}
```

---

## 14. rank_tracking

**File:** `backend/src/modules/rank-tracking/analysis.js`

### New / upgraded fields

Per keyword in `keywords[]`:

```js
{
  keyword:     string,
  position:    number | null,
  positionTarget: 3,           // always 3 (top 3 goal)
  positionGap: number | null,  // position - 3 (positive = how far from top 3)
  ctr:         number | null,
  impressions: number | null,
  clicks:      number | null,
  isQuickWin:  boolean,        // positionGap <= 7 (positions 4–10)
  severity:    'high' | 'medium' | 'ok',
  // severity: position > 20 → 'high'; 10–20 → 'medium'; ≤ 10 → 'ok'
}
```

**Top-level additions:**

```js
{
  avgPosition:   number | null,
  quickWinCount: number,
  droppingCount: number,   // keywords that declined since last run
  confidence:    { score, label, detail },
}
```

---

## 15. analytics_integration

**File:** `backend/src/modules/analytics-integration/analysis.js`

### New / upgraded fields

```js
{
  bounceRate: {
    current:   number | null,     // percentage, e.g. 78
    benchmark: 55,                // industry default benchmark
    gap:       number | null,     // current - benchmark (positive = above benchmark = worse)
    severity:  'high' | 'medium' | 'ok',
    // severity: gap > 25 → 'high'; gap 10–25 → 'medium'; gap < 10 → 'ok'
  },

  conversionRate: {
    current:   number | null,    // percentage, e.g. 1.2
    benchmark: 2.5,              // industry default benchmark
    gap:       number | null,    // benchmark - current (positive = below benchmark = worse)
    severity:  'high' | 'medium' | 'ok',
    // severity: gap > 1.5 → 'high'; gap 0.5–1.5 → 'medium'; gap < 0.5 → 'ok'
  },

  sessionDuration: {
    avgSeconds: number | null,
    benchmark:  120,             // 2 minutes default benchmark
    gap:        number | null,   // benchmark - avgSeconds (positive = below benchmark)
    severity:   'high' | 'medium' | 'ok',
  },

  topTrafficSources: Array<{ source: string, sessions: number, pct: number }>,

  confidence: { score, label, detail },
}
```

---

## 16. unified_workflow_layer

**File:** `backend/src/modules/unified-workflow-layer/analysis.js`

### New / upgraded fields

```js
{
  // Existing synthesis fields preserved

  // New aggregate severity summary
  severitySummary: {
    critical: number,   // count of critical/high severity findings across all modules
    medium:   number,
    low:      number,
  },

  // Top 5 highest-severity cross-module findings
  topIssues: Array<{
    moduleKey:   string,
    finding:     string,     // plain-English one-liner
    severity:    'high' | 'medium' | 'low',
    actionType:  string,     // links to actionMetrics key
  }>,

  // Conflict detection — see Phase 3.2
  conflicts: Array<{
    modules:        string[],      // moduleKeys involved
    description:    string,        // plain English: what the conflict is
    recommendation: string,        // how to resolve
  }>,

  // Convergence detection — see Phase 3.2
  convergentSignals: Array<{
    issue:            string,      // plain English: what the shared issue is
    flaggedBy:        string[],    // moduleKeys that all flagged this
    combinedSeverity: 'critical' | 'high' | 'medium',
  }>,

  confidence: { score, label, detail },
}
```

### Conflict detection rules (Phase 3.2.1)

| Conflict | Module A says | Module B says | Description |
|---|---|---|---|
| Content volume vs quality | optimization_layer: add more content | on_page_seo_scorer: thin content penalised | Adding words without readability improvement won't help |
| Keyword expansion vs intent | keyword_analysis: target keyword X | search_intent_classifier: keyword X is informational | Targeting X transactionally misaligns with user intent |
| Content volume vs architecture | topical_authority: thin coverage | site_architecture: too many pages | Build deeper pages, not more shallow ones |

### Convergence detection rules (Phase 3.2.2)

Issue is convergent when 2+ modules all return a severity of `'high'` or `'medium'` for the same root cause category:

| Root cause | Triggered by |
|---|---|
| Thin content | content_listing_insights + topical_authority + optimization_layer |
| Missing trust signals | eeat_signals + backlink_intelligence |
| Poor technical performance | technical_seo_audit + on_page_seo_scorer (Core Web Vitals) |
| Intent misalignment | search_intent_classifier + keyword_analysis |
| Crawl issues | site_architecture + on_page_seo_scorer (orphan pages) |
