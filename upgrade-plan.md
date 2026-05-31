# Neural Rank — Interpretation & Actionability Upgrade Plan

**Objective:** Raise Interpretation of Findings and Suggestions/Actionability to 10/10 across every dimension. All work is entirely within the codebase — zero external dependencies.

**Status key:** `[ ]` pending · `[x]` done · `[~]` in progress

---

## Dimension targets

| Dimension | Before | Target |
|---|---|---|
| Confidence signals | 4/10 | 10/10 |
| Analysis depth | 6/10 | 10/10 |
| Cross-module synthesis | 7/10 | 10/10 |
| Action specificity | 5/10 | 10/10 |
| Effort estimation | 4/10 | 10/10 |
| Impact quantification | 3/10 | 10/10 |

---

## Phase 1 — Action Card Enrichment
> Every action across all 16 active modules gains: `currentValue`, `targetValue`, `effortLabel`, `effortMinutes`, `typicalImpact`, `impactRange`.

### 1.1 — Core infrastructure (backend)

- [x] **1.1.1** Create `backend/src/core/actionMetrics.js`
  - Effort lookup table keyed by action type string
    - `fix_title_tag` → `{ label: '15 min', minutes: 15 }`
    - `fix_meta_description` → `{ label: '15 min', minutes: 15 }`
    - `add_h1` / `fix_h1` → `{ label: '10 min', minutes: 10 }`
    - `improve_internal_linking` → `{ label: '1–2 hrs', minutes: 90 }`
    - `fix_redirect_chain` → `{ label: '30 min', minutes: 30 }`
    - `rewrite_content_section` → `{ label: '2–4 hrs', minutes: 180 }`
    - `add_schema_markup` → `{ label: '1–2 hrs', minutes: 90 }`
    - `fix_core_web_vitals` → `{ label: '4–8 hrs', minutes: 360 }`
    - `build_topic_cluster` → `{ label: '1–2 days', minutes: 960 }`
    - `create_pillar_page` → `{ label: '1–2 days', minutes: 960 }`
    - `add_eeat_signals` → `{ label: '2–4 hrs', minutes: 180 }`
    - `fix_orphan_pages` → `{ label: '1–2 hrs', minutes: 90 }`
    - `realign_content_intent` → `{ label: '2–4 hrs', minutes: 180 }`
    - `optimise_for_featured_snippet` → `{ label: '1–2 hrs', minutes: 90 }`
    - `improve_readability` → `{ label: '1–3 hrs', minutes: 120 }`
    - `keyword_targeting_adjustment` → `{ label: '30 min', minutes: 30 }`
    - `acquire_backlinks` → `{ label: '1+ week', minutes: 2400 }`
    - `fix_site_architecture` → `{ label: '1–2 days', minutes: 960 }`
    - `update_analytics_tracking` → `{ label: '1–2 hrs', minutes: 90 }`
    - `default` → `{ label: 'Varies', minutes: null }`
  - Impact lookup table keyed by action type string
    - `fix_title_tag` → `{ label: '+5–20% CTR', range: [5, 20], unit: 'CTR %' }`
    - `fix_meta_description` → `{ label: '+3–10% CTR', range: [3, 10], unit: 'CTR %' }`
    - `fix_core_web_vitals` → `{ label: '+2–5 positions', range: [2, 5], unit: 'positions' }`
    - `optimise_for_featured_snippet` → `{ label: '+20–30% CTR', range: [20, 30], unit: 'CTR %' }`
    - `improve_internal_linking` → `{ label: '+10–15% crawl coverage', range: [10, 15], unit: 'crawl %' }`
    - `add_eeat_signals` → `{ label: 'Trust boost · indirect ranking', range: null, unit: 'trust' }`
    - `build_topic_cluster` → `{ label: '+15–40% topical traffic', range: [15, 40], unit: 'traffic %' }`
    - `rewrite_content_section` → `{ label: '+5–15% engagement', range: [5, 15], unit: 'engagement %' }`
    - `realign_content_intent` → `{ label: '+10–25% relevance score', range: [10, 25], unit: 'relevance %' }`
    - `acquire_backlinks` → `{ label: '+DA 2–5 pts per 10 links', range: [2, 5], unit: 'DA pts' }`
    - `fix_site_architecture` → `{ label: '+10–20% crawl efficiency', range: [10, 20], unit: 'crawl %' }`
    - `fix_orphan_pages` → `{ label: '+5–10% indexed pages', range: [5, 10], unit: 'index %' }`
    - `keyword_targeting_adjustment` → `{ label: '+5–15% impression share', range: [5, 15], unit: 'impressions %' }`
    - `default` → `{ label: 'Incremental improvement', range: null, unit: null }`
  - Export: `getEffort(actionType)`, `getImpact(actionType)`, `enrichAction(actionObj)`

