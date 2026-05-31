# SYSTEM_SNAPSHOT — Neural Rank

**Last updated:** 2026-05-31 (local adapters complete) | Read this first at the start of every session.

---

## Project State

| Item | State |
|---|---|
| Backend | Running — port 10000, 17/18 modules active |
| Dashboard | Running — port 3173 (Vite dev server) |
| Database | Not configured (Supabase creds not set — in-memory fallback active) |
| Deployment | Render free tier (backend only) — dashboard is owner-local |
| Last commit | `5ca2c4f` — fix+feat: full adapter hardening — 16/18 modules now concrete |
| Uncommitted changes | Large — 17 module files + dashboard files modified; 2 new adapters + 3 updated adapters + registry change uncommitted |
| Adapter coverage | **18/18 modules concrete** — all 17 active modules now run without external API credentials |

---

## Module Status

| Status | Modules |
|---|---|
| Active (17) | review_analysis, content_listing_insights, keyword_analysis, rank_tracking, competitor_analysis, serp_feature_analyzer, search_intent_classifier, topical_authority, technical_seo_audit, on_page_seo_scorer, backlink_intelligence, eeat_signals, site_architecture, optimization_layer, creative_messaging_layer, analytics_integration, unified_workflow_layer |
| Inactive (1) | local_seo — requires Google Business Profile API |
| Free (no API key required) | All 17 active modules — every module now has a local HTML-based adapter; `local_seo` inactive pending Google Business Profile API |
| Local estimate markers | Modules that previously needed API credentials now return `_meta.source: "local_estimate"` when running without credentials |

---

## Dashboard State

| Item | Detail |
|---|---|
| Stack | React 18 + Vite 4 + React Router 6 |
| Port | 3173, proxies `/v1/*` to backend |
| Layout | `AppLayout.jsx` (new) — wraps all pages |
| Theme | `ThemeContext.jsx` (new) — light/dark; `tokens.css` design tokens |

### NR Component Library — `dashboard/src/components/nr/` (16 components, UNTRACKED)

| Component | Purpose |
|---|---|
| `NrSidebar` | App sidebar with logo + nav groups |
| `NrStatCard` | KPI tile — value, label, trend delta |
| `NrScoreRing` | Circular score indicator |
| `NrProgressBar` | Labelled progress bar |
| `NrChartCard` | Chart wrapper card |
| `NrTrendDelta` | Up/down delta badge |
| `NrStatusBadge` | Status pill (active/inactive/error) |
| `NrDataTable` | Sortable data table |
| `NrModuleCard` | Module grid card — name, status, run CTA |
| `NrRunForm` | Module run form — URL input + submit |
| `NrEmptyState` | Empty/loading state placeholder |
| `NrAlertBanner` | Info/warn/error alert strip |
| `NrLegendGroup` | Chart legend row |
| `NrDropdownMenu` | Dropdown menu |
| `NrTabs` | Tab switcher |
| `NrBreadcrumb` | Page breadcrumb |

### Pages

| File | Status | Purpose |
|---|---|---|
| `src/pages/Overview.jsx` | UNTRACKED | Dashboard home — health, KPI cards, module grid |
| `src/pages/ModulesList.jsx` | UNTRACKED | Full module list with status + run links |
| `src/pages/ModulePage.jsx` | Modified | Run form + tabbed result view |
| `src/components/analysis/ModuleAnalysis.jsx` | UNTRACKED | Per-module analysis result renderer |
| `src/components/ResultRenderer.jsx` | Modified | Main result renderer — 727 lines |

---

## Fila Integration State

| Item | Detail |
|---|---|
| Source | `dashboard/fila-dash-extracted/fila/` — 195 HTML pages, Bootstrap 5 + ApexCharts |
| Preview server | `dashboard/fila-dash-extracted/serve.cjs` — zero-dep, port 9174 |
| Mapping | **Complete** — full 18-module × 5-page suite table (see below) |
| Phase 1 | **Pending approval** — asset copy to `dashboard/public/fila/`, page registry, first JSX conversion |

### Full Page Suite Mapping (approved in last session)

| Module | Dashboard | List/Data View | Detail View | Reviews/Suggestions | Report/Actions |
|---|---|---|---|---|---|
| DashboardHome | `index.html` | `notifications.html` | — | — | `reports.html` |
| analytics_integration | `analytics.html` | `data-table.html` | `user-profile.html` | `reviews.html` | `reports.html` |
| rank_tracking | `finance.html` | `data-table.html` | `timeline.html` | — | `reports.html` |
| keyword_analysis | `data-table.html` | `kanban-board.html` | `product-details.html` | `testimonials.html` | `reports.html` |
| competitor_analysis | `crm.html` | `contacts-crm.html` | `customer-details.html` | `reviews.html` | `reports.html` |
| serp_feature_analyzer | `marketing.html` | `products-list.html` | `product-details.html` | — | `reports.html` |
| search_intent_classifier | `kanban-board.html` | `data-table.html` | `ticket-details.html` | `testimonials.html` | `reports.html` |
| topical_authority | `lms.html` | `all-courses.html` | `course-details.html` | `reviews.html` | `reports.html` |
| technical_seo_audit | `hospital.html` | `tickets.html` | `ticket-details.html` | — | `reports.html` |
| on_page_seo_scorer | `project-overview.html` | `projects-list.html` | `project-overview.html` | `testimonials.html` | `reports.html` |
| backlink_intelligence | `customers-crm.html` | `contacts.html` | `customer-details.html` | — | `reports.html` |
| eeat_signals | `profile.html` | `users-list.html` | `my-profile.html` | `reviews.html` | `reports.html` |
| site_architecture | `project-management.html` | `projects-list.html` | `project-overview.html` | — | `reports.html` |
| optimization_layer | `reports.html` | `to-do-list.html` | `ticket-details.html` | `testimonials.html` | `timeline.html` |
| creative_messaging_layer | `marketing.html` | `products-list.html` | `product-details.html` | `testimonials.html` | `reports.html` |
| review_analysis | `reviews.html` | `testimonials.html` | `customer-details.html` | `chat.html` | `reports.html` |
| content_listing_insights | `courses-list.html` | `all-courses.html` | `course-details.html` | `reviews.html` | `reports.html` |
| unified_workflow_layer | `hr-management.html` | `to-do-list.html` | `kanban-board-project.html` | `notifications.html` | `reports.html` |

