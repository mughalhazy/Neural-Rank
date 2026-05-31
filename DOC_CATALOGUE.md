# DOC_CATALOGUE — Neural Rank

**Single source of truth for all documentation.**
**Last updated:** 2026-05-31 | **Total documents:** 112

This file lists every `.md` document in the repository with its name, status, purpose, and description. Before creating a new doc, check here first. Before searching the repo for context, check here first.

---

## Status Legend

| Status | Meaning |
|---|---|
| `LIVE` | Actively consulted — authoritative for ongoing development |
| `ARCHIVE` | Historical record — kept for traceability, not updated |
| `DECISION` | One-time architectural decision — do not update; add a new ADR if the decision changes |
| `LOG` | Append-only event record |

---

---

# SECTION 1 — CODE DOCS

The ground-truth reference for how the system is built and how it works. **Read these first** when starting any implementation work.

---

## docs/code/ — System Reference (NEW)

| File | Status | Purpose | Description |
|---|---|---|---|
| [docs/code/architecture.md](docs/code/architecture.md) | `LIVE` | Top-level system map — how backend, dashboard, and adapters fit together; read before any cross-layer work | Backend stack (Node.js, zero deps, pure http), dashboard stack (React 18 + Vite 4), proxy config, module execution flow, persistence model, deployment target |
| [docs/code/backend-modules.md](docs/code/backend-modules.md) | `LIVE` | Complete 18-module reference — activation state, adapter used, API requirements, file contract; read before touching any module | Module table with key/group/active/adapter/API-needed; free modules list; 5-file module contract; key input fields per group |
| [docs/code/api-reference.md](docs/code/api-reference.md) | `LIVE` | All 27 API routes — method, path, auth requirement, request/response shape; read before adding routes or calling the API | System routes, module run routes with body/response shapes, execution routes, measurement routes, domain service routes, auth and rate-limit rules, pagination |
| [docs/code/dashboard-components.md](docs/code/dashboard-components.md) | `LIVE` | All dashboard pages and components — what each renders and what data it expects; read before any frontend work | 4 routed pages + 2 orphaned files; Shell.jsx layout (sidebar, topbar, health polling); ResultRenderer render order and all 12 sub-components; api.js method table; moduleConfig.js exports |
| [docs/code/adapters.md](docs/code/adapters.md) | `LIVE` | All 17 data adapters — what they fetch, which modules use them, what credentials they need; read before adding or modifying data collection | Adapter table; free adapters list; html-fetcher description; instructions for adding a new adapter |
| [docs/code/env-vars.md](docs/code/env-vars.md) | `LIVE` | Every environment variable — name, required/optional, which module uses it, where to set it; the definitive env reference | Core vars, GSC vars, GA4 vars, PageSpeed var, SERP vars, backlink vars, dashboard Vite vars, where to set them per environment |
| [docs/code/data-flow.md](docs/code/data-flow.md) | `LIVE` | End-to-end data flow diagrams — user input → adapter → analysis → insights → actions → UI; read when debugging or extending the request pipeline | Single module run flow, normalizeResult() field mapping table, batch run flow, persistence flow, error flow |

---

## docs/backend/reference/ — Backend Specs