### 1.2 — Module actions.js updates (16 files)

Each file must: (a) import `enrichAction` from `actionMetrics`, (b) ensure every action object carries `currentValue` and `targetValue` from the analysis payload, (c) call `enrichAction(action)` before returning.

- [x] **1.2.1** `backend/src/modules/on-page-seo-scorer/actions.js`
  - `currentValue`: actual title char count, meta char count, H1 text, image alt missing count
  - `targetValue`: "50–60 chars", "155–160 chars", "One descriptive H1", "0 missing alts"
  - Action types: `fix_title_tag`, `fix_meta_description`, `add_h1`, `add_image_alt`

- [x] **1.2.2** `backend/src/modules/eeat-signals/actions.js`
  - `currentValue`: list of which E-E-A-T signals are absent
  - `targetValue`: "All critical trust signals present"
  - Action types: `add_eeat_signals`, `add_author_bio`, `add_about_page`, `add_contact_page`

- [x] **1.2.3** `backend/src/modules/site-architecture/actions.js`
  - `currentValue`: orphan page count, max depth, redirect chain count, exact numbers
  - `targetValue`: "0 orphan pages", "Max depth 3", "0 redirect chains"
  - Action types: `fix_orphan_pages`, `fix_redirect_chain`, `fix_site_architecture`

- [x] **1.2.4** `backend/src/modules/content-listing-insights/actions.js`
  - `currentValue`: word count, Flesch score, keyword density %, competitor avg word count
  - `targetValue`: competitor avg word count, "Flesch 60+", target keyword density
  - Action types: `rewrite_content_section`, `improve_readability`, `keyword_targeting_adjustment`

- [x] **1.2.5** `backend/src/modules/topical-authority/actions.js`
  - `currentValue`: coverage % (e.g. "42%"), uncovered topic count, absent pillar pages
  - `targetValue`: "80%+ coverage", "0 critical gaps"
  - Action types: `build_topic_cluster`, `create_pillar_page`

- [x] **1.2.6** `backend/src/modules/optimization-layer/actions.js`
  - `currentValue`: section optimization score, readability score, keyword density, freshness label
  - `targetValue`: "Score 80+", "Flesch 60+", target density range
  - Action types: `rewrite_content_section`, `improve_readability`, `keyword_targeting_adjustment`

- [x] **1.2.7** `backend/src/modules/creative-messaging-layer/actions.js`
  - `currentValue`: message strength score, CTA count, alignment score
  - `targetValue`: "Message strength 40+/50", "At least 1 clear CTA per page"
  - Action types: `rewrite_content_section`

- [x] **1.2.8** `backend/src/modules/keyword-analysis/actions.js`
  - `currentValue`: avg position, impression count for each keyword
  - `targetValue`: position targets based on opportunity band (Quick Win → top 5, Opportunity → top 10)
  - Action types: `keyword_targeting_adjustment`, `rewrite_content_section`

- [x] **1.2.9** `backend/src/modules/competitor-analysis/actions.js`
  - `currentValue`: site's depth/score vs competitor on each gap dimension
  - `targetValue`: match or exceed competitor benchmark per dimension
  - Action types: `rewrite_content_section`, `build_topic_cluster`, `acquire_backlinks`