28 unique Fila pages consumed; ~38 in reserve.

---

## Untracked Files (not yet committed)

| Path | Notes |
|---|---|
| `dashboard/src/components/nr/` | 16-component NR library |
| `dashboard/src/components/analysis/ModuleAnalysis.jsx` | Module analysis renderer |
| `dashboard/src/pages/Overview.jsx` | Dashboard home page |
| `dashboard/src/pages/ModulesList.jsx` | Module list page |
| `dashboard/src/layouts/AppLayout.jsx` | App shell layout |
| `dashboard/src/context/ThemeContext.jsx` | Theme context |
| `dashboard/src/styles/tokens.css` | Design tokens |
| `dashboard/tailwind.config.cjs` | Tailwind config |
| `dashboard/postcss.config.cjs` | PostCSS config |
| `dashboard/components.json` | Component registry |
| `dashboard/fila-dash-extracted/` | Fila source (195 pages, assets) |
| `dashboard/SYSTEMATIC UI FRAMEWORK.md` | UI framework design doc |
| `backend/src/core/actionMetrics.js` | Action metrics utility |
| `backend/src/core/anomalyDetector.js` | Anomaly detector |
| `backend/src/core/confidenceScore.js` | Confidence scoring |
| `docs/code/` | 7 code-verified reference docs |
| `docs/upgrade/` | Upgrade specs |
| `upgrade-plan.md` | Upgrade plan |
| `CODEX_HANDOFF.md` | Session handoff doc |
| `website/` | Website directory |
| `*.jpg`, `*.png` | Screenshots + test images |
| `snap*.mjs`, `*.log` | Dev utilities (ephemeral) |

---

## Doc Status

| Section | State |
|---|---|
| Code docs (`docs/code/`) | NEW (untracked) — 7 docs: architecture, backend-modules, api-reference, dashboard-components, adapters, env-vars, data-flow |
| Backend reference (`docs/backend/reference/`) | LIVE — 9 docs + OPENAPI.yaml |
| ADRs (`docs/backend/decisions/`) | LIVE — 5 decisions |
| Upgrade specs (`docs/upgrade/`) | NEW (untracked) — 6 specs |
| Ops (`docs/ops/`) | Mixed — 8 LIVE, 9 ARCHIVE |
| Frontend (`docs/frontend/`) | Mixed — 6 LIVE reference docs, rest ARCHIVE |
| `DOC_CATALOGUE.md` | Modified — needs update for new docs |

---

## Key File Index

| File | Purpose |
|---|---|
| `backend/src/server.js` | Backend entry — all 27 routes |
| `backend/src/index.js` | Module catalog and orchestration |
| `backend/src/modules/*/analysis.js` | Per-module analysis logic |
| `backend/src/modules/*/actions.js` | Per-module insights + actions |
| `backend/src/integrations/adapters/` | 17 data adapters |
| `dashboard/src/components/nr/index.js` | NR component library barrel |
| `dashboard/src/layouts/AppLayout.jsx` | App layout shell |
| `dashboard/src/pages/Overview.jsx` | Dashboard home |
| `dashboard/src/pages/ModulesList.jsx` | Module list |
| `dashboard/src/components/ResultRenderer.jsx` | Main result renderer — 727 lines |
| `dashboard/src/api.js` | API client — unwraps envelope |
| `dashboard/src/moduleConfig.js` | Module metadata |
| `dashboard/fila-dash-extracted/serve.cjs` | Fila preview server — port 9174 |
| `DOC_CATALOGUE.md` | Index of all docs |

---

## Pending Work

| Priority | Item |
|---|---|
| P0 | **Commit all uncommitted + untracked changes** — large set including 16 NR components, 3 new pages, Fila extraction, 7 backend core files, docs |
| P1 | **Fila Phase 1** — asset copy to `dashboard/public/fila/`, page registry JSON, first JSX conversion (DashboardHome → `index.html`) |
| P1 | Visual verification — run dashboard + backend, test free modules in browser |
| P2 | Supabase credentials in Render dashboard (in-memory fallback active) |
| P2 | Owner key rotation — SUPABASE_ANON_KEY |
| P3 | T2-17 owner action — UptimeRobot monitor |
| P3 | T2-23 owner action — SERP_PROVIDER + SERP_API_KEY in Render |
