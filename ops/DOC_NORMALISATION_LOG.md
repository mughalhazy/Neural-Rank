# Doc Normalisation Log — Neural Rank

**Scope:** All 90 docs in DOC_CATALOGUE (89 .md + 1 .yaml)
**Plan file:** `ops/DOC_NORMALISATION_PLAN.md`
**Started:** 2026-05-25
**Completed:** —
**Status:** PENDING — Phase 1 not yet started
**Current phase:** Phase 1 — Cross-Reference Integrity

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

**Status:** PENDING
**REBUILD_PLAN item:** T4-01
**Batch size:** 10 docs per batch

| Doc | Verdict | Notes |
|---|---|---|
| — | — | Not started |

---

## Phase 2 — Status Flag Audit

**Status:** PENDING
**REBUILD_PLAN item:** T4-02

| Doc | Current Flag | Verdict | Notes |
|---|---|---|---|
| — | — | — | Not started |

---

## Phase 3 — Stale Content Audit (LIVE docs)

**Status:** PENDING
**REBUILD_PLAN item:** T4-03
**Scope:** 42 LIVE docs only

| Doc | Verdict | Notes |
|---|---|---|
| — | — | Not started |

---

## Phase 4 — Overlap, Redundancy & Duplication

**Status:** PENDING
**REBUILD_PLAN item:** T4-04

| Cluster | Doc / Doc pair | Verdict | Notes |
|---|---|---|---|
| — | — | — | Not started |

---

## Phase 5 — Completeness & Missing Content

**Status:** PENDING
**REBUILD_PLAN item:** T4-05

| Doc | Verdict | Notes |
|---|---|---|
| — | — | Not started |

---

## Phase 6 — Structural Normalisation

**Status:** PENDING
**REBUILD_PLAN item:** T4-06

| Doc | Doc Type | Verdict | Notes |
|---|---|---|---|
| — | — | — | Not started |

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
| 1 — Cross-Reference Integrity | 90 docs | 0 | 0 | 90 |
| 2 — Status Flag Audit | 90 docs | 0 | 0 | 90 |
| 3 — Stale Content Audit | 42 LIVE docs | 0 | 0 | 42 |
| 4 — Overlap & Redundancy | 90 docs | 0 | 0 | 90 |
| 5 — Completeness | 90 docs | 0 | 0 | 90 |
| 6 — Structural Normalisation | 90 docs | 0 | 0 | 90 |
| 7 — Naming & Folder Reorg | 90 docs | 0 | 0 | 90 |
| 1 Re-run — Final Verification | 90 docs | 0 | 0 | 90 |