- [x] **1.2.10** `backend/src/modules/search-intent-classifier/actions.js`
  - `currentValue`: misaligned keyword count, misalignment %
  - `targetValue`: "0 misaligned pages"
  - Action types: `realign_content_intent`

- [x] **1.2.11** `backend/src/modules/serp-feature-analyzer/actions.js`
  - `currentValue`: features currently unowned, competitor ownership count
  - `targetValue`: target feature types to capture with CTR uplift estimate
  - Action types: `optimise_for_featured_snippet`, `add_schema_markup`

- [x] **1.2.12** `backend/src/modules/technical-seo-audit/actions.js`
  - `currentValue`: actual PageSpeed score, LCP (s), TBT (ms), CLS value
  - `targetValue`: "Score 90+", "LCP < 2.5s", "TBT < 200ms", "CLS < 0.1"
  - Action types: `fix_core_web_vitals`, `add_schema_markup`

- [x] **1.2.13** `backend/src/modules/backlink-intelligence/actions.js`
  - `currentValue`: domain authority score, total backlink count, referring domain count
  - `targetValue`: target DA bracket, referring domain benchmark
  - Action types: `acquire_backlinks`

- [x] **1.2.14** `backend/src/modules/rank-tracking/actions.js`
  - `currentValue`: current avg position per keyword, CTR
  - `targetValue`: top 3 position target, estimated CTR at target position
  - Action types: `keyword_targeting_adjustment`, `rewrite_content_section`

- [x] **1.2.15** `backend/src/modules/analytics-integration/actions.js`
  - `currentValue`: current bounce rate %, avg session duration, conversion rate %
  - `targetValue`: industry benchmark ranges or 20% improvement targets
  - Action types: `improve_internal_linking`, `rewrite_content_section`

- [x] **1.2.16** `backend/src/modules/unified-workflow-layer/actions.js`
  - Inherit `currentValue`, `targetValue`, `effortLabel`, `impactLabel` from source module actions
  - Add `convergenceCount` — how many modules flagged the same issue (higher = higher priority)
  - Re-sort actions by convergenceCount × impact score before returning

### 1.3 — Frontend: ActionCard enrichment

- [x] **1.3.1** Update `ActionCard` in `dashboard/src/components/ResultRenderer.jsx`
  - Add `currentValue → targetValue` row (only if both present)
  - Add effort chip: `⏱ 15 min` styled with amber background
  - Add impact chip: `📈 +5–20% CTR` styled with green background
  - Keep existing severity/priority chips — add new chips on same row

---

## Phase 2 — Confidence Scoring
> Every analysis section displays a confidence level based on data completeness, sample size, and signal agreement.

### 2.1 — Core infrastructure (backend)

- [x] **2.1.1** Create `backend/src/core/confidenceScore.js`
  - `calculateConfidence({ fields, required, sampleSize, sampleTarget, signalAgreement })` → `{ score: 0–100, label: 'High'|'Medium'|'Low', detail: string }`
  - `score` formula: `(fieldCompleteness * 0.4) + (sampleAdequacy * 0.35) + (signalAgreement * 0.25)`
  - `fieldCompleteness`: `filledFields / requiredFields * 100`
  - `sampleAdequacy`: `min(sampleSize / sampleTarget, 1) * 100`
  - `signalAgreement`: % of signals pointing same direction (0–100, default 75 if not computable)
  - `label`: `score >= 75` → "High", `score >= 50` → "Medium", else "Low"
  - Export: `calculateConfidence(opts)`, `quickConfidence(filledCount, totalCount)`

### 2.2 — Module analysis.js updates (16 files)

Each file must: attach `confidence: calculateConfidence({...})` to the returned `analysisPayload`.

- [x] **2.2.1** `backend/src/modules/on-page-seo-scorer/analysis.js`
  - fields: title present, meta present, H1 present, alts checked
  - sampleSize: page count analysed, sampleTarget: 10

- [x] **2.2.2** `backend/src/modules/eeat-signals/analysis.js`
  - fields: about page, contact page, SSL, privacy policy, author bio, schema
  - sampleSize: signals found, sampleTarget: 6