| File | Status | Purpose | Description |
|---|---|---|---|
| [docs/backend/reference/backend-master-spec.md](docs/backend/reference/backend-master-spec.md) | `LIVE` | Top-level backend specification — 18-module table, mandatory execution flow, stack constraints | Backend purpose, 18-module table, per-module responsibility summary, INPUT→ANALYSIS→INSIGHT→PRIORITY→ACTION flow |
| [docs/backend/reference/backend-module-boundaries.md](docs/backend/reference/backend-module-boundaries.md) | `LIVE` | Per-module boundary contracts — read before modifying any module to prevent ownership drift | Boundary rules, per-module definitions for all 18 modules |
| [docs/backend/reference/backend-activation-and-gating.md](docs/backend/reference/backend-activation-and-gating.md) | `LIVE` | Runtime activation model — 17 default-active, 1 opt-in; assertModuleCatalogIntegrity() contract | Activation model, DEFAULT_ACTIVE_MODULES list, built vs active definitions, override mechanism |
| [docs/backend/reference/backend-services-and-orchestration.md](docs/backend/reference/backend-services-and-orchestration.md) | `LIVE` | Service layer architecture — domain/data/orchestration separation; read before touching domain folders | Service layer principles, 8-domain structure, per-module service contract, 18-module execution order |
| [docs/backend/reference/backend-data-and-persistence.md](docs/backend/reference/backend-data-and-persistence.md) | `LIVE` | Persistence architecture — Postgres as source of truth, 18-module ownership table, 12-migration inventory | Persistence principles, Supabase role boundaries, module persistence ownership, schema conventions |
| [docs/backend/reference/backend-core-utilities.md](docs/backend/reference/backend-core-utilities.md) | `LIVE` | Catalogue of all 17 shared utilities in backend/src/core/ — check here before writing new shared logic | 17 utilities with file path, purpose, key exports, consuming modules, and design decision |
| [docs/backend/reference/backend-integration-boundaries.md](docs/backend/reference/backend-integration-boundaries.md) | `LIVE` | Integration architecture — clean provider boundaries; read before adding any new adapter | Integration boundary principles, 18-boundary catalog, detail sections for all implemented adapters |
| [docs/backend/reference/backend-api-hardening-endpoint-audit-report.md](docs/backend/reference/backend-api-hardening-endpoint-audit-report.md) | `LIVE` | API hardening audit record — confirms all 25 routes comply with envelope, validation, and rate-limit pattern | Hardening summary, per-endpoint audit table |
| [docs/backend/reference/backend-domain-boundaries.md](docs/backend/reference/backend-domain-boundaries.md) | `LIVE` | Maps all 18 modules to 8 bounded contexts — read before touching any domain folder | Domain layer rationale, 8 bounded context definitions, full 18-module-to-domain assignment table |
| [docs/backend/reference/OPENAPI.yaml](docs/backend/reference/OPENAPI.yaml) | `LIVE` | OpenAPI 3.1 spec for all 25 routes — machine-readable contract for client generation and Swagger UI | 25 paths, 28 operations, Bearer JWT security, reusable schemas, error shapes, pagination parameters |

---

## docs/backend/decisions/ — Architectural Decisions (ADRs)

Do not update these. Add a new ADR if the decision changes.

| File | Status | Purpose | Description |
|---|---|---|---|
| [docs/backend/decisions/adr-001-zero-runtime-dependencies.md](docs/backend/decisions/adr-001-zero-runtime-dependencies.md) | `DECISION` | Locks zero runtime npm dependencies — read before adding any package | Context, decision, rationale (attack surface, cold-start, auditability), alternatives rejected, review triggers |
| [docs/backend/decisions/adr-002-pure-node-http.md](docs/backend/decisions/adr-002-pure-node-http.md) | `DECISION` | Locks pure node:http server — read before adding Express/Fastify | Context, decision, routing pattern, alternatives rejected |
| [docs/backend/decisions/adr-003-in-memory-default-repository.md](docs/backend/decisions/adr-003-in-memory-default-repository.md) | `DECISION` | Locks dual-repository pattern — read before removing in-memory path | Context, decision, resolveRepository() logic, alternatives rejected |
| [docs/backend/decisions/adr-004-domain-service-routes.md](docs/backend/decisions/adr-004-domain-service-routes.md) | `DECISION` | Documents all domain service HTTP routes — 26-route inventory as authoritative reference | History, current 26-route inventory, per-domain service route detail |
| [docs/backend/decisions/adr-005-dual-classifier.md](docs/backend/decisions/adr-005-dual-classifier.md) | `DECISION` | Documents two separate intent classifiers — read before consolidating them | core/intentClassifier vs domains/search-intelligence/intentClassifier, why they must not be merged |

---

