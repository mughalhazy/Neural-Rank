# Doc Normalisation Plan — Neural Rank

**Scope:** All 93 docs in DOC_CATALOGUE (92 .md + 1 .yaml)
**Status:** IN PROGRESS — Phases 1–7 complete; Phase 1 re-run pending
**Started:** 2026-05-25
**Completed:** —
**Log file:** `docs/audit/doc-normalisation-log.md`
**REBUILD_PLAN items:** T4-01 through T4-08
**Total phases:** 8 (Phase 1 → Phase 7 → Phase 1 re-run)

---

## Session Resumption Protocol

At the start of ANY session working on doc normalisation:

1. Read `docs/audit/doc-normalisation-log.md` — find current phase and last completed batch
2. Read this file — review methodology for the current phase
3. Check `docs/ops/rebuild-plan.md` — confirm T4 item statuses match log
4. Pick up from the first `PENDING` batch in the current phase
5. Record every result in `docs/audit/doc-normalisation-log.md` before ending the session
6. Update the T4 item status in REBUILD_PLAN.md when a phase completes
7. Commit after every phase completes — never leave uncommitted changes across sessions
8. Never skip ahead — each phase must be complete and committed before the next begins

---

## Constraint

Non-destructive throughout. Max negative action = archive. No deletions ever.

---

## Execution Sequence

```
Phase 1 (links)
  → Phase 2 (flags)
    → Phase 3 (stale LIVE content)
      → Phase 4 (overlap/redundancy)
        → Phase 5 (completeness)
          → Phase 6 (structure)
            → Phase 7 (naming + folder reorg)
              → Phase 1 Re-run (final link verification)
```

---

## Phase 1 — Cross-Reference Integrity

**REBUILD_PLAN item:** T4-01
**Scope:** All 90 docs
**Effort:** S–M | **Risk:** Low
**Log section:** `docs/audit/doc-normalisation-log.md § Phase 1`

### Method

1. For each doc, extract all `[text](path)` patterns
2. Resolve each path relative to repo root
3. Check if the target exists on disk
4. Also scan for bare path references in prose (e.g. "`ops/FILENAME.md`" without markdown link syntax)
5. Flag deleted directories specifically: `ui/`, `docs/product/`, `docs/backend/analysis/`
6. Fix each broken reference in-place with the correct current path
7. Record result in log per doc

### Verdict types

| Verdict | Meaning |
|---|---|
| `CLEAN` | No broken links found |
| `FIXED` | Broken links found and corrected — record what changed |

### Batch strategy

10 docs per batch, grouped by folder. Commit after each batch of 10.

---

## Phase 2 — Status Flag Audit

**REBUILD_PLAN item:** T4-02
**Scope:** All 90 docs (priority: 42 LIVE)
**Effort:** M | **Risk:** Low
**Log section:** `docs/audit/doc-normalisation-log.md § Phase 2`

### Method

For each doc:
1. Read the doc in full
2. Assess: does the current LIVE / ARCHIVE / DECISION / LOG flag match reality?
3. Apply these rules per flag type:

| Flag | Rule |
|---|---|
| `LIVE` | Still the active authority? Not superseded by a newer doc? If superseded with no unique content → reclassify ARCHIVE |
| `ARCHIVE` | Truly frozen? Not still being referenced as authoritative? |
| `DECISION` | Decision reversed or superseded? Add a closure note in the doc if so — flag stays DECISION |
| `LOG` | Append-only? Last entry is not years stale without explanation? |

4. If flag is wrong: update in DOC_CATALOGUE row + update doc header if one exists
5. Record verdict in log

### Verdict types

| Verdict | Meaning |
|---|---|
| `CONFIRMED` | Flag is correct as-is |
| `UPDATED` | Flag changed — record old → new + reason |

---

## Phase 3 — Stale Content Audit (LIVE docs)

**REBUILD_PLAN item:** T4-03
**Scope:** 42 LIVE docs only
**Effort:** L | **Risk:** Medium
**Log section:** `docs/audit/doc-normalisation-log.md § Phase 3`

### Method

For each LIVE doc:
1. Read the doc in full
2. Check every factual claim against current repo state (claim types listed below)
3. For each stale claim: correct it in-place
4. Record what was changed in log

### Claim types to check

| Claim type | Cross-check source |
|---|---|
| File / folder paths referenced | Current file tree |
| Module counts, route counts, table counts, test counts | `backend/src/` code, REBUILD_PLAN |
| Status assertions ("T2 is complete", "all 18 modules are X") | `docs/ops/rebuild-plan.md` |
| Dates and version markers | `docs/ops/changelog.md`, git log |
| "See also" / "superseded by" / "read before X" pointers | DOC_CATALOGUE, file tree |
| Code snippets or API shapes | `backend/src/` code, `docs/backend/reference/OPENAPI.yaml` |
| Schema / migration references | `supabase/migrations/` |

### Verdict types

