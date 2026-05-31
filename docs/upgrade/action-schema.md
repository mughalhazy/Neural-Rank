# Action Schema — Extended Contract

**Last updated:** 2026-05-27
**Anchor:** [upgrade-plan.md](../../upgrade-plan.md) — Phase 1

This document defines the before and after shape of every action object produced by module `actions.js` files. It is the single source of truth for the enriched action contract. All 16 module `actions.js` files must conform to the **After** shape.

---

## Before (baseline shape)

```js
{
  type:        string,   // snake_case action identifier, e.g. 'fix_title_tag'
  title:       string,   // human-readable action title
  description: string,   // what the user must do
  severity:    string,   // 'high' | 'medium' | 'low'
  priority:    string,   // 'critical' | 'high' | 'medium' | 'low'
  category:    string,   // action grouping label
  evidence:    object,   // supporting data (freeform, per-module)
}
```

## After (enriched shape — Phase 1 target)

```js
{
  // ── Existing fields (all preserved, no renames) ──────────────────────────
  type:        string,
  title:       string,
  description: string,
  severity:    string,
  priority:    string,
  category:    string,
  evidence:    object,

  // ── New fields added by enrichAction() ──────────────────────────────────
  currentValue:   string | null,          // current measurable state, plain English
  targetValue:    string | null,          // target measurable state, plain English
  effortLabel:    string,                 // human-readable effort, e.g. '15 min'
  effortMinutes:  number | null,          // numeric effort for sorting (null = varies)
  typicalImpact:  string,                 // plain-English impact, e.g. '+5–20% CTR'
  impactRange:    [number, number] | null, // numeric range for sorting, e.g. [5, 20]
  impactUnit:     string | null,          // unit label, e.g. 'CTR %' | 'positions'
}
```

---

## Field rules

### `currentValue`

- Always a plain-English string or `null` if genuinely unavailable
- Must describe the specific measured value, not a vague state
- Format: `"<metric>: <value>"` or just `"<value>"` when the metric is obvious from context

**Good:** `"Title: 23 chars"` · `"Coverage: 42%"` · `"LCP: 3.2s"` · `"0 internal links"`
**Bad:** `"title is short"` · `"needs improvement"` · `undefined`

### `targetValue`

- Must be a specific, achievable target — not a general directive
- Derives from the same metric as `currentValue`

**Good:** `"50–60 chars"` · `"80%+ coverage"` · `"LCP < 2.5s"` · `"3+ internal links"`
**Bad:** `"improve title"` · `"add more content"` · `undefined`

### `effortLabel` and `effortMinutes`

- Set by `getEffort(action.type)` from `actionMetrics.js` — do not hardcode
- `effortMinutes: null` only when effort genuinely varies beyond a 3× range

### `typicalImpact`, `impactRange`, `impactUnit`

- Set by `getImpact(action.type)` from `actionMetrics.js` — do not hardcode
- `impactRange: null` for qualitative impacts (e.g. trust signals)
- `impactUnit: null` when `impactRange` is null

---

## How `currentValue` and `targetValue` are populated

`enrichAction()` in `actionMetrics.js` attaches effort and impact from lookup tables. It does **not** set `currentValue` or `targetValue` — these must be set by the module's `actions.js` before calling `enrichAction()`.

Pattern in each module's `actions.js`:

```js
const { enrichAction } = require('../../core/actionMetrics');

// Build action with raw values from analysis payload
const action = {
  type:         'fix_title_tag',
  title:        'Optimise page title length',
  description:  'Your title is too short — expand it to 50–60 characters.',
  severity:     'high',
  priority:     'high',
  category:     'on-page',
  evidence:     { currentLength: titleLength, page: pageUrl },
  currentValue: `Title: ${titleLength} chars`,
  targetValue:  '50–60 chars',
};

// enrichAction attaches effortLabel, effortMinutes, typicalImpact, impactRange, impactUnit
return enrichAction(action);
```

---

## Null handling

- Never omit `currentValue` or `targetValue` from the object — always include the key, set to `null` if unavailable
- `null` values are hidden by the frontend; empty strings are not (do not use `""` as a null substitute)
- `effortLabel` and `typicalImpact` always have a string value (fallback to `'Varies'` and `'Incremental improvement'` via `actionMetrics.js` default)

---

## Module-by-module currentValue/targetValue reference

| Module | Action type | currentValue example | targetValue example |
|---|---|---|---|
| on_page_seo_scorer | fix_title_tag | `"Title: 23 chars"` | `"50–60 chars"` |
| on_page_seo_scorer | fix_meta_description | `"Meta: 45 chars"` | `"155–160 chars"` |
| on_page_seo_scorer | add_image_alt | `"12 images missing alt text"` | `"0 missing alts"` |
| eeat_signals | add_eeat_signals | `"4 of 6 trust signals absent"` | `"All critical signals present"` |
| site_architecture | fix_orphan_pages | `"14 orphan pages"` | `"0 orphan pages"` |
| site_architecture | fix_redirect_chain | `"3 redirect chains"` | `"0 redirect chains"` |
| content_listing_insights | rewrite_content_section | `"1,240 words (competitor avg: 2,100)"` | `"2,000+ words"` |
| content_listing_insights | improve_readability | `"Flesch score: 28 (very difficult)"` | `"Flesch 60+ (standard)"` |
| topical_authority | build_topic_cluster | `"Coverage: 42% (8 of 19 topics)"` | `"80%+ coverage"` |
| topical_authority | create_pillar_page | `"0 pillar pages for 'SEO tools'"` | `"1 pillar page per core topic"` |
| optimization_layer | improve_readability | `"Flesch: 31 · avg sentence: 34 words"` | `"Flesch 60+ · avg sentence <20 words"` |
| technical_seo_audit | fix_core_web_vitals | `"LCP: 4.1s · Score: 52"` | `"LCP < 2.5s · Score 90+"` |
| technical_seo_audit | add_schema_markup | `"0 schema types detected"` | `"Minimum: Article or Product schema"` |
| backlink_intelligence | acquire_backlinks | `"DA: 28 · 142 referring domains"` | `"DA 40+ · 300+ referring domains"` |
| rank_tracking | keyword_targeting_adjustment | `"Avg position: 14.3"` | `"Top 10 for target keywords"` |
| competitor_analysis | rewrite_content_section | `"Content depth: 1,100 words (behind by 900)"` | `"Match competitor avg: 2,000 words"` |
| search_intent_classifier | realign_content_intent | `"6 keywords misaligned (30%)"` | `"0 misaligned keywords"` |
| serp_feature_analyzer | optimise_for_featured_snippet | `"0 of 4 high-value snippets owned"` | `"2+ snippet features captured"` |
| analytics_integration | improve_internal_linking | `"Bounce rate: 78% (benchmark: 55%)"` | `"Bounce rate < 60%"` |
| unified_workflow_layer | (inherits from source) | inherited from source module action | inherited from source module action |