## docs/upgrade/ — Upgrade Specs

Implementation specs for the 62-task interpretation and actionability upgrade.

| File | Status | Purpose | Description |
|---|---|---|---|
| [docs/upgrade/action-schema.md](docs/upgrade/action-schema.md) | `LIVE` | Enriched action object contract — read before modifying any actions.js | Before/after action shape, null handling rules, currentValue/targetValue format |
| [docs/upgrade/action-metrics-spec.md](docs/upgrade/action-metrics-spec.md) | `LIVE` | actionMetrics.js implementation spec — effort/impact lookup tables and enrichAction() API | getEffort(), getImpact(), enrichAction() signatures; 24-entry effort and impact tables |
| [docs/upgrade/confidence-score-spec.md](docs/upgrade/confidence-score-spec.md) | `LIVE` | confidenceScore.js implementation spec — scoring formula and per-module configuration | Three-component formula, output shape, calculateConfidence() API, per-module config table |
| [docs/upgrade/anomaly-detector-spec.md](docs/upgrade/anomaly-detector-spec.md) | `LIVE` | anomalyDetector.js implementation spec — z-score outlier detection for site-architecture and topical-authority | Z-score algorithm, detectOutlier() / flagPageAnomaly() / detectDropoff() API, hint-by-metric table |
| [docs/upgrade/module-analysis-contracts.md](docs/upgrade/module-analysis-contracts.md) | `LIVE` | Per-module output contracts for all 16 analysis.js files — field definitions, severity gradients, anomaly usage | 16 module sections each with new/upgraded fields and severity threshold rules |
| [docs/upgrade/frontend-enrichment-spec.md](docs/upgrade/frontend-enrichment-spec.md) | `LIVE` | ResultRenderer.jsx change spec — ActionCard enrichment, confidence chip, UnifiedWorkflowAnalysis renderer | Exact JSX for all new components, ConfidenceChip colour map, UnifiedWorkflowAnalysis layout |
| [docs/upgrade/local-adapter-rank-tracking.md](docs/upgrade/local-adapter-rank-tracking.md) | `LIVE` | Local fallback adapter spec for rank_tracking — keyword visibility estimation from HTML, no SERP API required | New adapter file; prominence scoring; position bucket mapping; null CTR/impression handling |
| [docs/upgrade/local-adapter-analytics-integration.md](docs/upgrade/local-adapter-analytics-integration.md) | `LIVE` | Local fallback adapter spec for analytics_integration — GSC/GA4 equivalents from sitemap crawl and on-page signals | Updates GSC + GA4 adapters; indexCoverage from HTTP status codes; bounceRate from content quality |
| [docs/upgrade/local-adapter-technical-seo-audit.md](docs/upgrade/local-adapter-technical-seo-audit.md) | `LIVE` | Local fallback adapter spec for technical_seo_audit — CWV proxy, crawl data, robots, sitemap, schema from HTML | Updates pagespeed-insights adapter; LCP = TTFB proxy; performanceScore formula; schema JSON-LD parsing |
| [docs/upgrade/local-adapter-backlink-intelligence.md](docs/upgrade/local-adapter-backlink-intelligence.md) | `LIVE` | Local fallback adapter spec for backlink_intelligence — authority estimation and link neighbourhood from on-page signals | Updates backlink-provider adapter; targetDA from trust signals; outbound links as synthetic backlink records |
| [docs/upgrade/local-adapter-serp-feature-analyzer.md](docs/upgrade/local-adapter-serp-feature-analyzer.md) | `LIVE` | Local fallback adapter spec for serp_feature_analyzer — SERP feature eligibility from schema markup and on-page signals | New adapter file; schema-to-feature mapping table; featuresOwned from JSON-LD; featuresPresent from intent signals |

---

## docs/backend/implementation/ — Implementation Records

