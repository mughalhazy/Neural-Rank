# DOC_CATALOGUE — Neural Rank

All `.md` files in the repository, indexed with purpose and status.
**Last updated:** 2026-05-25 | **Total documents:** 92 (.md) + 1 (.yaml) | **Purpose audit:** 92 / 93 done — 1 pending (entry 93)

---

## How to read this catalogue

| Status | Meaning |
|--------|---------|
| `LIVE` | Actively consulted — authoritative for ongoing development |
| `ARCHIVE` | Historical record — kept for traceability, not updated |
| `DECISION` | One-time architectural decision — captured, not updated |
| `LOG` | Event or iteration record — append-only |

**Purpose column:** WHY this file exists — its role and when to read it. `—` means the purpose audit for this entry is pending (see `scripts/catalogue-audit.json`).

**Description column:** WHAT it contains — the actual content summary.

Future audits: scan this file first. If a doc's status, purpose, or description is wrong, update this row and the corresponding entry in `scripts/catalogue-audit.json`.

---

---

# SECTION 1 — OPS DOCS

Gap registers, pending work, build specs, product planning, operational runbooks, logs, and market research. Read these to understand project state, what is done, what is pending, and what the product is trying to achieve.

---

## Gap Registers & Pending Work

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/ops/rebuild-plan.md](docs/ops/rebuild-plan.md) | `LIVE` | Primary working document driving all T1/T2/T3 rebuild work — single source of truth for gap status, effort/risk, and implementation steps across every tracked item | 77-item gap register (T1 18 resolved, T2 23 resolved + 3 owner-pending, T3 25 resolved + 8 owner-pending); grading summary per dimension vs A+ target; per-item implementation steps, effort, risk, and definition of done |
| [docs/ops/production-readiness-gaps.md](docs/ops/production-readiness-gaps.md) | `LIVE` | Detailed P0/P1/P2 gap register from the 2026-05-17 4-agent audit — provides exact file/line evidence and fix instructions; used to prioritise remediation order | 29 gaps (5 P0, 14 P1, 10 P2); 15 of 29 resolved as of 2026-05-19; each item lists affected files, step-by-step fix, and resolution status with commit reference |
| [docs/ops/gap-register.md](docs/ops/gap-register.md) | `ARCHIVE` | Frontend-specific gap register gating pre-polish remediation — records implementation gaps found by overlaying architecture docs against frontend code | Gaps classified Critical/High/Medium with source authority, current state, evidence, risk, required remediation, and resolution status; scoped to ui/ codebase (now deleted) |
| [docs/ops/backend-gap-analysis-2026-05-16.md](docs/ops/backend-gap-analysis-2026-05-16.md) | `LIVE` | Point-in-time code-vs-docs health scan (2026-05-16) — identifies stale claims in all 25 backend docs before Phase 2 expansion; provides per-doc health score for each file | Doc inventory of 25 backend files with stale claim evidence table; code inventory summary (18 modules, 8 domains, 5 adapters, 15-route API); stale claim table per doc with actual code state vs claimed state |
| [docs/ops/seo-os-backend-gap-fill-report.md](docs/ops/seo-os-backend-gap-fill-report.md) | `ARCHIVE` | Gap fill summary establishing what was implemented, partial, and missing in the original 8-module backend — historical baseline reference before Phase 2; carries explicit scope notice | Implemented (execution lifecycle, governance, measurement, technical-ops, search-intelligence, BI, recommendation scoring, API hardening, test harness); partial (SERP provider, rendered DOM, metric ingestion, BI import); missing (live DB migrations, real auth, persistent rate limiting) |
| [docs/ops/seo-os-delta-analysis-report.md](docs/ops/seo-os-delta-analysis-report.md) | `ARCHIVE` | Capability gap analysis comparing the pre-Phase-2 repo state against the full SEO OS target model — historical baseline; all maturity figures must be recalculated for the 18-module state before use in planning | Overall maturity 11% (commercial 18%, white-hat 6%, self-serve 8%); per-capability coverage matrix across 8 dimensions; biggest gap: no execution/governance/measurement system; biggest risk: polished frontend obscures shallow backend at time of writing |

---

## Product Planning & Build Specs

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/ops/product-seo-os-build-plan.md](docs/ops/product-seo-os-build-plan.md) | `LIVE` | Authoritative full-product expansion build plan for the 18-module target state — planning authority for all new modules and enhancements; supersedes master-build-spec for all planning decisions | Architecture principles (5-file module contract); 10 new module specs with full analysis.js/insights.js/actions.js logic; 7 existing module enhancements; integration adapter roadmap; schema additions; 6-phase implementation sequence |
| [docs/ops/master-build-spec.md](docs/ops/master-build-spec.md) | `LIVE` | Original product build specification establishing core product principles, positioning, and behavior contract — core principles and UI system authority remain valid; superseded by product-seo-os-build-plan for active planning | Product type (unified SEO + ASO), market gaps addressed, 7+ module definitions with purpose/inputs/outputs/acceptance criteria, behavior contract (action-first, not dashboard-only), tech stack decisions; updated 2026-05-17 noting 18-module state |
| [docs/ops/systematic-ui-architecture.md](docs/ops/systematic-ui-architecture.md) | `LIVE` | UI architecture governance — defines the required layered build order for the frontend; must be consulted before any UI work to ensure each layer is frozen before the next begins | 8 required layers in freeze order: archetypes → behaviour overlay → market overlay → inspiration patterns → pattern language → design language → design system → component layer → SVG icons → iteration passes; per-phase purpose, inputs, outputs, and freeze criteria |
| [docs/ops/mvp-to-full-suite-rollout.md](docs/ops/mvp-to-full-suite-rollout.md) | `ARCHIVE` | Historical 7-phase rollout plan establishing the original MVP boundary for the 8-module product — retained as a decision record; superseded by product-seo-os-build-plan Part 7 for all active planning | MVP defined as Phase 1 (review + content) + Phase 2 (keyword) + Phase 3 (rank tracking); full suite expansion Phases 4–7; scope: web SEO + ASO; superseded by product-seo-os-build-plan which covers all 18 modules |
| [docs/audit/doc-normalisation-plan.md](docs/audit/doc-normalisation-plan.md) | `LIVE` | Master plan governing the 8-phase doc normalisation pass across all 90 docs — the session resumption anchor for all normalisation work; read this first at the start of any normalisation session | 8-phase plan (cross-reference integrity → status flags → stale content → overlap → completeness → structure → naming/folder reorg → final verification); per-phase method, verdict types, batch strategy; session resumption protocol; completion criteria |
| [docs/audit/doc-normalisation-log.md](docs/audit/doc-normalisation-log.md) | `LOG` | Durable evidence log tracking progress across all 8 normalisation phases — survives session boundaries; the source of truth for what has been done and what remains | Per-phase tables recording verdict per doc (CLEAN/FIXED/CONFIRMED/UPDATED/etc.); Phase 7 rename map; summary table showing PENDING/done counts across all 8 phases |

