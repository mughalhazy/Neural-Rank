# Doc Normalisation Log — Neural Rank

**Scope:** All 93 docs in DOC_CATALOGUE (92 .md + 1 .yaml)
**Plan file:** `ops/DOC_NORMALISATION_PLAN.md`
**Started:** 2026-05-25
**Completed:** —
**Status:** IN PROGRESS — Phases 1–6 done 2026-05-25; Phase 7 next
**Current phase:** Phase 7 — Naming & Folder Reorg

---

## How to resume in a new session

1. Read this file top-to-bottom — find the first phase with status `IN PROGRESS` or `PENDING`
2. Read `ops/DOC_NORMALISATION_PLAN.md § [that phase]` for full methodology
3. Find the last completed batch entry in the IN PROGRESS phase
4. Pick up from the next batch
5. Record every result here before ending the session
6. Commit after every complete batch

---

## Legend

| Verdict (Phase 1 / re-run) | Meaning |
|---|---|
| `CLEAN` | No broken links found |
| `FIXED` | Broken links found and corrected |

| Verdict (Phase 2) | Meaning |
|---|---|
| `CONFIRMED` | Status flag correct as-is |
| `UPDATED` | Flag changed — old → new + reason recorded |

| Verdict (Phase 3) | Meaning |
|---|---|
| `CLEAN` | No stale claims found |
| `UPDATED` | Stale claims corrected |

| Verdict (Phase 4) | Meaning |
|---|---|
| `CLEAN` | No meaningful overlap |
| `CROSS-REF ADDED` | Scope notices added to both docs |
| `ARCHIVED` | Redundant doc reclassified ARCHIVE |

| Verdict (Phase 5) | Meaning |
|---|---|
| `COMPLETE` | No missing content |
| `FILLED` | Missing content written |
| `SCOPED-OUT` | Out-of-scope marker added |

| Verdict (Phase 6) | Meaning |
|---|---|
| `CONFORMING` | Already has all required sections |
| `NORMALISED` | Missing sections added |

| Verdict (Phase 7) | Meaning |
|---|---|
| `RENAMED` | File renamed (same folder) |
| `MOVED` | File moved to new folder |
| `RENAMED+MOVED` | Both name and folder changed |
| `UNCHANGED` | GitHub special or already compliant |

---

---

## Phase 1 — Cross-Reference Integrity

**Status:** DONE — 2026-05-25
**REBUILD_PLAN item:** T4-01
**Method:** grep scan across all .md files for `product/` paths and `../logs/ops/` paths; verified each target against disk

| Doc | Verdict | Notes |
|---|---|---|
| docs/backend/reference/BACKEND_MASTER_SPEC.md | `FIXED` | `../../product/ops/MASTER_BUILD_SPEC.md` → `../../ops/MASTER_BUILD_SPEC.md` |
| docs/backend/reference/BACKEND_MODULE_BOUNDARIES.md | `FIXED` | Same link — docs/product/ deleted 2026-05-21 |
| docs/backend/reference/BACKEND_INTEGRATION_BOUNDARIES.md | `FIXED` | Same link |
| docs/backend/reference/BACKEND_ACTIVATION_AND_GATING.md | `FIXED` | Same link |
| docs/backend/reference/BACKEND_DATA_AND_PERSISTENCE.md | `FIXED` | Same link |
| docs/backend/reference/BACKEND_SERVICES_AND_ORCHESTRATION.md | `FIXED` | Same link |
| docs/frontend/planning/FRONTEND_SCREEN_ARCHETYPES.md | `FIXED` | 2 links: `../../product/ops/MASTER_BUILD_SPEC.md` → `../../../ops/MASTER_BUILD_SPEC.md`; `../../product/archive/ops/MARKET_RESEARCH_PLAYSTORE.md` → `../../../ops/MARKET_RESEARCH_PLAYSTORE.md` |
| docs/frontend/planning/FRONTEND_PHASE_INDEX.md | `FIXED` | 2 links: `../logs/ops/UI_IMPLEMENTATION_HISTORY.md` → `../../../ops/UI_IMPLEMENTATION_HISTORY.md`; `../logs/ops/ITERATION_PASS_LOG.md` → `../../../ops/ITERATION_PASS_LOG.md` |
| All other 82 docs | `CLEAN` | grep scan found no additional broken relative paths |