| File | Status | Purpose | Description |
|---|---|---|---|
| [docs/backend/implementation/backend-qc-phase2.md](docs/backend/implementation/backend-qc-phase2.md) | `LIVE` | Phase 2 QC record — proves all 10 expansion modules meet the 6-criterion contract | 6 check criteria, per-module verdict for all 10 expansion modules (all PASS) |
| [docs/backend/implementation/backend-test-harness-report.md](docs/backend/implementation/backend-test-harness-report.md) | `LIVE` | Test harness map — CI commands, covered areas, no-live-API policy | CI commands, covered areas, P0 flow coverage list |
| [docs/backend/implementation/backend-schema-repository-alignment.md](docs/backend/implementation/backend-schema-repository-alignment.md) | `LIVE` | Schema/repository alignment audit — read before modifying any repository | Phase 1 + Phase 2 field-name alignment audit, shared persistence.js helper |
| [docs/backend/implementation/backend-execution-lifecycle-implementation-report.md](docs/backend/implementation/backend-execution-lifecycle-implementation-report.md) | `ARCHIVE` | Execution lifecycle implementation record — traceability for execution domain changes | Execution domain summary, 9 API endpoints |
| [docs/backend/implementation/backend-governance-engine-implementation-report.md](docs/backend/implementation/backend-governance-engine-implementation-report.md) | `ARCHIVE` | Governance engine implementation record — 9 guardrails, 4-level classification | Governance domain summary |
| [docs/backend/implementation/backend-measurement-attribution-implementation-report.md](docs/backend/implementation/backend-measurement-attribution-implementation-report.md) | `ARCHIVE` | Measurement + attribution implementation record — schema, metric registry, attribution model | Measurement domain summary |
| [docs/backend/implementation/backend-technical-operations-implementation-report.md](docs/backend/implementation/backend-technical-operations-implementation-report.md) | `ARCHIVE` | Technical operations implementation record — 11 HTML analyzers | Technical-operations domain summary |
| [docs/backend/implementation/backend-search-intelligence-implementation-report.md](docs/backend/implementation/backend-search-intelligence-implementation-report.md) | `ARCHIVE` | Search intelligence implementation record — 7-intent classifier, SERP provider | Search-intelligence domain summary |
| [docs/backend/implementation/backend-business-intelligence-implementation-report.md](docs/backend/implementation/backend-business-intelligence-implementation-report.md) | `ARCHIVE` | Business intelligence implementation record — business profiles, priority scoring | Business-intelligence domain summary |
| [docs/backend/implementation/backend-recommendation-scoring-implementation-report.md](docs/backend/implementation/backend-recommendation-scoring-implementation-report.md) | `ARCHIVE` | Recommendation scoring implementation record — 9 scoring dimensions, weighted score | Scoring engine summary |

---

## docs/backend/archive/ — Superseded Backend Docs

| File | Status | Purpose | Description |
|---|---|---|---|
| [docs/backend/archive/backend-build-sequence.md](docs/backend/archive/backend-build-sequence.md) | `ARCHIVE` | Original build sequence — superseded by product-seo-os-build-plan | Historical build order |
| [docs/backend/archive/backend-domain-boundaries-implementation-report.md](docs/backend/archive/backend-domain-boundaries-implementation-report.md) | `ARCHIVE` | Domain boundaries implementation record | Historical |
| [docs/backend/archive/backend-domain-boundary-map.md](docs/backend/archive/backend-domain-boundary-map.md) | `ARCHIVE` | Pre-Phase-2 domain boundary map | Superseded by backend-domain-boundaries.md |
| [docs/backend/archive/backend-implementation-gap-scan.md](docs/backend/archive/backend-implementation-gap-scan.md) | `ARCHIVE` | Pre-Phase-2 gap scan | Historical |
| [docs/backend/archive/backend-qc-final.md](docs/backend/archive/backend-qc-final.md) | `ARCHIVE` | Phase 1 QC final record | Superseded by backend-qc-phase2.md |
| [docs/backend/archive/backend-qc-report.md](docs/backend/archive/backend-qc-report.md) | `ARCHIVE` | Phase 1 QC report | Historical |
| [docs/backend/archive/backend-schema-repository-alignment-phase2.md](docs/backend/archive/backend-schema-repository-alignment-phase2.md) | `ARCHIVE` | Phase 2 schema alignment detail | Rolled into backend-schema-repository-alignment.md |
| [docs/backend/archive/backend-schema-repository-alignment-report.md](docs/backend/archive/backend-schema-repository-alignment-report.md) | `ARCHIVE` | Phase 1 schema alignment report | Historical |
| [docs/backend/archive/backend-v1-frozen.md](docs/backend/archive/backend-v1-frozen.md) | `ARCHIVE` | v1 frozen state snapshot | Historical baseline |
| [docs/backend/archive/backend-v1-hardened.md](docs/backend/archive/backend-v1-hardened.md) | `ARCHIVE` | v1 hardened state record | Historical |