---

## Operations & Runbooks

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/ops/runbook.md](docs/ops/runbook.md) | `LIVE` | Step-by-step operator guide for resolving live incidents — read immediately when an alert fires; covers every expected failure mode on the free-tier Render + Supabase stack | 7 scenarios: cold-start latency, DB unreachable, SERP rate-limited, Supabase outage, force restart, credential rotation, and DB backup — each with symptom, cause, and numbered resolution steps |
| [docs/ops/slo.md](docs/ops/slo.md) | `LIVE` | Defines the binding service level objectives for the production backend — establishes measurable uptime, latency, and error-rate targets and their breach consequences | 4 SLOs: availability 99.5% (3.6 hr/month budget), p99 /health <500ms, p99 /run/default <20s, error rate <0.5%/24h rolling window, module timeout rate <1%; error budget policy table; 30-day review cadence |
| [docs/ops/progress.md](docs/ops/progress.md) | `LIVE` | Session-by-session milestone log and project state tracker — the canonical resume anchor; read this first at the start of any new work session to understand current state | Project state header (deploy status, backend QC, rebuild plan progress), milestone table per phase, session anchors with resolved items and dates, suggested next work |
| [docs/ops/changelog.md](docs/ops/changelog.md) | `LOG` | Append-only record of all notable changes following Keep a Changelog format — provides a clean history for contributors and downstream release notes | Per-release entries with Added/Changed/Fixed/Owner-pending sections; covers all T1/T2/T3 milestones, doc restructures, backend changes, Flutter wiring, and adapter work from 2026-05-19 to 2026-05-22 |

---

## Logs

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/ops/frontend-content-implementation-log.md](docs/ops/frontend-content-implementation-log.md) | `LOG` | Running log of content implementation decisions — tracks what content rules were applied to which screens so future sessions do not undo prior work | Per-module coverage notes for all 9 modules; feature mapping components added (ModuleFeatureMap, FeatureEvidenceBoard, FeatureActionCard); implementation rule (INPUT→ANALYSIS→INSIGHT→PRIORITY→ACTION); feature-focus simplification pass notes |
| [docs/ops/iteration-pass-log.md](docs/ops/iteration-pass-log.md) | `LOG` | Controlled refinement pass record — documents each structured iteration pass after structural remediation so polish work stays scoped and does not regress structure | 5 passes recorded: structural refinement, hierarchy refinement, design-language application, design-system enforcement, density and clarity tuning — each with goal, inputs, changes, validation, and approval status |
| [docs/ops/ui-implementation-history.md](docs/ops/ui-implementation-history.md) | `LOG` | Chronological history of all UI implementation sessions — allows future sessions to resume without drift by showing which phases were completed and what each produced | Phase-by-phase summary for all 13 phases: archetypes/mapping, behaviour overlay, market overlay, pattern extraction, pattern library, design language, design system, SVG icon layer, component system, archetype assembly, iteration passes, and implementation sequence |

---

## Market Research

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/ops/market-research-playstore.md](docs/ops/market-research-playstore.md) | `ARCHIVE` | Historical Play Store market research validating the original product direction — retained as a decision record explaining why the product was positioned as a unified mobile-first SEO/ASO platform | Google Play ecosystem signal analysis: market reality (fragmented, no dominant mobile-first platform), 4 observed product types (keyword tools, rank trackers, website SEO tools, multi-tool bundles), review-derived pain points (fragmentation, no actionability, weak workflow) |

---

---

# SECTION 2 — REPO / CODE DOCS

Specs, contracts, design systems, API definitions, architectural decisions, and implementation records that describe what the code does and how it is structured. These are the source of truth for development decisions.

---

## Root — Docs

GitHub-recognized special files and the master doc index. All must remain at root.

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [SYSTEM_SNAPSHOT.md](SYSTEM_SNAPSHOT.md) | `LIVE` | System snapshot — read first every session; bird's-eye project state, T-tier status, doc normalisation phase progress, key file index, last session summary | Project state table, REBUILD_PLAN T-tier summary, owner-pending blockers, doc normalisation phase tracker, key file index, last session log |
| [README.md](README.md) | `LIVE` | GitHub-facing project overview and quick-start guide — the first file any contributor or evaluator reads; must stay authoritative and up-to-date at all times | Project structure tree, 18-module table, 25-route API surface, Supabase connection details, env var reference (11 core + 8 adapter vars), npm script reference, deployment and local dev instructions |
| [CONTRIBUTING.md](CONTRIBUTING.md) | `LIVE` | Contributor rules enforcing code quality and doc hygiene — read before opening a PR; defines the standards all changes must meet | Branch naming conventions, commit message style, pre-commit/pre-push hook rules, 5-file backend module contract, doc update table (DOC_CATALOGUE, production-readiness-gaps, progress, changelog, backend-data-and-persistence, OPENAPI) |
| [SECURITY.md](SECURITY.md) | `LIVE` | Responsible disclosure policy — tells security researchers how to report vulnerabilities privately and sets response time expectations; keeps security reports off public GitHub issues | Email contact, 48h acknowledgement / 14-day critical resolution SLA, supported versions (latest main only), in-scope assets (backend API, auth, schema, governance, credentials), out-of-scope (Render, Supabase, third-party providers) |
| [DOC_CATALOGUE.md](DOC_CATALOGUE.md) | `LIVE` | Master index of all 93 documents — first place to look before searching the repo; keeps the document set navigable as the project grows | Two sections (ops docs, repo/code docs) covering 92 .md + 1 .yaml; each entry has file link, status, purpose, and description; purpose audit progress tracked in header and in scripts/catalogue-audit.json |