- [x] **2.2.3** `backend/src/modules/site-architecture/analysis.js`
  - fields: depth map, internal links, orphan list, redirect chains
  - sampleSize: page count crawled, sampleTarget: 20

- [x] **2.2.4** `backend/src/modules/content-listing-insights/analysis.js`
  - fields: word count, readability, keyword density, competitor data
  - sampleSize: pages analysed, sampleTarget: 5

- [x] **2.2.5** `backend/src/modules/topical-authority/analysis.js`
  - fields: coverage %, topic list, pillar pages, competitor gaps
  - sampleSize: topics evaluated, sampleTarget: 10

- [x] **2.2.6** `backend/src/modules/optimization-layer/analysis.js`
  - fields: sections analysed, readability, keyword density, freshness
  - sampleSize: section count, sampleTarget: 5

- [x] **2.2.7** `backend/src/modules/creative-messaging-layer/analysis.js`
  - fields: message strength, CTA presence, theme alignment
  - sampleSize: assets analysed, sampleTarget: 3

- [x] **2.2.8** `backend/src/modules/keyword-analysis/analysis.js`
  - fields: keywords returned, impression data, position data
  - sampleSize: keyword count, sampleTarget: 20

- [x] **2.2.9** `backend/src/modules/competitor-analysis/analysis.js`
  - fields: competitor count, gap dimensions, SERP positions
  - sampleSize: competitors analysed, sampleTarget: 5

- [x] **2.2.10** `backend/src/modules/search-intent-classifier/analysis.js`
  - fields: keywords classified, intent distribution, misalignment count
  - sampleSize: keyword count classified, sampleTarget: 20

- [x] **2.2.11** `backend/src/modules/serp-feature-analyzer/analysis.js`
  - fields: features detected, ownership data, gap list
  - sampleSize: keywords checked, sampleTarget: 10

- [x] **2.2.12** `backend/src/modules/technical-seo-audit/analysis.js`
  - fields: performance score, LCP, TBT, CLS, FCP
  - sampleSize: URLs tested, sampleTarget: 1 (single URL tool)

- [x] **2.2.13** `backend/src/modules/backlink-intelligence/analysis.js`
  - fields: DA score, backlink count, referring domains, anchor distribution
  - sampleSize: backlinks analysed, sampleTarget: 50

- [x] **2.2.14** `backend/src/modules/rank-tracking/analysis.js`
  - fields: keywords tracked, position data, click data, impression data
  - sampleSize: keyword count, sampleTarget: 20

- [x] **2.2.15** `backend/src/modules/analytics-integration/analysis.js`
  - fields: sessions, bounce rate, conversion rate, traffic sources
  - sampleSize: days of data, sampleTarget: 30

- [x] **2.2.16** `backend/src/modules/unified-workflow-layer/analysis.js`
  - fields: source module count, synthesis completeness, action count
  - sampleSize: modules contributing data, sampleTarget: 8

### 2.3 — Frontend: Confidence chip

- [x] **2.3.1** Update `Section` or analysis section header in `ResultRenderer.jsx`
  - Read `analysisPayload.confidence` and render chip inside the Analysis section title bar
  - `High` → green chip `● High confidence`
  - `Medium` → amber chip `● Medium confidence`
  - `Low` → red chip `● Low confidence · limited data`
  - Include the `detail` string as a tooltip (title attribute)

---

## Phase 3 — Analysis Depth: Severity Gradients, Conflicts & Anomalies
> Move from binary pass/fail detection to quantified gaps, cross-signal conflicts, and anomaly flags.

### 3.1 — Severity gradients (16 analysis.js files)

Replace binary flags with quantified gap values in each module's analysis output.

- [x] **3.1.1** `on-page-seo-scorer/analysis.js`
  - Title: output `{ current: 23, target: 55, gap: 32, severity: 'high' }` not just `'too_short'`
  - Meta: same pattern
  - H1: output exact H1 text found (or null), not just boolean
  - Keyword density: `{ current: 0.3, target: 1.5, gap: 1.2 }`

