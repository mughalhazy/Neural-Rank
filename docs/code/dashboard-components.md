# Dashboard Components — Neural Rank

**Status:** LIVE | **Last updated:** 2026-05-30

React 18 + Vite 4 dashboard at `dashboard/src/`. Owner-only tool — not publicly deployed.

---

## Router (App.jsx)

React Router 6. All routes are children of `Shell` (which provides sidebar + topbar layout via `<Outlet>`).

| File | Route | What it renders |
|---|---|---|
| `pages/DashboardHome.jsx` | `/` | Command-center home: top-action hero, health KPI cards, cross-module summary, priority stack, all-modules grid |
| `pages/ModulePage.jsx` | `/modules/:moduleKey` | Run form (URL + keyword inputs) + tabbed result view |
| `pages/RunAll.jsx` | `/run` | Batch run all active modules — shows per-module status |
| `pages/Settings.jsx` | `/settings` | Module activation state + env var hints per module |

`*` → redirects to `/`.

**Orphaned files (exist but not in router):** `pages/Overview.jsx`, `pages/ModulesList.jsx`

---

## Shell (`components/Shell.jsx`)

Top-level layout. Wraps all routed pages via React Router `<Outlet>`.

**Left sidebar:**
- NeuralRank logo/brand link (→ `/`)
- Top nav group: Dashboard (→ `/`), Run All Modules (→ `/run`)
- One nav group per `MODULE_GROUP` — each module is a `NavLink` to `/modules/:key`
- Bottom System group: Settings (→ `/settings`)

**Top bar:**
- Dynamic page title (derived from current pathname + module name lookup)
- Backend status dot: `ok` / `degraded` / `checking` / `offline`
- Active module count (from health API)
- Offline hint: shows `node backend/src/server.js` when backend is unreachable

**Offline banner:** full-width red bar with start command — shown when backend is offline, clears automatically when backend comes back.

**Health polling:** calls `api.health()` every 15 seconds. Passes `{ health, checking, backendOnline }` to child pages via outlet context.

---

## Core Component: ResultRenderer (`components/ResultRenderer.jsx`)

727 lines. Renders any module's result. Called from `ModulePage`.

### Render order
1. Status pills — score band, enum fields
2. Score panel — overall score ring + dimension bars + stat cells
3. Analysis summary — auto-generated plain-English from payload
4. Trust panel — trust signals if present
5. Key findings — insight cards (expandable with evidence)
6. Page-by-page breakdown — `PageCard` per page (on-page scorer only)
7. Action plan — action items with effort/impact dots, expandable how-to
8. Keywords / Competitors / Target Topics / Content Sections grids
9. Raw JSON fallback — shown only if no structured data detected

### Internal sub-components

| Component | Purpose |
|---|---|
| `ScoreRing` | SVG ring, animated stroke, colour-coded by score (green ≥70 / amber ≥40 / red <40) |
| `ScoreBar` | Full-width labelled progress bar for dimension scores |
| `DimBar` | Compact mini-bar for on-page scorer dimension scores (raw score / max) |
| `DotIndicator` | Row of filled/empty dots — used for effort and impact in actions |
| `PageCard` | Per-page collapsible card: score ring, dimension mini-bars, issues list with severity |
| `InsightCard` | Expandable finding: title, body, priority badge, evidence data points |
| `ActionItem` | Numbered action: priority badge, effort/impact dots, expandable how-to paragraph |
| `AnalysisSummary` | Auto-generated summary paragraph from score + dim data |
| `ScorePanel` | Wraps ScoreRing + ScoreBar grid + stat cells |
| `TrustPanel` | Trust signal pills (green ✓ / red ✗) |
| `SectionHead` | Section title with count badge and optional subtitle |
| `Tag` | Inline `key: value` label chip used in keyword/competitor rows |

---

## API Client (`src/api.js`)

All backend calls go through here. `apiFetch()` unwraps the response envelope — callers receive `json.data` directly. 30s timeout via `AbortController`.

| Method | What it calls |
|---|---|
| `api.health()` | `GET /v1/health` |
| `api.modules()` | `GET /v1/modules` |
| `api.runModule(key, input, ctx)` | `POST /v1/modules/:key/run` |
| `api.runDefault(ctx)` | `POST /v1/run/default` |
| `api.runActivationAware(ctx, overrides)` | `POST /v1/run/activation-aware` |
| `api.recommendations(filters)` | `GET /v1/execution/recommendations` |
| `api.tasks(filters)` | `GET /v1/execution/tasks` |
| `api.metrics()` | `GET /v1/measurement/metrics` |

---

## Module Config (`src/moduleConfig.js`)

Single source of truth for dashboard module metadata.

- `MODULE_GROUPS` — 6 groups, 18 modules with key/name/icon/desc
- `ALL_MODULES` — flat array of all 18 modules
- `KEYWORD_MODULES` — 6 modules that benefit from keyword input
- `STUB_MODULES` — 4 modules with limited live data (Set, used for badge display)
- `MODULE_ENV_HINTS` — 8 modules with credential requirements shown in Settings
- `findModule(key)` — lookup by module key