---

## Root — Config & Tooling

Non-markdown root files. All must remain at root — tooling, runtimes, and deployment systems require or expect them here. Not `.md` files; listed for completeness.

| File | Purpose | Must stay at root? |
|------|---------|-------------------|
| `package.json` | npm manifest — scripts, dependencies, engines | Yes — npm |
| `package-lock.json` | Exact dependency lock file | Yes — paired with package.json |
| `render.yaml` | Render free-tier deployment blueprint — service, env vars (`sync: false`) | Yes — Render reads root |
| `Dockerfile` | Production image — node:20-alpine, non-root user | Yes — Docker build context |
| `docker-compose.yml` | Local dev — api + postgres:16-alpine with healthcheck | Yes — convention |
| `docker-compose.test.yml` | Integration test compose — postgres:16-alpine for CI | Yes — paired with docker-compose.yml |
| `.env.example` | Environment variable reference — copy to `.env` for local dev; contains no secrets | Yes — convention |
| `LICENSE` | MIT license | Yes — GitHub surface + legal convention |
| `.eslintrc.json` | ESLint config — no-unused-vars, no-undef | Yes — ESLint traverses from root |
| `.c8rc` | c8 coverage config — 80% threshold, excludes test files | Yes — c8 reads from root |
| `.gitignore` | Git ignore rules — node_modules, .env, coverage, Flutter build artifacts | Yes — git requires root |
| `.nvmrc` | Node.js version pin — `20` | Yes — nvm reads from root |
| `.dockerignore` | Docker build excludes — node_modules, .env, design/, ui/, app/, docs/ | Yes — must be alongside Dockerfile |
| `.husky/` | Git hooks directory — pre-commit (lint + secrets), pre-push (ci) | Yes — Husky convention |
| `.github/` | GitHub Actions CI workflow + Dependabot config | Yes — GitHub requires this path |

---

## docs/backend/reference/ — Live Backend Specs

Actively consulted specs. Source of truth for how the backend is designed and operates.

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/backend/reference/backend-master-spec.md](docs/backend/reference/backend-master-spec.md) | `LIVE` | Top-level backend specification translating the product build spec into backend scope — single source of truth for what the backend must do, which modules it contains, and what flow it must enforce | Backend purpose and coverage (web SEO + ASO), stack constraints (Supabase + Postgres), 18-module table with module key/display name/defaultActive/initialState, per-module responsibility summary, mandatory execution flow (INPUT→ANALYSIS→INSIGHT→PRIORITY→ACTION) |
| [docs/backend/reference/backend-module-boundaries.md](docs/backend/reference/backend-module-boundaries.md) | `LIVE` | Per-module boundary contract preventing implementation drift — read before modifying any module to ensure module ownership and responsibility separation is not violated | Boundary rules (no merging, no shared-ownership drift), then per-module definitions for all 18 modules covering backend purpose, core responsibility, input/analysis/insight-action/persistence/orchestration relationship, and activation state |
| [docs/backend/reference/backend-activation-and-gating.md](docs/backend/reference/backend-activation-and-gating.md) | `LIVE` | Defines the runtime activation model — distinguishes built from active modules and enforces the invariant that local_seo cannot enter default orchestration without an explicit override | Activation model (18 built, 17 default-active, 1 opt-in), DEFAULT_ACTIVE_MODULES list, BUILT_BUT_INACTIVE_MODULES (local_seo only), built vs active definitions, assertModuleCatalogIntegrity() contract, activation override mechanism |
| [docs/backend/reference/backend-services-and-orchestration.md](docs/backend/reference/backend-services-and-orchestration.md) | `LIVE` | Service layer and orchestration architecture reference — defines domain/data/orchestration separation so implementation stays structured as the module count grows | Service layer principles (module ownership, mandatory flow, built-but-inactive support), domain/data/orchestration separation definitions, per-module service contract (run → insights/actions/metadata), 18-module execution order, domain service layer overview |
| [docs/backend/reference/backend-data-and-persistence.md](docs/backend/reference/backend-data-and-persistence.md) | `LIVE` | Persistence architecture specification — ensures Postgres is used correctly as the source of truth and module ownership is preserved in all schema decisions | Persistence principles, Supabase role boundaries (Auth/Storage/Edge Functions), 18-module persistence ownership table (records table, defaultActive, migration file), 12-migration inventory, schema conventions |
| [docs/backend/reference/backend-core-utilities.md](docs/backend/reference/backend-core-utilities.md) | `LIVE` | Catalogue of all 17 shared utility modules in backend/src/core/ — prevents duplication by ensuring developers know what shared infrastructure exists before writing new logic | 17 utilities each with file path, purpose, key exports, consuming modules, and design decision: runtimeContext, createProviderAdapter, seoScorer, domainAuthorityScorer, targeting, persistence, recommendationScoring, domainContracts, intentClassifier, moduleInputRequirements, prioritization, rateLimiter, metrics, moduleCatalog, activation, errorReporter |
| [docs/backend/reference/backend-integration-boundaries.md](docs/backend/reference/backend-integration-boundaries.md) | `LIVE` | Integration architecture reference defining clean provider boundaries — read before adding any new external API adapter to ensure provider concerns stay separate from module business logic | Integration boundary principles, 18-boundary catalog table (module key, adapter name, isImplemented, adapter file), detail sections for all 5 implemented adapters (GSC, GA4, PageSpeed, backlink-provider, serp-provider) with credentials, endpoints, and collect paths |
| [docs/backend/reference/backend-api-hardening-endpoint-audit-report.md](docs/backend/reference/backend-api-hardening-endpoint-audit-report.md) | `LIVE` | Audit record confirming API hardening compliance across all 25 routes — read before adding new routes to ensure the same envelope, validation, actor-identity, and rate-limit pattern is applied | Hardening summary (response envelope, safe errors, request validation, actor identity header, rate-limit headers, workspace headers, versioning, OpenAPI spec); per-endpoint audit table for all 25 routes with validation, auditable-mutation, and envelope status |
| [docs/backend/reference/backend-domain-boundaries.md](docs/backend/reference/backend-domain-boundaries.md) | `LIVE` | Maps all 18 modules to 8 bounded contexts and explains why the domain layer exists — the architectural rationale document for the domain structure; read before touching any domain folder | Domain layer rationale (bounded-context structure for growth without monolith collapse), 8 bounded context definitions, full 18-module-to-domain assignment table with activation states, compatibility adapter approach *(created 2026-05-17)* |
| [OPENAPI.yaml](docs/backend/reference/OPENAPI.yaml) | `LIVE` | Machine-readable OpenAPI 3.1 specification for all 25 API routes — the contract for client generation, Swagger UI, and API documentation; served live at GET /v1/openapi.json | 25 paths, 28 operations with request/response schemas, Bearer JWT security scheme, common headers (actor, clientId, workspaceId), reusable schemas (Recommendation, Task, AuditLog, Snapshot, Attribution, BusinessProfile), error response shapes, pagination parameters |