- [x] **3.1.2** `eeat-signals/analysis.js`
  - Output `presentCount`, `absentCount`, `criticalAbsent: [...]` list
  - Severity: critical if about/contact/SSL missing; medium if author/schema missing

- [x] **3.1.3** `site-architecture/analysis.js`
  - Output `orphanCount`, `maxDepth`, `avgDepth`, `redirectChainCount`, `mostLinkedPages: [...]`
  - Anomaly: flag any page with internal links > 3× site average

- [x] **3.1.4** `content-listing-insights/analysis.js`
  - Output `wordCountGap: siteWords - competitorAvgWords` (negative = behind)
  - Output `readabilityGrade` as plain English ("University level" / "High school" / etc.)
  - Output `keywordDensityGap: target - current`

- [x] **3.1.5** `topical-authority/analysis.js`
  - Output `coveragePct`, `gapCount`, `pillarsMissing: [...]`, `competitorCoveragePct`
  - Severity: `coveragePct < 40` → critical, `< 70` → medium, `>= 70` → healthy

- [x] **3.1.6** `optimization-layer/analysis.js`
  - Output per-section: `optimizationScore`, `readabilityScore`, `keywordDensityPct`, `ageMonths`
  - Flag `staleness: true` if `ageMonths > 12`

- [x] **3.1.7** `creative-messaging-layer/analysis.js`
  - Output `messageStrength: { score, max: 50 }`, `ctaCount`, `alignmentScore`
  - Severity: `score < 20` → poor, `< 35` → developing, `>= 35` → strong

- [x] **3.1.8** `keyword-analysis/analysis.js`
  - Output per keyword: `{ keyword, position, impressions, clicks, ctr, trend, opportunityBand }`
  - `opportunityBand`: Quick Win (pos 4–10, high volume), Opportunity (11–20), Monitor (21+)

- [x] **3.1.9** `competitor-analysis/analysis.js`
  - Output per competitor: `gapDimensions: [{ dimension, yourScore, theirScore, gap, direction: 'ahead'|'behind' }]`
  - Overall `competitivePosition: 'leading'|'parity'|'trailing'`

- [x] **3.1.10** `search-intent-classifier/analysis.js`
  - Output `intentDistribution: { informational: %, transactional: %, commercial: %, navigational: % }`
  - Output `misalignedKeywords: [...]` with current content type vs expected intent
  - Output `misalignmentPct`

- [x] **3.1.11** `serp-feature-analyzer/analysis.js`
  - Output `featuresOwned: [...]`, `featuresGap: [...]`, `highValueGaps: [...]` (gap features with CTR uplift)
  - Per-feature: `{ feature, ctrBoost, requirement, owned: bool }`

- [x] **3.1.12** `technical-seo-audit/analysis.js`
  - Output exact values: `{ lcp: 3.2, lcpTarget: 2.5, lcpGap: 0.7, lcpSeverity: 'medium' }`
  - Same pattern for TBT, CLS, FCP, overall score

- [x] **3.1.13** `backlink-intelligence/analysis.js`
  - Output `da`, `daGap: targetDA - currentDA`, `linkVelocity: 'growing'|'stable'|'declining'`
  - Output `toxicLinkCount`, `anchorDiversityPct`

- [x] **3.1.14** `rank-tracking/analysis.js`
  - Output per keyword: `{ keyword, position, positionTarget: 3, positionGap, ctr, impressions, clicks }`
  - Flag keywords where `positionGap <= 3` as Quick Win

- [x] **3.1.15** `analytics-integration/analysis.js`
  - Output `bounceRateGap: current - industryBenchmark`, `conversionGap: benchmark - current`
  - Industry benchmarks hardcoded by vertical (default: bounce 55%, conversion 2.5%)

- [x] **3.1.16** `unified-workflow-layer/analysis.js`
  - Aggregate severity counts across all source modules: `{ critical: N, medium: N, low: N }`
  - Output `topIssues: [...]` — top 5 highest-severity cross-module findings

### 3.2 — Cross-signal conflict detection

