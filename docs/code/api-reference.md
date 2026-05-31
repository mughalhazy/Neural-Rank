# API Reference — Neural Rank

**Status:** LIVE | **Last updated:** 2026-05-30

Base URL: `http://localhost:10000/v1` (dev) | Render URL in `render.yaml` (prod)

All responses use the envelope: `{ ok: bool, data: any, error: any, meta: {} }`

---

## System Routes

| Method | Path | Auth | Description |
|---|---|---|---|
| `GET` | `/v1/health` | No | Server health, active module count, DB status |
| `GET` | `/v1/ready` | No | Readiness probe for Render |
| `GET` | `/v1/modules` | No | List all 18 modules with activation state |
| `GET` | `/v1/openapi.json` | No | OpenAPI 3.1 spec (machine-readable) |
| `GET` | `/v1/docs` | No | Swagger UI (human-readable) |
| `GET` | `/v1/metrics` | No | Prometheus metrics text |

---

## Module Run Routes

| Method | Path | Auth | Description |
|---|---|---|---|
| `POST` | `/v1/run/default` | No | Run all 17 active modules |
| `POST` | `/v1/run/activation-aware` | No | Run with per-module activation overrides |
| `POST` | `/v1/modules/:moduleKey/run` | No | Run a single module |

### Single module run — request body
```json
{
  "moduleInput": {
    "websiteUrl": "https://example.com",
    "keyword": "optional keyword"
  },
  "context": {}
}
```

### Single module run — response `data`
```json
{
  "analysisResult": {
    "analysisPayload": { ... }
  },
  "actionResult": {
    "insightsPayload": [ { "title": "...", "description": "...", "evidence": [...] } ],
    "actionsPayload":  [ { "title": "...", "description": "...", "effort": "...", "impact": "..." } ]
  },
  "insightResult": { "insightsPayload": [...] }
}
```

---

## Execution Routes (Recommendations & Tasks)

| Method | Path | Auth | Description |
|---|---|---|---|
| `GET` | `/v1/execution/recommendations` | No | List recommendations (filterable by status, sourceModuleKey) |
| `POST` | `/v1/execution/recommendations` | Required | Create a recommendation |
| `PATCH` | `/v1/execution/recommendations/:id/status` | Required | Update recommendation status |
| `POST` | `/v1/execution/recommendations/:id/tasks` | Required | Create task from recommendation |
| `GET` | `/v1/execution/tasks` | No | List tasks (filterable by status) |
| `GET` | `/v1/execution/tasks/:taskId` | No | Get single task |
| `PATCH` | `/v1/execution/tasks/:taskId/status` | Required | Update task status |
| `GET` | `/v1/execution/tasks/:taskId/history` | No | Task status history |
| `GET` | `/v1/execution/audit-logs` | No | Audit log (filterable by entityType, from) |

---

## Measurement Routes

| Method | Path | Auth | Description |
|---|---|---|---|
| `GET` | `/v1/measurement/metrics` | No | List metric sources |
| `POST` | `/v1/measurement/snapshots` | Required | Record baseline or post-change snapshot |
| `POST` | `/v1/measurement/attributions` | Required | Record attribution link |
| `GET` | `/v1/measurement/attributions/:id` | No | Get measurement summary |

---

## Domain Service Routes

| Method | Path | Auth | Description |
|---|---|---|---|
| `POST` | `/v1/technical-operations/audit` | Required | Run technical SEO audit via domain service |
| `POST` | `/v1/search-intelligence/classify` | Required | Classify search intent |
| `POST` | `/v1/search-intelligence/analyze` | Required | Analyze a search query |
| `GET` | `/v1/business-intelligence/profiles` | No | List business profiles |
| `POST` | `/v1/business-intelligence/profiles` | Required | Create business profile |

---

## Auth

Auth is optional for read routes. Required routes expect:
- Header: `X-Neural-Rank-Actor: <actor-id>`
- Header: `Authorization: Bearer <jwt>` (optional, not enforced in free tier)

---

## Rate Limiting

60 requests/minute per IP. Mutation routes: additional 30/min per actor. Headers returned: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`.

---

## Pagination

Supported on list routes: `?limit=20&cursor=<cursor>`. Response includes `nextCursor` when more results exist.