---

## docs/backend/decisions/ — Architectural Decisions

One-time decisions captured for future reference. Explain WHY things are the way they are. Do not update; add a new decision doc if the decision changes.

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/backend/decisions/adr-001-zero-runtime-dependencies.md](docs/backend/decisions/adr-001-zero-runtime-dependencies.md) | `DECISION` | Documents and locks the zero runtime npm dependencies decision — prevents future engineers from casually adding packages without understanding the security and cold-start implications | Context (Render free tier, 512MB RAM, cold-start penalty), decision, rationale (attack surface, cold-start latency, auditability, stability), alternatives considered (Express/Fastify/Hono all rejected), consequences, review trigger conditions |
| [docs/backend/decisions/adr-002-pure-node-http.md](docs/backend/decisions/adr-002-pure-node-http.md) | `DECISION` | Documents and locks the pure node:http server decision — prevents future engineers from adding Express or Fastify without revisiting the trade-off | Context (HTTP server choice), decision (node:http with explicit if/else routing), rationale (ADR 001 consistency, full control, testability), routing pattern (createRequestHandler → OPTIONS → auth → dispatch → sendEnvelope), alternatives considered, review trigger |
| [docs/backend/decisions/adr-003-in-memory-default-repository.md](docs/backend/decisions/adr-003-in-memory-default-repository.md) | `DECISION` | Documents and locks the dual-repository pattern — prevents engineers from removing the in-memory path or adding unnecessary DB requirements for testing | Context (persistence needs, Render spin-down), decision (dual impl per domain, resolved by context.query presence, JS catalog as activation truth), rationale (CI without DB, graceful cold-start), resolveRepository() logic, alternatives considered, review trigger |
| [docs/backend/decisions/adr-004-domain-service-routes.md](docs/backend/decisions/adr-004-domain-service-routes.md) | `DECISION` | Documents the decision to expose all 4 domain services via direct HTTP routes — supersedes the original "routeless" decision and provides the complete 26-route inventory as the authoritative reference | History (original routeless decision, routes added 2026-05-15), current 26-route inventory table, per-domain service route detail (measurement, technical-operations, search-intelligence, business-intelligence); historical routeless rationale preserved |
| [docs/backend/decisions/adr-005-dual-classifier.md](docs/backend/decisions/adr-005-dual-classifier.md) | `DECISION` | Records the intentional existence of two separate intent classifiers — prevents future consolidation attempts by documenting why they must stay at different abstraction layers | core/intentClassifier.js (4-intent heuristic token-based, consumed by search_intent_classifier module) vs domains/search-intelligence/intentClassifier.js (7-intent rule-based, consumed by domain services for SERP analysis); why they must not be merged |

---

## docs/backend/implementation/ — Implementation Records

