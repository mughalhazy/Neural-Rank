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
| Doc normalisation | Phases 1–7 DONE · **Phase 1 re-run next** |

---

## REBUILD_PLAN — T-Tier Status

| Tier | Total | Resolved | Owner-Pending | Open |
|---|---|---|---|---|
| T1 — Foundation gaps | 18 | 18 | 0 | 0 |
| T2 — Production ops | 26 | 23 | 3 | 0 |
| T3 — Hardening | 33 | 25 | 8 | 0 |
| T4 — Doc normalisation | 8 | 7 | 0 | 1 |
| **Total** | **85** | **73** | **11** | **1** |

**T2 owner-pending:** T2-17 UptimeRobot monitor · T2-23 SERP provider config · T2-24 Renderer endpoint config

**T3 owner-pending:** T3-01 Async queue (XL) · T3-02 OpenTelemetry · T3-04 Redis rate limiter · T3-05 Response caching · T3-08 Staging env · T3-16 Load tests · T3-24 Wire 13 stub adapters (XL) · T3-26 Play Store assets

**T4 open:** T4-08 Phase 1 re-run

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
| **1 re-run — Final link check** | Zero broken links required before declaring complete | **NEXT** |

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

**Date:** 2026-05-25

- Executed Phase 7 — Naming, Folder Structure & Tree Reorganisation — T4-07 resolved — commit `1a2cd92`
  - 86 files renamed/moved via `git mv`; 7 unchanged (GitHub specials + project anchors)
  - ops/ (18 files) → docs/ops/; ops/DOC_NORMALISATION_*.md → docs/audit/; scripts/*.md → docs/audit/
  - docs/frontend/phases/ → docs/frontend/deliverables/ (10 files)
  - All backend/frontend docs renamed to kebab-case in-place
  - ADRs: 3 original ADR_001-003 renamed + BACKEND_DOMAIN_SERVICE_ROUTES → adr-004 + BACKEND_DUAL_CLASSIFIER_DECISION → adr-005
  - 4-pass bulk sed swept all SCREAMING_SNAKE cross-references across all .md files
  - DOC_CATALOGUE.md, catalogue-audit.json, README.md, CONTRIBUTING.md, SYSTEM_SNAPSHOT.md all updated
  - doc-normalisation-log.md, rebuild-plan.md, changelog.md, progress.md all updated
- T4: 7 resolved · 1 open (T4-08 Phase 1 re-run)