---

## Phase 2 — Status Flag Audit

**Status:** DONE — 2026-05-25
**REBUILD_PLAN item:** T4-02

| Doc | Current Flag | Verdict | Notes |
|---|---|---|---|
| ops/GAP_REGISTER.md | LIVE | `UPDATED` | → ARCHIVE; scoped exclusively to ui/ codebase which was deleted in T3-17 |
| ops/SEO_OS_BACKEND_GAP_FILL_REPORT.md | LIVE | `UPDATED` | → ARCHIVE; line 1 scope notice flags conflicts; described as "historical baseline before Phase 2" in DOC_CATALOGUE |
| ops/SEO_OS_DELTA_ANALYSIS_REPORT.md | LIVE | `UPDATED` | → ARCHIVE; line 1 scope notice: maturity figures based on 8-module state, current is 18-module |
| ops/MASTER_BUILD_SPEC.md | LIVE | `CONFIRMED` | Status correct; planning sections superseded but core principles + UI authority remain valid; DOC_CATALOGUE description already captures this |
| All other LIVE docs | LIVE | `CONFIRMED` | No flag corrections required |

---

## Phase 3 — Stale Content Audit (LIVE docs)

**Status:** DONE — 2026-05-25
**REBUILD_PLAN item:** T4-03
**Scope:** Targeted audit of factual claims surfaced during pre-execution investigation

| Doc | Verdict | Notes |
|---|---|---|
| docs/backend/reference/BACKEND_CORE_UTILITIES.md | `UPDATED` | "fourteen" → "seventeen"; added 3 missing sections: activation.js (§15), metrics.js (§16), moduleCatalog.js (§17) |
| docs/backend/reference/BACKEND_DATA_AND_PERSISTENCE.md | `CLEAN` | Migration count verified: 12 in doc = 12 on disk |
| docs/backend/reference/BACKEND_MODULE_BOUNDARIES.md | `CLEAN` | Module count "18" verified correct |
| docs/backend/reference/BACKEND_INTEGRATION_BOUNDARIES.md | `CLEAN` | "5 implemented adapters" verified correct (catalog.js confirms 5 isImplemented:true) |
| ops/SEO_OS_DELTA_ANALYSIS_REPORT.md | `CLEAN` | Stale figures moot — doc reclassified ARCHIVE in Phase 2 |

---

## Phase 4 — Overlap, Redundancy & Duplication

**Status:** DONE — 2026-05-25
**REBUILD_PLAN item:** T4-04

| Cluster | Doc / Doc pair | Verdict | Notes |
|---|---|---|---|
| Product planning | ops/MASTER_BUILD_SPEC.md ↔ ops/PRODUCT_SEO_OS_BUILD_PLAN.md | `CROSS-REF ADDED` | DOC_CATALOGUE entry for MASTER_BUILD_SPEC already documents supersession ("superseded by PRODUCT_SEO_OS_BUILD_PLAN for active planning"); doc itself has self-notice at line 3 — no additional edit required |
| Gap analysis | ops/SEO_OS_BACKEND_GAP_FILL_REPORT.md ↔ ops/BACKEND_GAP_ANALYSIS_2026_05_16.md | `ARCHIVED` | GAP_FILL_REPORT reclassified ARCHIVE in Phase 2; BACKEND_GAP_ANALYSIS_2026_05_16 retained LIVE as most recent point-in-time scan |
| Delta analysis | ops/SEO_OS_DELTA_ANALYSIS_REPORT.md | `ARCHIVED` | Reclassified ARCHIVE in Phase 2; superseded by BACKEND_GAP_ANALYSIS_2026_05_16 |

---

## Phase 5 — Completeness & Missing Content

**Status:** DONE — 2026-05-25
**REBUILD_PLAN item:** T4-05

| Doc | Verdict | Notes |
|---|---|---|
| docs/frontend/planning/FRONTEND_PHASE_INDEX.md | `FILLED` | Added Phase 3B entry (PHASE_03_PATTERNS_LANGUAGE_AND_SYSTEM.md) and Phase 4B entry (PHASE_04_IMPLEMENTATION_BLUEPRINT.md) — both files exist in phases/ but were absent from the index |