Records of completed build work. Useful for traceability and onboarding. Not actively updated.

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/backend/implementation/backend-qc-phase2.md](docs/backend/implementation/backend-qc-phase2.md) | `LIVE` | Quality check audit record proving all 10 Phase 2 expansion modules meet the 6-criterion contract — the verification record for the SEO OS expansion; read to confirm any Phase 2 module was properly built | 6 check criteria (5 files, activation state, flow contract, 3-type tests, createPostgresModuleRunRepository pattern, recordsTable migration match); per-module verdict for all 10 expansion modules; all 10 PASS (60/60) |
| [docs/backend/implementation/backend-test-harness-report.md](docs/backend/implementation/backend-test-harness-report.md) | `LIVE` | Test harness coverage map and CI command reference — read when adding new tests or debugging CI failures to understand which suites exist and what each covers | CI commands (test:backend, test:backend:ci), covered areas (schema/repository, governance, execution lifecycle, scoring, measurement, technical fixtures, search intent, API validation), P0 flow coverage list, no-live-API policy |
| [docs/backend/implementation/backend-schema-repository-alignment.md](docs/backend/implementation/backend-schema-repository-alignment.md) | `LIVE` | Unified schema/repository alignment audit — the authoritative record of how repository field names were aligned to the Supabase migration schema; read before modifying any repository to avoid reintroducing mismatches | Phase 1 (2026-05-06): 5 systemic field-name mismatches fixed across 8 original modules without schema migration; Phase 2 (2026-05-16): all 10 expansion modules confirmed clean; shared persistence.js helper added *(created 2026-05-17)* |
| [docs/backend/implementation/backend-execution-lifecycle-implementation-report.md](docs/backend/implementation/backend-execution-lifecycle-implementation-report.md) | `ARCHIVE` | Implementation record for Issue 03 (Execution Lifecycle) — traces every file, API endpoint, acceptance criterion, and test written for the execution domain; the traceability record for any execution-domain change | Implementation summary of execution domain — recommendations, tasks, status history, audit logs, approval gating, 9 API endpoints |
| [docs/backend/implementation/backend-governance-engine-implementation-report.md](docs/backend/implementation/backend-governance-engine-implementation-report.md) | `ARCHIVE` | Implementation record for Issue 04 (Governance Engine) — traces all governance files, guardrails, and Google policy anchors built; read when debugging why a recommendation was blocked or verifying which SEO risk policies are enforced | Implementation summary of governance domain — 9 guardrails, 4-level classification (allow / warn / require_approval / block) |
| [docs/backend/implementation/backend-measurement-attribution-implementation-report.md](docs/backend/implementation/backend-measurement-attribution-implementation-report.md) | `ARCHIVE` | Implementation record for Issue 05 (Measurement + Attribution Foundation) — documents schema, metric source registry, attribution model, and persistence layer; traceability record for extending measurement or debugging attribution data | Implementation summary of measurement domain — before/after snapshots, attribution links, metric source registry, confidence classification |
| [docs/backend/implementation/backend-technical-operations-implementation-report.md](docs/backend/implementation/backend-technical-operations-implementation-report.md) | `ARCHIVE` | Implementation record for Issue 06 (Technical SEO Backend Foundation) — traces source HTML analyzers and output contracts built; read when extending technical SEO checks or debugging analyzer findings | Implementation summary of technical-operations domain — 11 source HTML analyzers, rendered DOM placeholder contract, analyzer result shape |
| [docs/backend/implementation/backend-search-intelligence-implementation-report.md](docs/backend/implementation/backend-search-intelligence-implementation-report.md) | `ARCHIVE` | Implementation record for Issue 07 (Search Intelligence Foundation) — documents provider interface, 7-intent classifier, and opportunity scoring built; read when extending SERP analysis or adding new search providers | Implementation summary of search-intelligence domain — 7-intent taxonomy, heuristic classifier, provider interface, opportunity scoring |
| [docs/backend/implementation/backend-business-intelligence-implementation-report.md](docs/backend/implementation/backend-business-intelligence-implementation-report.md) | `ARCHIVE` | Implementation record for Issue 08 (Business Intelligence Layer) — documents business profile model, scoring service, and priority score extension built; read when extending business value inputs or debugging priority ordering | Implementation summary of business-intelligence domain — business profiles, priority score extension, business value scoring |
| [docs/backend/implementation/backend-recommendation-scoring-implementation-report.md](docs/backend/implementation/backend-recommendation-scoring-implementation-report.md) | `ARCHIVE` | Implementation record for Issue 09 (Recommendation Scoring Engine) — documents the multi-dimensional scoring service and execution lifecycle persistence changes; read when debugging score values or adding new scoring dimensions | Implementation of recommendation scoring engine — 9 scoring dimensions, weighted overall score, priority derivation |

---

## docs/backend/archive/ — Phase 1 Historical Records

Freeze records, QC reports, and gap scans from the original 8-module Phase 1 build. Kept for traceability. Not updated.

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/backend/archive/backend-qc-final.md](docs/backend/archive/backend-qc-final.md) | `ARCHIVE` | Final QC verdict and freeze declaration for the original 8-module backend (audit date 2026-04-22) — the authoritative sign-off establishing the V1 baseline; includes scope notice that Phase 2 modules are not covered | Phase 1 QC freeze verdict (10/10) for original 8 modules — dated 2026-04-22; explicitly scoped to Phase 1 only |
| [docs/backend/archive/backend-qc-report.md](docs/backend/archive/backend-qc-report.md) | `ARCHIVE` | Detailed QC evidence report for the original 8-module backend (rerun 2026-04-22) — the per-module evidence log backing the backend-qc-final FREEZE verdict; read when auditing which tests and runtime checks validated each V1 module | Phase 1 QC audit (10/10) for original 8 modules with module pass/fail matrix — dated 2026-04-22 |
| [docs/backend/archive/backend-v1-frozen.md](docs/backend/archive/backend-v1-frozen.md) | `ARCHIVE` | Formal V1 freeze certificate for the original 8-module backend — the freeze declaration anchoring backend-qc-final and backend-qc-report; read when verifying that V1 was formally frozen before Phase 2 expansion | Phase 1 freeze status record for original 8 modules — dated 2026-04-22; marks V1 as stable before Phase 2 expansion |
| [docs/backend/archive/backend-v1-hardened.md](docs/backend/archive/backend-v1-hardened.md) | `ARCHIVE` | Validation record confirming the original 8-module backend met the corrected QC rule set before freeze — the pre-freeze hardening certificate; read when verifying which checks ran before the V1 QC sign-off | Phase 1 hardening validation record — checks module catalog, activation, orchestration, tests, HTTP server for original 8 modules |
| [docs/backend/archive/backend-build-sequence.md](docs/backend/archive/backend-build-sequence.md) | `ARCHIVE` | Defines the documentation-first and module implementation sequence that governed V1 backend construction — retained as the architectural sequencing record explaining why docs preceded code and why built-but-inactive modules existed from day one | Original Phase 1 build sequence for 8 modules — documentation-first order, architecture setup, implementation sequence; not updated for Phase 2 |
| [docs/backend/archive/backend-implementation-gap-scan.md](docs/backend/archive/backend-implementation-gap-scan.md) | `ARCHIVE` | Point-in-time gap scan of V1 implementation against frozen backend docs — records which gaps were fixed and which P1 items remain open (repository factory, concrete providers); read when investigating unresolved persistence wiring | Phase 1 only gap scan for original 8 modules — all declared fixed; superseded by docs/ops/backend-gap-analysis-2026-05-16.md which covers all 18 |
| [docs/backend/archive/backend-schema-repository-alignment-report.md](docs/backend/archive/backend-schema-repository-alignment-report.md) | `ARCHIVE` | Schema/repository alignment report for the original 8-module backend (2026-05-06) — records the 5 systemic field-name mismatches found and fixed without a migration; the V1 Phase 1 alignment record | Phase 1 schema/repository alignment fix for original 8 modules — documents 5 field-name mismatches resolved 2026-05-06; superseded by backend-schema-repository-alignment.md |
| [docs/backend/archive/backend-domain-boundary-map.md](docs/backend/archive/backend-domain-boundary-map.md) | `ARCHIVE` | Compact domain boundary map created when the domain folder structure was introduced (2026-05-06) — the quick-reference compatibility mapping of all 8 legacy modules to 8 bounded contexts; superseded by backend-domain-boundaries.md | Original Phase 1 domain boundary map for 8 modules — fully superseded by backend-domain-boundaries.md *(archived 2026-05-17)* |
| [docs/backend/archive/backend-domain-boundaries-implementation-report.md](docs/backend/archive/backend-domain-boundaries-implementation-report.md) | `ARCHIVE` | Implementation record for the domain boundary restructuring (2026-05-06) — traces every domain folder, compatibility adapter, and shared core file created; read when auditing how legacy modules were wired into domain services | Original implementation record for the 8-domain bounded context layer — fully superseded by backend-domain-boundaries.md *(archived 2026-05-17)* |
| [docs/backend/archive/backend-schema-repository-alignment-phase2.md](docs/backend/archive/backend-schema-repository-alignment-phase2.md) | `ARCHIVE` | Schema/repository alignment audit for the 10 Phase 2 expansion modules (2026-05-16) — confirms all 10 repositories use the shared factory correctly with no deviations; the Phase 2 alignment record complementing the Phase 1 report | Original Phase 2 alignment audit for 10 expansion modules — fully superseded by backend-schema-repository-alignment.md *(archived 2026-05-17)* |

