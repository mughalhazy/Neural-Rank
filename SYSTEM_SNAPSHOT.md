# SYSTEM SNAPSHOT — Neural Rank

> Read this first. ~60 seconds. Everything else is detail.
> **Update `## Last Session` and commit before ending every session.**

---

## Project

| | |
|---|---|
| **Product** | Neural Rank — unified SEO + ASO platform (18 modules) |
| **Backend** | Node.js · Render free tier · Supabase (Postgres) |
| **Frontend** | Flutter (`app/`) |
| **Deploy URL** | `https://neural-rank-backend.onrender.com/v1/health` |
| **Repo** | `https://github.com/mughalhazy/Neural-Rank` · branch `main` |

---

## Repo State

| Area | Status |
|---|---|
| Backend modules | 18 total — 17 default-active · 1 opt-in (`local_seo`) |
| Backend freeze | Phase 1 (8 modules) FROZEN · Phase 2 (10 modules) DEPLOYED |
| Backend QC | Phase 1 `10/10` · Phase 2 `60/60 PASS` · tests `30/30` · coverage 85% |
| Doc count | 93 (92 .md + 1 .yaml) — DOC_CATALOGUE 93/93 purpose-audited |
| Doc normalisation | All 8 phases COMPLETE — normalisation fully done 2026-05-26 |

---

## REBUILD_PLAN — T-Tier Status

| Tier | Total | Resolved | Owner-Pending | Open |
|---|---|---|---|---|
| T1 — Foundation gaps | 18 | 18 | 0 | 0 |
| T2 — Production ops | 26 | 23 | 3 | 0 |
| T3 — Hardening | 33 | 25 | 8 | 0 |
| T4 — Doc normalisation | 8 | 8 | 0 | 0 |
| **Total** | **85** | **74** | **11** | **0** |

**T2 owner-pending:** T2-17 UptimeRobot monitor · T2-23 SERP provider config · T2-24 Renderer endpoint config

**T3 owner-pending:** T3-01 Async queue (XL) · T3-02 OpenTelemetry · T3-04 Redis rate limiter · T3-05 Response caching · T3-08 Staging env · T3-16 Load tests · T3-24 Wire 13 stub adapters (XL) · T3-26 Play Store assets

---

## Doc Normalisation — Phase Progress

| Phase | What | Status |
|---|---|---|
| 1 — Cross-reference integrity | 10 broken links fixed across 8 docs | DONE |
| 2 — Status flag audit | 3 flags changed LIVE→ARCHIVE | DONE |
| 3 — Stale content | backend-core-utilities 14→17 + 3 new sections | DONE |
| 4 — Overlap/redundancy | 2 docs archived; master-build-spec noted in catalogue | DONE |
| 5 — Completeness | frontend-phase-index filled (Phase 3B + 4B added) | DONE |
| 6 — Structural normalisation | 27 docs normalised across 5 batches (A–E) | DONE |
| 7 — Naming + folder reorg | 86 files renamed/moved via git mv · all cross-refs updated | DONE |
| **1 re-run — Final link check** | 20 docs fixed · 72 clean · 1 flagged (ui/ deleted) · zero broken doc-to-doc links | **DONE** |

---

## Key Files

| File | Purpose |
|---|---|
| `SYSTEM_SNAPSHOT.md` | This file — read first every session |
| `DOC_CATALOGUE.md` | Master index — all 93 docs (92 .md + 1 .yaml) with status + purpose |
| `docs/ops/rebuild-plan.md` | Full T-tier gap register — source of truth for all work items |
| `docs/audit/doc-normalisation-plan.md` | Phase 7/re-run methodology + session resumption protocol |
| `docs/audit/doc-normalisation-log.md` | Normalisation execution log — current phase evidence |
| `docs/ops/progress.md` | Milestone history + full project state |
| `docs/ops/changelog.md` | All notable changes |
| `scripts/catalogue-audit.json` | Catalogue audit checkpoint (92 entries, all done) |

---

## Last Session

**Date:** 2026-05-26

- Executed Phase 1 Re-run — Final Cross-Reference Verification — T4-08 resolved
  - Full link scan across all 93 docs; 21 docs had broken links; 20 fully fixed; 1 flagged (seo-os-delta, 16 ui/ links pointing to deleted directory — per Phase 1 methodology)
  - Fixed Phase 7 regressions: master-build-spec (1 link), mvp-to-full-suite-rollout (1 link), progress.md (~30 links)
  - Fixed implementation/reference docs: 9 docs with `/D:/Neural%20Rank/` absolute paths → `../../../` relative
  - Fixed archive docs: 6 docs with `</D:/Neural Rank/...>` angle-bracket absolute paths → proper relative paths
  - Fixed ops docs: seo-os-backend-gap-fill-report (~40 links), seo-os-delta-analysis-report (31 angle-bracket links)
  - **Doc normalisation COMPLETE — all 8 phases done**
- T4: 8 resolved · 0 open — Tier 4 fully closed

**Previous session (2026-05-25):**
- Phase 7 — Naming, Folder Structure & Tree Reorganisation — T4-07 resolved — commit `1a2cd92`
  - 86 files renamed/moved via `git mv`; 7 unchanged (GitHub specials + project anchors)
  - Cross-reference sweep committed — `0e5dfe9` — 16 docs updated
- T4: 7 resolved · 1 open (T4-08 Phase 1 re-run)