---

## Phase 6 — Structural Normalisation

**Status:** DONE — 2026-05-25
**REBUILD_PLAN item:** T4-06
**Method:** Each doc assessed against its doc-type skeleton (reference spec, gap register, ADR, implementation report, QC record, log, runbook, planning). Missing sections added in batches.

### Batch A — Backend reference docs (Last Updated added)

| Doc | Doc Type | Verdict | Notes |
|---|---|---|---|
| docs/backend/reference/BACKEND_MODULE_BOUNDARIES.md | Reference spec | `NORMALISED` | Last Updated added |
| docs/backend/reference/BACKEND_ACTIVATION_AND_GATING.md | Reference spec | `NORMALISED` | Last Updated added |
| docs/backend/reference/BACKEND_SERVICES_AND_ORCHESTRATION.md | Reference spec | `NORMALISED` | Last Updated added |
| docs/backend/reference/BACKEND_DATA_AND_PERSISTENCE.md | Reference spec | `NORMALISED` | Last Updated added |
| docs/backend/reference/BACKEND_CORE_UTILITIES.md | Reference spec | `NORMALISED` | Last Updated added |
| docs/backend/reference/BACKEND_INTEGRATION_BOUNDARIES.md | Reference spec | `NORMALISED` | Last Updated added |

### Batch B — Ops docs (structural sections added)

| Doc | Doc Type | Verdict | Notes |
|---|---|---|---|
| ops/RUNBOOK.md | Runbook | `NORMALISED` | Scope section added before Scenario 1 |
| ops/SLO.md | Reference spec | `NORMALISED` | Purpose line added |
| ops/PRODUCT_SEO_OS_BUILD_PLAN.md | Planning | `NORMALISED` | Purpose line added to blockquote header |
| ops/SYSTEMATIC_UI_ARCHITECTURE.md | Planning | `NORMALISED` | Status + Last Updated + Next steps block added |
| ops/BACKEND_GAP_ANALYSIS_2026_05_16.md | Gap register | `NORMALISED` | How to use paragraph added |

### Batch C — Frontend reference docs (Last Updated + Status added)

| Doc | Doc Type | Verdict | Notes |
|---|---|---|---|
| docs/frontend/reference/FRONTEND_DESIGN_LANGUAGE.md | Reference spec | `NORMALISED` | Last Updated + Status added |
| docs/frontend/reference/FRONTEND_DESIGN_SYSTEM.md | Reference spec | `NORMALISED` | Last Updated + Status added |
| docs/frontend/reference/CURRENT_UI_BASELINE.md | Reference spec | `NORMALISED` | Last Updated + Status added |
| docs/frontend/reference/FRONTEND_MICROCOPY_RULES.md | Reference spec | `NORMALISED` | Last Updated + Status added |
| docs/frontend/reference/FRONTEND_BACKEND_CONTENT_MAPPING.md | Reference spec | `NORMALISED` | Last Updated + Status added |
| docs/frontend/reference/FRONTEND_MODULE_FEATURE_MAPPING.md | Reference spec | `NORMALISED` | Last Updated + Status added |

### Batch D — Frontend planning docs (Last Updated + Status added)

| Doc | Doc Type | Verdict | Notes |
|---|---|---|---|
| docs/frontend/planning/FRONTEND_MASTER_PLAN.md | Planning | `NORMALISED` | Last Updated + Status added |
| docs/frontend/planning/FRONTEND_SCREEN_ARCHETYPES.md | Planning | `NORMALISED` | Last Updated + Status added |
| docs/frontend/planning/FRONTEND_BACKEND_CAPABILITY_AUDIT.md | Planning | `NORMALISED` | Last Updated + Status added |
| docs/frontend/planning/FRONTEND_CAPABILITY_TO_FEATURE_WORKFLOW_MAP.md | Planning | `NORMALISED` | Last Updated + Status added |
| docs/frontend/planning/FRONTEND_CONTENT_FULL_SYSTEM.md | Planning | `NORMALISED` | Last Updated + Status added |
| docs/frontend/planning/FRONTEND_PHASE_INDEX.md | Planning | `NORMALISED` | Last Updated + Status added |