---

## docs/frontend/reference/ — Live Design System Rules

The frozen, active design system and content rules. These govern all UI development decisions.

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/frontend/reference/frontend-design-language.md](docs/frontend/reference/frontend-design-language.md) | `LIVE` | Defines and freezes the premium-minimal visual language governing all UI work — the governing document for visual tone, density, hierarchy, and anti-patterns; consult before any new screen or component work | Frozen design language spec — typography, colour palette, spacing scale, elevation, motion principles; renamed from PHASE_07_DESIGN_LANGUAGE.md to reflect active reference status |
| [docs/frontend/reference/frontend-design-system.md](docs/frontend/reference/frontend-design-system.md) | `LIVE` | Translates the design language into enforceable implementation rules for components, spacing, color, and typography — the implementation authority for the design language; consult before building or modifying any shared component | Frozen design system spec — component tokens, grid system, breakpoints, theming rules; renamed from PHASE_08_DESIGN_SYSTEM.md to reflect active reference status |
| [docs/frontend/reference/current-ui-baseline.md](docs/frontend/reference/current-ui-baseline.md) | `LIVE` | Authoritative snapshot of the current frontend baseline — overrides older visual assumptions; read at the start of any frontend session to understand what has been built and what the parent-page rules are | Current UI component inventory and screen count — baseline state snapshot for iterative design reference |
| [docs/frontend/reference/frontend-microcopy-rules.md](docs/frontend/reference/frontend-microcopy-rules.md) | `LIVE` | Defines how all UI text is written — the enforceable writing standard covering the statement→reason→action pattern, length rules, language rules, and action specificity; consult before writing or reviewing any UI copy | Microcopy rules — labels, empty states, error messages, CTA text standards across all screens |
| [docs/frontend/reference/frontend-backend-content-mapping.md](docs/frontend/reference/frontend-backend-content-mapping.md) | `LIVE` | Defines how each backend module's outputs map to frontend content layers — the translation contract ensuring raw backend data becomes interpreted decisions; consult before projecting any module output into UI screens | Maps each backend module's output fields to the specific UI elements that display them |
| [docs/frontend/reference/frontend-module-feature-mapping.md](docs/frontend/reference/frontend-module-feature-mapping.md) | `LIVE` | Converts all 18 backend modules into named commercial feature surfaces with commercial jobs, required screen blocks, and demo data requirements — the product feature authority; consult before implementing or updating any module screen | Maps all 18 backend modules to frontend feature surfaces — full commercial job, screen blocks, and demo data for all 18; Phase 2 expansion modules documented with planned feature surfaces *(backfilled 2026-05-17)* |

---

## docs/frontend/planning/ — Active Planning Docs