| Verdict | Meaning |
|---|---|
| `CLEAN` | No stale claims found |
| `UPDATED` | Stale claims corrected — record what changed |

---

## Phase 4 — Overlap, Redundancy & Duplication Scan

**REBUILD_PLAN item:** T4-04
**Scope:** All 90 docs, processed in topic clusters
**Effort:** L | **Risk:** Low
**Log section:** `docs/audit/doc-normalisation-log.md § Phase 4`

### Topic clusters

| Cluster | Docs |
|---|---|
| Backend specs | BACKEND_MASTER_SPEC · BACKEND_MODULE_BOUNDARIES · BACKEND_DOMAIN_BOUNDARIES · BACKEND_DOMAIN_BOUNDARY_MAP (arch) · BACKEND_DOMAIN_BOUNDARIES_IMPLEMENTATION_REPORT (arch) |
| Schema / alignment | BACKEND_SCHEMA_REPOSITORY_ALIGNMENT · BACKEND_SCHEMA_REPOSITORY_ALIGNMENT_REPORT (arch) · BACKEND_SCHEMA_REPOSITORY_ALIGNMENT_PHASE2 (arch) |
| QC / freeze | BACKEND_QC_FINAL · BACKEND_QC_REPORT · BACKEND_V1_FROZEN · BACKEND_V1_HARDENED · BACKEND_QC_PHASE2 |
| Gap registers | REBUILD_PLAN · PRODUCTION_READINESS_GAPS · GAP_REGISTER · BACKEND_GAP_ANALYSIS_2026_05_16 · SEO_OS_BACKEND_GAP_FILL_REPORT · SEO_OS_DELTA_ANALYSIS_REPORT |
| Build / planning | PRODUCT_SEO_OS_BUILD_PLAN · MASTER_BUILD_SPEC · MVP_TO_FULL_SUITE_ROLLOUT |
| Frontend content | FRONTEND_CONTENT_FULL_SYSTEM · FRONTEND_CONTENT_SYSTEM (arch) · FRONTEND_CONTENT_PATTERNS_BASE (arch) · FRONTEND_INSIGHT_STRUCTURE (arch) |
| Frontend reference | FRONTEND_DESIGN_LANGUAGE · FRONTEND_DESIGN_SYSTEM · FRONTEND_MODULE_FEATURE_MAPPING · FRONTEND_BACKEND_CONTENT_MAPPING |
| Operations | RUNBOOK · SLO · PROGRESS · CHANGELOG |
| Audit support | CATALOGUE_AUDIT_PROCESS · CATALOGUE_VERIFICATION_LOG |
| Unclustered | All remaining docs not in above clusters |

### Method

For each cluster:
1. Read all docs in the cluster
2. Map what each doc covers (one-line scope per doc)
3. Identify: exact duplication · substantial overlap · undeclared supersession · redundant coverage
4. Resolutions:
   - Overlap with both docs having unique content → add explicit scope notice to each
   - Full supersession with no unique content in the older doc → reclassify to ARCHIVE
   - Identical content blocks → consolidate into one doc, add "see X" in the other
5. Record in log per doc pair

### Verdict types

| Verdict | Meaning |
|---|---|
| `CLEAN` | No meaningful overlap found |
| `CROSS-REF ADDED` | Scope notices added to clarify what each doc covers |
| `ARCHIVED` | Redundant doc reclassified to ARCHIVE — no unique content |

---

## Phase 5 — Completeness & Missing Content

**REBUILD_PLAN item:** T4-05
**Scope:** All 90 docs
**Effort:** M | **Risk:** Low
**Log section:** `docs/audit/doc-normalisation-log.md § Phase 5`

### Method

For each doc:
1. Scan for: `TODO`, `TBD`, `placeholder`, `to be added`, `coming soon`, `[FILL]`
2. Check for: broken "see X" pointers referencing non-existent docs
3. Check for: stub docs — is the thinness intentional (phase stub = fine) or an incomplete real doc?
4. Check for doc-set gaps:
   - Do all 18 backend modules have a corresponding implementation report?
   - Are there LIVE docs referencing a companion doc that doesn't exist?
   - Are there areas of the system with no doc coverage at all?
5. For each gap:
   - If content should be written → write it
   - If genuinely out of scope → add explicit `Out of scope — see [X]` marker

### Verdict types

| Verdict | Meaning |
|---|---|
| `COMPLETE` | No missing content found |
| `FILLED` | Missing content written |
| `SCOPED-OUT` | Explicit out-of-scope marker added |

---

## Phase 6 — Structural Normalisation

**REBUILD_PLAN item:** T4-06
**Scope:** All 90 docs
**Effort:** M | **Risk:** Low
**Log section:** `docs/audit/doc-normalisation-log.md § Phase 6`

### Doc type skeletons