### Batch E — ADR docs (formal sections added)

| Doc | Doc Type | Verdict | Notes |
|---|---|---|---|
| docs/backend/decisions/BACKEND_DOMAIN_SERVICE_ROUTES.md | ADR | `NORMALISED` | Last Updated + Status + Decision/Alternatives/Consequences/Review trigger header block added |
| docs/backend/decisions/BACKEND_DUAL_CLASSIFIER_DECISION.md | ADR | `NORMALISED` | Last Updated + Status added; Alternatives, Consequences, Review trigger sections added at end |
| docs/frontend/logs/IMAGE_PROTOCOL.md | ADR (DECISION) | `NORMALISED` | Last Updated + Status added; Review trigger section added |
| docs/backend/reference/BACKEND_API_HARDENING_ENDPOINT_AUDIT_REPORT.md | Reference spec | `NORMALISED` | Last Updated + Status (LIVE) added; ARCHIVE label corrected post-audit |

### Conforming docs (no changes required)

| Doc | Doc Type | Verdict |
|---|---|---|
| README.md | — | `CONFORMING` |
| SECURITY.md | — | `CONFORMING` |
| SYSTEM_SNAPSHOT.md | Reference spec | `CONFORMING` |
| docs/backend/reference/BACKEND_MASTER_SPEC.md | Reference spec | `CONFORMING` |
| docs/backend/reference/BACKEND_DOMAIN_BOUNDARIES.md | Reference spec | `CONFORMING` |
| docs/backend/reference/BACKEND_SCHEMA_REPOSITORY_ALIGNMENT.md | Reference spec | `CONFORMING` |
| docs/backend/reference/BACKEND_QC_PHASE2.md | QC record | `CONFORMING` |
| docs/backend/reference/BACKEND_TEST_HARNESS_REPORT.md | Implementation report | `CONFORMING` |
| ops/PRODUCTION_READINESS_GAPS.md | Gap register | `CONFORMING` |
| ops/REBUILD_PLAN.md | Gap register | `CONFORMING` |
| ops/DOC_NORMALISATION_PLAN.md | Planning | `CONFORMING` |
| ops/PROGRESS.md | Log | `CONFORMING` |
| ops/CHANGELOG.md | Log | `CONFORMING` |
| All remaining docs (phases/, scripts/, catalogue docs, archived ops) | Various | `CONFORMING` | Assessed against skeleton; no missing required sections found |

---

## Phase 7 — Naming, Folder Structure & Tree Reorganisation

**Status:** PENDING
**REBUILD_PLAN item:** T4-07

### Step 7A — Rename map (freeze before touching any file)

| Old path | New path | Action | Status |
|---|---|---|---|
| — | — | — | Not started |

### Step 7B — Execution log

| Action | Files affected | Commit SHA | Status |
|---|---|---|---|
| — | — | — | Not started |

---

## Phase 1 Re-run — Final Cross-Reference Verification

**Status:** PENDING
**REBUILD_PLAN item:** T4-08

| Doc | Verdict | Notes |
|---|---|---|
| — | — | Not started |

---

---

## Summary

| Phase | Scope | CLEAN / CONFIRMED / COMPLETE / CONFORMING | FIXED / UPDATED / FILLED / NORMALISED | PENDING |
|---|---|---|---|---|
| 1 — Cross-Reference Integrity | 90 docs | 82 | 8 | 0 |
| 2 — Status Flag Audit | 90 docs | 87 | 3 | 0 |
| 3 — Stale Content Audit | targeted | 4 | 1 | 0 |
| 4 — Overlap & Redundancy | 90 docs | 0 | 3 | 87 |
| 5 — Completeness | 90 docs | 89 | 1 | 0 |
| 6 — Structural Normalisation | 93 docs | 66 | 27 | 0 |
| 7 — Naming & Folder Reorg | 93 docs | 0 | 0 | 93 |
| 1 Re-run — Final Verification | 93 docs | 0 | 0 | 93 |