Live planning and capability mapping documents used to guide frontend build decisions.

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/frontend/planning/frontend-master-plan.md](docs/frontend/planning/frontend-master-plan.md) | `LIVE` | Top-level Flutter frontend build plan — defines product surface, 13-phase sequence, design direction, and dependency policy; the anchor document for the UI system; read at the start of any new frontend work stream | Master frontend plan — full screen list, implementation phases, feature priorities; product surface lists all 18 modules across MVP / gated / Phase 2 expansion / opt-in tiers *(backfilled 2026-05-17)* |
| [docs/frontend/planning/frontend-screen-archetypes.md](docs/frontend/planning/frontend-screen-archetypes.md) | `LIVE` | Defines the 8 reusable screen archetypes all module screens must compose — structural templates governing layout, behavior, content responsibilities, and anti-patterns; consult before building any new screen type | Screen archetype definitions — the 6 reusable screen patterns used across the app, with composition rules |
| [docs/frontend/planning/frontend-backend-capability-audit.md](docs/frontend/planning/frontend-backend-capability-audit.md) | `LIVE` | Deterministic audit of every implemented backend capability across all 18 modules — the authoritative source frontend features must trace back to; must be consulted before projecting any module capability into UI to avoid inventing non-existent features | Full capability audit for all 18 modules — 117 capabilities extracted from backend code (RA=15, CLI=9, KA=8, RT=7, CA=6, OL=5, CML=4, UWL=7, TSA=9, OPS=10, BI=7, ES=7, SIC=6, SFA=5, TA=6, SAR=8, AI=7, LS=7) *(extended 2026-05-19, T3-31)* |
| [docs/frontend/planning/frontend-capability-to-feature-workflow-map.md](docs/frontend/planning/frontend-capability-to-feature-workflow-map.md) | `LIVE` | Turns audited backend capabilities into deterministic frontend feature subpages, workflow steps, and outcomes for all 18 modules — the pre-implementation reference; must be updated after each capability audit and before any UI work begins | Subpage maps for all 18 modules — maps capability→screen→workflow→outcome; 2–5 subpage entries per module *(extended 2026-05-19, T3-31)* |
| [docs/frontend/planning/frontend-content-full-system.md](docs/frontend/planning/frontend-content-full-system.md) | `LIVE` | Applies the content system across all 18 module screens — defines every required content block with input, analysis, insight, explanation, evidence, impact, and action; the screen-level content specification preventing passive dashboards | Authoritative full content system — 18 modules (Phase 1 original 8 + Phase 2 10 new); content blocks for all modules with Input/Analysis/Insight/Explanation/Evidence/Impact/Action/NextStep *(extended 2026-05-19, T3-32)* |
| [docs/frontend/planning/frontend-phase-index.md](docs/frontend/planning/frontend-phase-index.md) | `LIVE` | Review and execution map for all 13 frontend work phases — the navigation index into all phase documents; read to locate the right phase doc before starting any phase-gated frontend work | Index of all 13 frontend design phases with status, deliverable summary, and completion date |

---

## docs/frontend/deliverables/ — Completed Phase Deliverables

Historical design phase outputs from phase-01 through phase-13. Frozen deliverables — source material for live reference docs. Do not update.

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/frontend/deliverables/phase-01-archetypes-and-mapping.md](docs/frontend/deliverables/phase-01-archetypes-and-mapping.md) | `ARCHIVE` | Phase 1 output — defines the 6 initial core screen archetypes and maps every module to its archetype before any styling or component work began; retained as the original structural decision record | Phase 1 deliverable — initial screen archetypes and module-to-screen mapping |
| [docs/frontend/deliverables/phase-02-behaviour-and-market-overlay.md](docs/frontend/deliverables/phase-02-behaviour-and-market-overlay.md) | `ARCHIVE` | Phase 2 output — defines per-archetype user intent, state logic, and market differentiation rules (data-to-insight, trust cues, SMB positioning) before visual implementation; retained as the behavioural anchor behind the current shared state model | Phase 2 deliverable — user behaviour research and market context overlay applied to design |
| [docs/frontend/deliverables/phase-03-market-overlay.md](docs/frontend/deliverables/phase-03-market-overlay.md) | `ARCHIVE` | Phase 3 output — applies market positioning rules from Play Store research to the frozen archetypes, defining trust cue requirements, actionability rules per screen, and anti-patterns for shallow tooling; the market-alignment record | Phase 3 deliverable — market positioning overlay applied to the design language |
| [docs/frontend/deliverables/phase-03-patterns-language-and-system.md](docs/frontend/deliverables/phase-03-patterns-language-and-system.md) | `ARCHIVE` | Phase 3 output — freezes 7 reusable UI patterns, visual language tokens, and design system rules (spacing, typography, color semantics, interaction states) before screen implementation; retained as the original pattern and token decisions record | Phase 3 supplemental — pattern language foundations and system primitives |
| [docs/frontend/deliverables/phase-04-implementation-blueprint.md](docs/frontend/deliverables/phase-04-implementation-blueprint.md) | `ARCHIVE` | Phase 4 output — translates the frozen UI system into a Flutter folder plan and lean implementation rules with MVP build order and validation targets; retained as the architecture-to-code translation record | Phase 4 deliverable — implementation blueprint for translating design decisions to code |
| [docs/frontend/deliverables/phase-04-inspiration-pattern-extraction.md](docs/frontend/deliverables/phase-04-inspiration-pattern-extraction.md) | `ARCHIVE` | Phase 4 output — extracts 6 structural patterns from the Design Inspiration image set and traces each to a named product pattern; retained as the record of how inspiration was governed rather than literally copied | Phase 4 supplemental — design patterns extracted from the inspiration library |
| [docs/frontend/deliverables/phase-04-inspiration-visual-audit.md](docs/frontend/deliverables/phase-04-inspiration-visual-audit.md) | `ARCHIVE` | Phase 4A output — direct observation audit of 8 inspiration reference images identifying 10 core premium visual traits and 5 frontend gaps; the document that triggered the premium-minimal light-first direction correction; retained as the visual direction decision record | Phase 4 supplemental — visual audit of inspiration images with pattern annotations |
| [docs/frontend/deliverables/phase-05-pattern-extraction-checklist.md](docs/frontend/deliverables/phase-05-pattern-extraction-checklist.md) | `ARCHIVE` | Phase 5 output — formalizes 12 extracted patterns into governed reusable units with purpose, structure, allowed variants, and anti-patterns; the pattern governance record preventing ad hoc component reuse | Phase 5 deliverable — checklist of all extracted design patterns with adoption status |
| [docs/frontend/deliverables/phase-12-iteration-passes.md](docs/frontend/deliverables/phase-12-iteration-passes.md) | `ARCHIVE` | Phase 12 output — defines the 6-pass refinement framework (structural → hierarchy → design language → design system → density → polish) with explicit rules and per-pass focus; governs all post-architecture UI refinement work | Phase 12 deliverable — structured iteration pass methodology and pass definitions |
| [docs/frontend/deliverables/phase-13-implementation-sequence.md](docs/frontend/deliverables/phase-13-implementation-sequence.md) | `ARCHIVE` | Phase 13 output — sets the required code build order (SVG icons → components → archetypes → product screens) and execution rules preventing drift into ad hoc screen work; the implementation sequencing gate | Phase 13 deliverable — ordered implementation sequence for the full frontend build |