---

---

# SECTION 2 — OPS DOCS

Project state, planning, operational runbooks, and logs.

---

## Root

| File | Status | Purpose | Description |
|---|---|---|---|
| [README.md](README.md) | `LIVE` | GitHub-facing project overview and quick-start — first file any contributor reads | Project structure tree, 18-module table, 25-route API surface, env var reference, npm scripts, deployment instructions |
| [SYSTEM_SNAPSHOT.md](SYSTEM_SNAPSHOT.md) | `LIVE` | Bird's-eye project state — read first every session to understand current status | Project state, module status, doc status, last session summary, pending work |
| [CONTRIBUTING.md](CONTRIBUTING.md) | `LIVE` | Contributor rules — read before opening a PR | Branch naming, commit style, pre-commit hooks, 5-file module contract, doc update checklist |
| [SECURITY.md](SECURITY.md) | `LIVE` | Responsible disclosure policy — tells researchers how to report vulnerabilities | Email contact, response SLAs, in-scope and out-of-scope assets |
| [upgrade-plan.md](upgrade-plan.md) | `LIVE` | 62-task interpretation and actionability upgrade checklist — consult before and after each build session | 4-phase task list, file targets, execution order, file change summary |
| [CODEX_HANDOFF.md](CODEX_HANDOFF.md) | `LIVE` | Session handoff context — used when resuming work across sessions | Current state summary, pending items, key file index |

---

## docs/ops/ — Operations & Planning

