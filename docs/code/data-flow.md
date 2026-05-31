# Data Flow — Neural Rank

**Status:** LIVE | **Last updated:** 2026-05-30

End-to-end flow from user input to rendered results.

---

## Single Module Run

```
User (dashboard)
  │  enters URL + optional keyword
  │  clicks "Run"
  ▼
ModulePage.jsx → api.runModule(key, { websiteUrl, keyword }, {})
  │  POST /v1/modules/:key/run
  │  body: { moduleInput: { websiteUrl, keyword }, context: {} }
  ▼
server.js → handleSingleModuleRun()
  │  validates body
  │  looks up module service
  ▼
modules/<name>/index.js → service.run(moduleInput, context)
  │
  ├─ analysis.js → adapter.collect(input) → fetch HTML / call API
  │                 produces analysisPayload
  │
  └─ actions.js  → reads analysisPayload
                   produces insightsPayload + actionsPayload
  ▼
server.js → sendEnvelope(200, { ok: true, data: result })
  │  data = { analysisResult, actionResult, insightResult }
  ▼
api.js → apiFetch() → returns json.data
  │  (envelope is unwrapped — caller gets data directly)
  ▼
ModulePage.jsx → sets result state
  ▼
ResultRenderer.jsx → normalizeResult(result)
  │  extracts: overallScore, dimScores, pageResults,
  │            insights, actions, keywords, competitors
  ▼
Renders: score ring, dimension bars, page cards,
         insight cards, action items
```

---

## normalizeResult() — key mapping

`ResultRenderer.jsx:normalizeResult()` handles structural differences between modules. `ap` = `result.analysisResult?.analysisPayload`.

| Field path (with fallbacks) | Extracted as |
|---|---|
| `result.analysisResult?.analysisPayload` | `ap` — base payload object |
| `result.actionResult.insightsPayload` \|\| `result.insightResult.insightsPayload` \|\| `result.insights` | `insights` array |
| `result.actionResult.actionsPayload` \|\| `result.actions` | `actions` array |
| `ap.pageResults` \|\| `ap.pages` \|\| `result.pages` | `pageResults` — on_page_seo_scorer |
| Any `ap.*` key matching `overall*score` or `siteAverageScore` | `overallScore.value` |
| Any `ap.*` key containing `score` or `rate` (not overall) | `dimScores[]` |
| `ap.keywords` \|\| `result.keywords` | `keywords[]` |
| `ap.competitors` \|\| `result.competitors` | `competitors[]` |
| `ap.sections` \|\| `result.sections` | `sections[]` |
| `ap.targetTopics` \|\| `result.targetTopics` | `targetTopics[]` |
| `ap.trustSignals` (array or `{key:bool}` object) | `trustSignals[]` |

---

## Batch Run (Run All)

```
RunAll.jsx → api.runDefault({})
  │  POST /v1/run/default
  │  body: { moduleInputs: {}, context: {} }
  ▼
server.js → runDefaultBackendFlow()
  │  runs all 17 active modules in sequence
  │  returns array of per-module results
  ▼
RunAll.jsx → renders per-module status + summary
```

---

## Persistence Flow (when DB is configured)

```
module service.run()
  │  produces result
  ▼
repository.js → resolveRepository(context)
  │  if context.query present → PostgresRepository
  │  else → InMemoryRepository
  ▼
records stored in Supabase table: <module>_records
```

If `DATABASE_URL` is not set, `probeDb()` returns `not_configured` and all data is in-memory only.

---

## Error Flow

```
Any layer throws Error
  ▼
server.js → handleRequestError()
  │  normalizeError() maps to HTTP status + error code
  │  logs to stdout (JSON)
  │  if 5xx → reportError() for tracking
  ▼
sendEnvelope(statusCode, { ok: false, error: { code, message } })
  ▼
api.js → apiFetch() → throws Error(msg) — caught by ModulePage
  ▼
ModulePage.jsx → sets error state → NrAlertBanner renders message
```