---

## docs/frontend/archive/ — Archived Frontend Docs

Superseded or stub-only docs moved here during 2026-05-17 deduplication pass. Not updated.

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/frontend/archive/frontend-content-system.md](docs/frontend/archive/frontend-content-system.md) | `ARCHIVE` | Original content system defining the signal→insight→priority→action flow, per-archetype content contracts, and pattern-level content rules; superseded by frontend-content-full-system.md but retained as the conceptual foundation record | Base content system spec — fully subsumed by frontend-content-full-system.md *(archived 2026-05-17)* |
| [docs/frontend/archive/frontend-content-patterns-base.md](docs/frontend/archive/frontend-content-patterns-base.md) | `ARCHIVE` | Defines 4 system-native content patterns (Decision Insight, Reasoned Explanation, Executable Action, Decision Priority) with combination rules; superseded by frontend-content-full-system.md but retained as the pattern-level writing rules record | Base pattern rules — unique "Pattern Combination Rules" section migrated to frontend-content-full-system.md *(archived 2026-05-17)* |
| [docs/frontend/archive/frontend-insight-structure.md](docs/frontend/archive/frontend-insight-structure.md) | `ARCHIVE` | Standardizes the 5 required insight fields (title, explanation, evidence, impact, action) with usage rules, 5 insight formats, and module-specific guidance; superseded by frontend-content-full-system.md but retained as the insight writing rules record | Insight structure spec — unique sections migrated to frontend-content-full-system.md *(archived 2026-05-17)* |
| [docs/frontend/archive/phase-06-pattern-library.md](docs/frontend/archive/phase-06-pattern-library.md) | `ARCHIVE` | Phase 6 stub — establishes the required pattern library inventory and library rules before implementation in code; retained as the phase boundary record for pattern library work | Phase 6 stub — thin spec (42 lines); actual pattern library is in code under app/lib/presentation/widgets/ *(archived 2026-05-17)* |
| [docs/frontend/archive/phase-09-svg-icon-layer.md](docs/frontend/archive/phase-09-svg-icon-layer.md) | `ARCHIVE` | Phase 9 stub — defines icon layer scope, wrapper API, sizing tiers, and color behavior requirements before implementation; retained as the phase boundary record for icon layer work | Phase 9 stub — requirements spec only (28 lines); icon layer implemented in code; content covered by phase-10 *(archived 2026-05-17)* |
| [docs/frontend/archive/phase-10-component-system.md](docs/frontend/archive/phase-10-component-system.md) | `ARCHIVE` | Phase 10 stub — specifies 9 required component categories and design-system enforcement rules governing the component build; retained as the component boundary specification record before code implementation | Phase 10 stub — requirements spec only (31 lines); component system implemented in code; governance covered by phase-05 *(archived 2026-05-17)* |
| [docs/frontend/archive/phase-11-archetype-assembly.md](docs/frontend/archive/phase-11-archetype-assembly.md) | `ARCHIVE` | Phase 11 stub — defines assembly targets and rules for composing all prior phase outputs into 8 screen scaffolds; the assembly gate document before product screen refinement; retained as the assembly traceability record | Phase 11 stub — spec and closure notes only (45 lines); assembly covered by phase-01 + phase-04; closure notes are in iteration-pass-log *(archived 2026-05-17)* |

---

## docs/frontend/logs/ — Protocol Docs

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/frontend/logs/image-protocol.md](docs/frontend/logs/image-protocol.md) | `DECISION` | Defines the approved end-to-end process for sourcing, verifying, and presenting design inspiration images — the governing protocol preventing noisy screenshots from entering the review workflow; must be read at the start of any inspiration image session | Protocol for handling images in the frontend — naming conventions, compression rules, placeholder standards |

---

## App READMEs

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [app/README.md](app/README.md) | `LIVE` | Primary entry point for developers and stakeholders opening the Flutter app repository — provides product positioning, module structure, tech stack, design system summary, and Play Store build instructions | BLoC Flutter app README — canonical production app; setup, BLoC architecture overview, state management guide |

---

## docs/audit/ — Audit Support

Process docs, evidence logs, and the normalisation plan/log. Retained as the methodology and verification record for future re-audits.

| File | Status | Purpose | Description |
|------|--------|---------|-------------|
| [docs/audit/catalogue-audit-process.md](docs/audit/catalogue-audit-process.md) | `ARCHIVE` | Records the batch-by-batch methodology that governed the DOC_CATALOGUE Purpose audit — retained as the process authority; read if the audit ever needs to be re-run or extended for new docs | Audit process doc — column definitions (Purpose vs Description distinction), 9-batch plan with IDs/sections/status, per-batch step sequence, resume protocol for mid-session handoff; all 9 batches DONE 2026-05-23 |
| [docs/audit/catalogue-verification-log.md](docs/audit/catalogue-verification-log.md) | `LOG` | Durable evidence log proving every DOC_CATALOGUE Purpose statement was verified by reading the source file in full before verdict was recorded — survives session boundaries; the audit authority for the 88-entry verification | Verification log — batches 1–9 (entries 1–88); each row records file path, line count read, and VERIFIED/CORRECTED verdict; summary table 88/88 VERIFIED, 0 corrected, 0 pending; completed 2026-05-25 |

---

## Maintenance

When adding, moving, or deleting any `.md` file:
1. Add / update / remove the corresponding row in this catalogue
2. Update the corresponding entry in `scripts/catalogue-audit.json`
3. Update the total count in the header
4. **Purpose:** one sentence — WHY this file exists (its role and when to read it)
5. **Description:** one sentence — WHAT it contains (content summary)
6. Place new files in the correct section: **Ops Docs** for gap registers, build plans, runbooks, logs, market research; **Repo/Code Docs** for specs, contracts, decisions, and implementation records