| File | Status | Purpose | Description |
|---|---|---|---|
| [docs/ops/progress.md](docs/ops/progress.md) | `LIVE` | Session-by-session milestone log — read this first when resuming work | Project state header, milestone table, session anchors, suggested next work |
| [docs/ops/changelog.md](docs/ops/changelog.md) | `LOG` | Append-only changelog following Keep a Changelog format | Per-release entries with Added/Changed/Fixed/Owner-pending sections |
| [docs/ops/runbook.md](docs/ops/runbook.md) | `LIVE` | Incident runbook — read immediately when an alert fires | 7 scenarios: cold-start, DB unreachable, rate-limited, Supabase outage, force restart, credential rotation, DB backup |
| [docs/ops/slo.md](docs/ops/slo.md) | `LIVE` | Service level objectives — availability, latency, and error-rate targets | 4 SLOs, error budget policy, 30-day review cadence |
| [docs/ops/rebuild-plan.md](docs/ops/rebuild-plan.md) | `LIVE` | 77-item gap register driving all T1/T2/T3 rebuild work | Gap status, effort/risk, implementation steps per item |
| [docs/ops/production-readiness-gaps.md](docs/ops/production-readiness-gaps.md) | `LIVE` | P0/P1/P2 gap register from 2026-05-17 audit — 15 of 29 resolved | 29 gaps with affected files, fix steps, and resolution status |
| [docs/ops/product-seo-os-build-plan.md](docs/ops/product-seo-os-build-plan.md) | `LIVE` | Full-product expansion build plan for 18-module target state | 10 new module specs, 7 existing enhancements, adapter roadmap, 6-phase sequence |
| [docs/ops/master-build-spec.md](docs/ops/master-build-spec.md) | `LIVE` | Original product build specification — core principles and UI system authority remain valid | Product type, market gaps, 7+ module definitions, behavior contract, tech stack decisions |
| [docs/ops/backend-gap-analysis-2026-05-16.md](docs/ops/backend-gap-analysis-2026-05-16.md) | `LIVE` | Point-in-time code-vs-docs health scan (2026-05-16) | Doc inventory of 25 backend files with stale claim evidence |
| [docs/ops/systematic-ui-architecture.md](docs/ops/systematic-ui-architecture.md) | `LIVE` | UI architecture governance — 8-layer build order; consult before any UI work | 8 required layers in freeze order, per-phase inputs/outputs/freeze criteria |
| [docs/ops/gap-register.md](docs/ops/gap-register.md) | `ARCHIVE` | Frontend gap register (pre-dashboard rewrite) — scoped to deleted ui/ codebase | Historical |
| [docs/ops/seo-os-backend-gap-fill-report.md](docs/ops/seo-os-backend-gap-fill-report.md) | `ARCHIVE` | Gap fill summary for original 8-module backend — historical baseline | Implemented/partial/missing summary before Phase 2 |
| [docs/ops/seo-os-delta-analysis-report.md](docs/ops/seo-os-delta-analysis-report.md) | `ARCHIVE` | Capability gap analysis pre-Phase-2 — overall maturity 11% at time of writing | Per-capability coverage matrix; figures are stale for current 18-module state |
| [docs/ops/mvp-to-full-suite-rollout.md](docs/ops/mvp-to-full-suite-rollout.md) | `ARCHIVE` | Original 7-phase MVP rollout plan — superseded by product-seo-os-build-plan | Historical 8-module MVP boundary |
| [docs/ops/market-research-playstore.md](docs/ops/market-research-playstore.md) | `ARCHIVE` | Play Store market research — validates original product direction | Google Play ecosystem analysis, 4 product types, review pain points |
| [docs/ops/frontend-content-implementation-log.md](docs/ops/frontend-content-implementation-log.md) | `ARCHIVE` | Content implementation decisions log — scoped to deleted ui/ codebase | Per-module coverage notes for old 9-module frontend |
| [docs/ops/iteration-pass-log.md](docs/ops/iteration-pass-log.md) | `ARCHIVE` | UI iteration pass record — scoped to deleted ui/ codebase | 5 passes: structural, hierarchy, design language, design system, density |
| [docs/ops/ui-implementation-history.md](docs/ops/ui-implementation-history.md) | `ARCHIVE` | UI implementation session history — scoped to deleted ui/ codebase | 13-phase summary for old frontend |

---

## docs/audit/ — Doc Normalisation

| File | Status | Purpose | Description |
|---|---|---|---|
| [docs/audit/doc-normalisation-plan.md](docs/audit/doc-normalisation-plan.md) | `LIVE` | Master 8-phase doc normalisation plan — session resumption anchor for normalisation work | 8-phase plan, per-phase method, verdict types, batch strategy, completion criteria |
| [docs/audit/doc-normalisation-log.md](docs/audit/doc-normalisation-log.md) | `LOG` | Normalisation progress log — source of truth for what has been done | Per-phase verdict tables (CLEAN/FIXED/CONFIRMED/UPDATED), Phase 7 rename map |
| [docs/audit/catalogue-audit-process.md](docs/audit/catalogue-audit-process.md) | `ARCHIVE` | Catalogue audit process record | Historical |
| [docs/audit/catalogue-verification-log.md](docs/audit/catalogue-verification-log.md) | `ARCHIVE` | Catalogue verification log | Historical |

---

---

# SECTION 3 — FRONTEND DOCS

UI design system, archetypes, and reference docs for the old ui/ codebase. **The ui/ codebase has been replaced by dashboard/.** These docs are archived but kept for design language reference.

---

## docs/frontend/reference/ — Design Reference