| Type | Required sections |
|---|---|
| Reference spec (`LIVE`) | Purpose · Scope · [Content sections] · Last Updated |
| Gap register (`LIVE`) | Purpose · Status summary · Item table (ID / description / status / resolution) · How to use |
| ADR (`DECISION`) | Context · Decision · Rationale · Alternatives considered · Consequences · Review trigger |
| Implementation report (`ARCHIVE`) | Purpose · Scope notice · Summary · File inventory · Outcome |
| QC / freeze record (`ARCHIVE`) | Scope · Criteria · Per-item results · Verdict |
| Log (`LOG`) | Header (scope / status / method / started / completed) · Entries · Summary |
| Runbook | Scope · Scenarios (each: symptom · cause · numbered steps) |
| Planning doc (`LIVE`) | Purpose · Status · [Content] · Dependencies · Next steps |
| Audit support (`ARCHIVE` / `LOG`) | Header · Method · Content · Summary |

### Method

For each doc:
1. Identify its doc type from the table above
2. Check it has all required sections for that type
3. Add any missing sections — either with real content or with `N/A — see [X]` where the content lives elsewhere
4. Do not rewrite existing content — only add missing structural sections
5. Record in log

### Verdict types

| Verdict | Meaning |
|---|---|
| `CONFORMING` | Already has all required sections |
| `NORMALISED` | Missing sections added |

---

## Phase 7 — Naming, Folder Structure & Tree Reorganisation

**REBUILD_PLAN item:** T4-07
**Scope:** All 90 docs + DOC_CATALOGUE + catalogue-audit.json + all cross-references
**Effort:** XL | **Risk:** Medium
**Log section:** `docs/audit/doc-normalisation-log.md § Phase 7`

### Naming convention

| File category | Convention | Examples |
|---|---|---|
| GitHub root specials | `SCREAMING_SNAKE_CASE.md` | README.md · CONTRIBUTING.md · SECURITY.md · CHANGELOG.md · DOC_CATALOGUE.md |
| All other docs | `kebab-case.md` | `rebuild-plan.md` · `backend-master-spec.md` |
| ADRs | `adr-NNN-title.md` | `adr-001-zero-runtime-dependencies.md` |
| Logs | `kebab-case.md` | `doc-normalisation-log.md` |

### Proposed folder tree

```
(root)
  README.md                       ← GitHub special — unchanged
  CONTRIBUTING.md                 ← GitHub special — unchanged
  SECURITY.md                     ← GitHub special — unchanged
  CHANGELOG.md                    ← GitHub special — unchanged (docs/ops/changelog.md → move to root, or keep in ops/)
  DOC_CATALOGUE.md                ← project anchor — stays at root

  docs/
    ops/                          ← moved from root ops/ (18 files, all renamed)
    backend/
      reference/                  ← renamed files only (folder unchanged)
      decisions/                  ← renamed to adr-NNN-title.md pattern
      implementation/             ← renamed files only
      archive/                    ← renamed files only
    frontend/
      reference/                  ← renamed files only
      planning/                   ← renamed files only
      deliverables/               ← renamed from phases/ (clearer, non-workflow name)
      archive/                    ← renamed files only
    audit/                        ← new folder; moved from scripts/
      catalogue-audit-process.md
      catalogue-verification-log.md
      doc-normalisation-plan.md   ← this file, moved here
      doc-normalisation-log.md    ← log file, moved here

  scripts/                        ← .md files removed; .js scripts only
```

### Execution protocol (must follow exactly)

1. **Produce the full rename map** — every old path → new path, agreed and frozen in the log before any file is touched
2. **Update DOC_CATALOGUE.md paths first** — all 90 catalogue rows updated with new paths
3. **Update catalogue-audit.json paths** — all 90 `path` fields updated
4. **Execute all renames and moves** using `git mv` (preserves git history)
5. **Sweep all docs for old path references** — update every cross-reference in one pass
6. **Commit all changes in one atomic commit** with a clear rename map in the commit message
7. **Trigger Phase 1 re-run** immediately after

### Verdict types

| Verdict | Meaning |
|---|---|
| `RENAMED` | File renamed (same folder) |
| `MOVED` | File moved to new folder (same name) |
| `RENAMED+MOVED` | Both name and folder changed |
| `UNCHANGED` | GitHub special or already compliant |

---

## Phase 1 Re-run — Final Cross-Reference Verification

**REBUILD_PLAN item:** T4-08
**Scope:** All docs (post Phase 7 renames and moves)
**Effort:** S | **Risk:** Low
**Log section:** `docs/audit/doc-normalisation-log.md § Phase 1 Re-run`

### Method

Identical to Phase 1. Run after all Phase 7 changes are committed.
Expected result: zero broken links — any failure here must be fixed before normalisation is declared complete.

---

## Completion criteria

- All 8 phases complete and committed
- doc-normalisation-log.md summary table shows 0 PENDING across all phases
- `docs/ops/rebuild-plan.md` T4-01 through T4-08 all `resolved`
- Zero broken links confirmed by Phase 1 re-run
- DOC_CATALOGUE header updated to reflect any new file counts from Phase 7 moves
