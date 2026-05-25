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
| Doc count | 92 (91 .md + 1 .yaml) — DOC_CATALOGUE 92/92 purpose-audited |
| Doc normalisation | Phases 1–5 DONE · **Phase 6 next** · Phase 7 + re-run pending |

---

## REBUILD_PLAN — T-Tier Status

| Tier | Total | Resolved | Owner-Pending | Open |
|---|---|---|---|---|
| T1 — Foundation gaps | 18 | 18 | 0 | 0 |
| T2 — Production ops | 26 | 23 | 3 | 0 |
| T3 — Hardening | 33 | 25 | 8 | 0 |
| T4 — Doc normalisation | 8 | 5 | 0 | 3 |
| **Total** | **85** | **71** | **11** | **3** |

**T2 owner-pending:** T2-17 UptimeRobot monitor · T2-23 SERP provider config · T2-24 Renderer endpoint config

**T3 owner-pending:** T3-01 Async queue (XL) · T3-02 OpenTelemetry · T3-04 Redis rate limiter · T3-05 Response caching · T3-08 Staging env · T3-16 Load tests · T3-24 Wire 13 stub adapters (XL) · T3-26 Play Store assets

**T4 open:** T4-06 Phase 6 structural normalisation · T4-07 Phase 7 rename/reorg · T4-08 Phase 1 re-run

---

## Doc Normalisation — Phase Progress

| Phase | What | Status |
|---|---|---|
| 1 — Cross-reference integrity | 10 broken links fixed across 8 docs | DONE |
| 2 — Status flag audit | 3 flags changed LIVE→ARCHIVE | DONE |
| 3 — Stale content | BACKEND_CORE_UTILITIES 14→17 + 3 new sections | DONE |
| 4 — Overlap/redundancy | 2 docs archived; MASTER_BUILD_SPEC noted in catalogue | DONE |
| 5 — Completeness | FRONTEND_PHASE_INDEX filled (Phase 3B + 4B added) | DONE |
| **6 — Structural normalisation** | Add missing sections per doc type skeleton | **NEXT** |
| 7 — Naming + folder reorg | SCREAMING_SNAKE → kebab-case; freeze rename map first | PENDING |
| 1 re-run — Final link check | Zero broken links required before declaring complete | PENDING |

---

## Key Files

| File | Purpose |
|---|---|
| `SYSTEM_SNAPSHOT.md` | This file — read first every session |
| `DOC_CATALOGUE.md` | Master index — all 92 docs with status + purpose |
| `ops/REBUILD_PLAN.md` | Full T-tier gap register — source of truth for all work items |
| `ops/DOC_NORMALISATION_PLAN.md` | Phase 6/7 methodology + session resumption protocol |
| `ops/DOC_NORMALISATION_LOG.md` | Normalisation execution log — current phase evidence |
| `ops/PROGRESS.md` | Milestone history + full project state |
| `ops/CHANGELOG.md` | All notable changes |
| `scripts/catalogue-audit.json` | Catalogue audit checkpoint (92 entries, all done) |

---

## Last Session

**Date:** 2026-05-25

- Executed doc normalisation phases 1–5 in one pass (commit `3b8774d`)
- Closed 4 pre-phase-6 anchor gaps: PROGRESS.md, CHANGELOG.md, catalogue-audit.json, CATALOGUE_VERIFICATION_LOG.md (commit `3a59c7f`)
- Created SESSION_ANCHOR.md (this file)
- All anchor docs current — Phase 6 ready to commence