| File | Status | Purpose | Description |
|---|---|---|---|
| [docs/frontend/reference/frontend-design-language.md](docs/frontend/reference/frontend-design-language.md) | `LIVE` | Design language — typography, colour, spacing tokens; consult for any UI styling decisions | Type scale, colour palette, spacing system, elevation, motion principles |
| [docs/frontend/reference/frontend-design-system.md](docs/frontend/reference/frontend-design-system.md) | `LIVE` | Component design system — how each NR component should look and behave | Component specs, variant rules, state handling |
| [docs/frontend/reference/frontend-module-feature-mapping.md](docs/frontend/reference/frontend-module-feature-mapping.md) | `LIVE` | Module-to-feature mapping — what each module should display in the UI | Per-module feature list with display rules |
| [docs/frontend/reference/frontend-backend-content-mapping.md](docs/frontend/reference/frontend-backend-content-mapping.md) | `LIVE` | Backend field → UI content mapping — which backend fields map to which UI elements | Field-by-field mapping for all 18 modules |
| [docs/frontend/reference/frontend-microcopy-rules.md](docs/frontend/reference/frontend-microcopy-rules.md) | `LIVE` | Microcopy rules — tone, label conventions, error message standards | Writing rules, label patterns, forbidden phrases |
| [docs/frontend/reference/current-ui-baseline.md](docs/frontend/reference/current-ui-baseline.md) | `LIVE` | Current dashboard UI baseline — describes what exists in dashboard/ today | Component inventory, page inventory, known gaps |

## docs/frontend/planning/

| File | Status | Purpose | Description |
|---|---|---|---|
| [docs/frontend/planning/frontend-master-plan.md](docs/frontend/planning/frontend-master-plan.md) | `ARCHIVE` | Original frontend master plan — scoped to deleted ui/ | Historical |
| [docs/frontend/planning/frontend-phase-index.md](docs/frontend/planning/frontend-phase-index.md) | `ARCHIVE` | Frontend phase index — 13-phase plan for old ui/ | Historical |
| [docs/frontend/planning/frontend-screen-archetypes.md](docs/frontend/planning/frontend-screen-archetypes.md) | `ARCHIVE` | Screen archetype definitions | Historical |
| [docs/frontend/planning/frontend-content-full-system.md](docs/frontend/planning/frontend-content-full-system.md) | `ARCHIVE` | Full content system for old ui/ | Historical |
| [docs/frontend/planning/frontend-backend-capability-audit.md](docs/frontend/planning/frontend-backend-capability-audit.md) | `ARCHIVE` | Backend capability audit for old frontend | Historical |
| [docs/frontend/planning/frontend-capability-to-feature-workflow-map.md](docs/frontend/planning/frontend-capability-to-feature-workflow-map.md) | `ARCHIVE` | Capability-to-feature workflow map | Historical |

## docs/frontend/deliverables/ & archive/

All files under `docs/frontend/deliverables/` and `docs/frontend/archive/` are `ARCHIVE` — phase deliverables and records for the old ui/ codebase. Kept for design language traceability only.

---

---

# SECTION 4 — ROOT CONFIG & TOOLING

Non-markdown root files listed for completeness. All must remain at root.

| File | Purpose |
|---|---|
| `package.json` | npm manifest — scripts, engines |
| `render.yaml` | Render free-tier deployment blueprint |
| `Dockerfile` | Production image — node:20-alpine, non-root user |
| `docker-compose.yml` | Local dev — api + postgres:16-alpine |
| `docker-compose.test.yml` | Integration test compose |
| `.env.example` | Env var reference template — no secrets |
| `LICENSE` | MIT license |
| `.eslintrc.json` | ESLint config |
| `.c8rc` | c8 coverage config — 80% threshold |
| `.gitignore` | Git ignore rules |
| `.nvmrc` | Node.js version pin — `20` |
| `.dockerignore` | Docker build excludes |
| `.husky/` | Git hooks — pre-commit (lint + secrets), pre-push (ci) |
| `.github/` | GitHub Actions CI + Dependabot |