- [x] **3.2.1** `unified-workflow-layer/analysis.js` — conflict detection
  - Detect: optimization_layer says "add more content" + site_architecture says "too many thin pages" → conflict
  - Detect: keyword_analysis says keyword X is opportunity + competitor_analysis says keyword X is oversaturated → conflict
  - Detect: topical_authority says coverage is thin + content_listing_insights says word counts are high → conflict
  - Output `conflicts: [{ modules: [], description: string, recommendation: string }]`

- [x] **3.2.2** `unified-workflow-layer/analysis.js` — convergence detection
  - Detect when 2+ modules flag the same root issue (e.g. "thin content" flagged by content_listing + topical_authority + optimization)
  - Output `convergentSignals: [{ issue: string, flaggedBy: [...moduleKeys], combinedSeverity: 'critical'|'high'|'medium' }]`

### 3.3 — Anomaly detection utility

- [x] **3.3.1** Create `backend/src/core/anomalyDetector.js`
  - `detectOutlier(values: number[], threshold = 2.5)` → indices that are > threshold standard deviations from mean
  - `flagPageAnomaly(pages, metric)` → returns pages where metric is anomalous
  - Used by: `site-architecture`, `topical-authority`, `content-listing-insights`

- [x] **3.3.2** Apply anomaly detection in `site-architecture/analysis.js`
  - Flag pages with internal link count > 2.5σ above mean
  - Flag pages at depth > expected

- [x] **3.3.3** Apply anomaly detection in `topical-authority/analysis.js`
  - Flag topic clusters where coverage drops sharply vs adjacent clusters

### 3.4 — Frontend: conflict and convergence rendering

- [x] **3.4.1** Update `ResultRenderer.jsx` — add `UnifiedWorkflowAnalysis` renderer
  - Conflicts callout box: amber background, lists each conflict with modules and recommendation
  - Convergent signals callout box: red border, "3 modules agree: thin content is your top priority"
  - Top issues summary: ranked list with severity badges

---

## Phase 4 — AI Layer (future, post-integration)
> Claude API sits on top of structured pipeline output to generate specific rewrites, not just identify issues.

- [ ] **4.1** Define AI context contract — structured prompt schema from `analysisResult` + `insightResult` + `actionResult`
- [ ] **4.2** Action card "Generate Fix" button — sends current/target values + page context to Claude, returns exact copy
- [ ] **4.3** Unified Workflow "Executive Brief" — Claude generates a plain-English brief from cross-module synthesis
- [ ] **4.4** Per-module "Explain This" — Claude explains a finding in plain English tailored to the site
- [ ] **4.5** Rate limiting and cost controls on AI endpoints

---

## File change summary

| File | Phase | Change type |
|---|---|---|
| `backend/src/core/actionMetrics.js` | 1.1 | New file |
| `backend/src/core/confidenceScore.js` | 2.1 | New file |
| `backend/src/core/anomalyDetector.js` | 3.3 | New file |
| `backend/src/modules/*/actions.js` × 16 | 1.2 | Update |
| `backend/src/modules/*/analysis.js` × 16 | 2.2 + 3.1 | Update |
| `backend/src/modules/unified-workflow-layer/analysis.js` | 3.2 | Update |
| `dashboard/src/components/ResultRenderer.jsx` | 1.3 + 2.3 + 3.4 | Update |

**Total tasks:** 62 checkboxes
**External dependencies added:** 0

---

## Execution order

1. Phase 1.1 → create `actionMetrics.js` (unblocks all 1.2 work)
2. Phase 2.1 → create `confidenceScore.js` (unblocks all 2.2 work)
3. Phase 3.3.1 → create `anomalyDetector.js` (unblocks 3.3.2, 3.3.3)
4. Phase 1.2 all 16 modules (parallel — files are independent)
5. Phase 2.2 all 16 modules (parallel — files are independent)
6. Phase 3.1 all 16 modules (parallel — files are independent)
7. Phase 3.2 unified-workflow-layer conflicts + convergence
8. Phase 1.3 + 2.3 + 3.4 → ResultRenderer.jsx updates (single file, sequential)
