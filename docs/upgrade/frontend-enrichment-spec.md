# Frontend Enrichment — Specification

**Last updated:** 2026-05-27
**Anchor:** [upgrade-plan.md](../../upgrade-plan.md) — Phases 1.3, 2.3, 3.4
**File to modify:** `dashboard/src/components/ResultRenderer.jsx`

This document specifies all UI changes required in `ResultRenderer.jsx` for the interpretation and actionability upgrade. Three areas change: (1) ActionCard gains effort + impact + current/target value display; (2) Analysis section header gains a confidence chip; (3) A new `UnifiedWorkflowAnalysis` renderer is added for conflict and convergence output.

No new components are introduced outside `ResultRenderer.jsx`. All changes are additions to existing component functions or new functions added in the same file.

---

## 1. ActionCard enrichment (Phase 1.3.1)

**Current shape** of `ActionCard` renders: title, description, severity chip, priority chip.

**New shape** adds three new rows below description when the fields are present:

```
┌─────────────────────────────────────────────────────────────┐
│ ● [SEVERITY] [PRIORITY]                              ▼/▲   │
│                                                             │
│  Title of the action                                        │
│  Description of what to do.                                 │
│                                                             │
│  Current → Target                                           │
│  [current value text]  →  [target value text]               │
│                                                             │
│  ⏱ 15 min         📈 +5–20% CTR                            │
└─────────────────────────────────────────────────────────────┘
```

### Current → Target row

- Only rendered when both `action.currentValue` and `action.targetValue` are non-null
- Label: `"Current"` → arrow → `"Target"` (using `→` character, not an SVG)
- Current value: regular text, `var(--text-2)` colour
- Target value: bold, `var(--text-1)` colour

```jsx
{(action.currentValue || action.targetValue) && (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, padding: '8px 12px', background: 'var(--surface-2)', borderRadius: 'var(--radius-sm)', fontSize: 12 }}>
    <div style={{ flex: 1 }}>
      <span style={{ color: 'var(--text-3)', marginRight: 4 }}>Current:</span>
      <span style={{ color: 'var(--text-2)' }}>{action.currentValue ?? '—'}</span>
    </div>
    <span style={{ color: 'var(--text-3)', fontSize: 14 }}>→</span>
    <div style={{ flex: 1 }}>
      <span style={{ color: 'var(--text-3)', marginRight: 4 }}>Target:</span>
      <span style={{ color: 'var(--text-1)', fontWeight: 600 }}>{action.targetValue ?? '—'}</span>
    </div>
  </div>
)}
```

### Effort + Impact chip row

- Only rendered when `action.effortLabel` or `action.typicalImpact` is present
- Rendered as two inline chips on the same row
- Effort chip: amber background `#fffbeb`, text `#92400e`, icon `⏱`
- Impact chip: green background `#f0fdf4`, text `#166534`, icon `📈`

```jsx
{(action.effortLabel || action.typicalImpact) && (
  <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
    {action.effortLabel && (
      <span style={{ fontSize: 11, fontWeight: 600, background: '#fffbeb', color: '#92400e', border: '1px solid #fcd34d', borderRadius: 20, padding: '3px 10px' }}>
        ⏱ {action.effortLabel}
      </span>
    )}
    {action.typicalImpact && (
      <span style={{ fontSize: 11, fontWeight: 600, background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', borderRadius: 20, padding: '3px 10px' }}>
        📈 {action.typicalImpact}
      </span>
    )}
  </div>
)}
```

### Placement within ActionCard

Insert the two new blocks after the description paragraph and before the expanded evidence section. Do not change any existing rendering logic — append only.

---

## 2. Confidence chip (Phase 2.3.1)

**Where:** Inside the `<Section>` title row for the Analysis section only (not Insights or Actions sections).

The confidence chip is rendered inside the `Section` button, between the title text and the count/chevron.

**Chip design:**

| Label | Background | Text colour | Dot colour | Tooltip |
|---|---|---|---|---|
| `High` | `#f0fdf4` | `#166534` | `#16a34a` | `confidence.detail` |
| `Medium` | `#fffbeb` | `#92400e` | `#d97706` | `confidence.detail` |
| `Low` | `#fef2f2` | `#991b1b` | `#dc2626` | `confidence.detail` |

```jsx
function ConfidenceChip({ confidence }) {
  if (!confidence) return null;
  const map = {
    High:   { bg: '#f0fdf4', text: '#166534', dot: '#16a34a' },
    Medium: { bg: '#fffbeb', text: '#92400e', dot: '#d97706' },
    Low:    { bg: '#fef2f2', text: '#991b1b', dot: '#dc2626' },
  };
  const { bg, text, dot } = map[confidence.label] || map.Low;
  return (
    <span
      title={confidence.detail}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: bg, color: text, border: `1px solid ${dot}30`, borderRadius: 20, padding: '2px 8px', fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap' }}
    >
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: dot }} />
      {confidence.label} confidence
    </span>
  );
}
```

**Integration into the Analysis section:**

The confidence chip is passed as a prop to the Analysis `<Section>`. The `Section` component already accepts `title`, `icon`, `count`, `accent`, `open`, `children`. Add a `badge` prop:

```jsx
// In Section component:
function Section({ title, icon, count, accent, open: initOpen = true, badge, children }) {
  // ...existing logic...
  return (
    <div ...>
      <button ...>
        {icon && <span>{icon}</span>}
        <span style={{ flex: 1, ... }}>{title}</span>
        {badge}  {/* ← new: renders ConfidenceChip or any node */}
        {count !== undefined && <span ...>{count}</span>}
        <span ...>{open ? '▲' : '▼'}</span>
      </button>
      ...
    </div>
  );
}

// In ResultRenderer main render:
{analysisPayload && (
  <Section
    title="Analysis"
    icon="📊"
    accent="#2563eb"
    badge={<ConfidenceChip confidence={analysisPayload.confidence} />}
  >
    {renderAnalysis()}
  </Section>
)}
```

---

## 3. UnifiedWorkflowAnalysis renderer (Phase 3.4.1)

**When used:** Added to `ANALYSIS_RENDERERS` dispatch table for the key `unified_workflow_layer`.

**Data source:** `analysisPayload` from `unified-workflow-layer/analysis.js` — specifically the `conflicts`, `convergentSignals`, `topIssues`, and `severitySummary` fields added in Phase 3.

### Layout

```
┌─ Severity Summary ──────────────────────────────────────────┐
│  [N critical]  [N medium]  [N low]                          │
└─────────────────────────────────────────────────────────────┘

┌─ Signals Converging (red border if any) ────────────────────┐
│  3 modules agree: Thin content is your top priority          │
│  Flagged by: Content Insights · Topical Authority · Optimization│
└─────────────────────────────────────────────────────────────┘

┌─ Conflicting Signals (amber border if any) ─────────────────┐
│  Content volume vs. site quality                             │
│  optimization_layer says add more content;                   │
│  site_architecture flags too many thin pages.               │
│  Recommendation: Build deeper pages, not more pages.        │
└─────────────────────────────────────────────────────────────┘

┌─ Top Issues ────────────────────────────────────────────────┐
│  ● [HIGH]  Thin content depth — content_listing_insights    │
│  ● [HIGH]  Missing trust signals — eeat_signals             │
│  ● [MEDIUM] Intent misalignment — search_intent_classifier  │
└─────────────────────────────────────────────────────────────┘
```

### Convergent signals box

- Only rendered if `convergentSignals.length > 0`
- Red left border (`#dc2626`), red background `#fef2f2`
- Heading: `"Confirmed Priority Signals"` with count badge
- Per signal: issue text + "Flagged by: [module1] · [module2]" in smaller text

### Conflicts box

- Only rendered if `conflicts.length > 0`
- Amber left border (`#d97706`), amber background `#fffbeb`
- Heading: `"Conflicting Signals — Review Before Acting"` with count badge
- Per conflict: description + recommendation

### Top issues list

- Always rendered if `topIssues.length > 0`
- Plain list — no accordion (these are already summaries)
- Each row: severity chip + finding text + module name in muted text

### `SeveritySummaryBar` subcomponent

```jsx
function SeveritySummaryBar({ severitySummary = {} }) {
  const { critical = 0, medium = 0, low = 0 } = severitySummary;
  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
      {critical > 0 && (
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 'var(--radius-sm)', padding: '10px 16px', textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#dc2626' }}>{critical}</div>
          <div style={{ fontSize: 11, color: '#dc2626' }}>Critical / High</div>
        </div>
      )}
      {medium > 0 && (
        <div style={{ background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: 'var(--radius-sm)', padding: '10px 16px', textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#d97706' }}>{medium}</div>
          <div style={{ fontSize: 11, color: '#d97706' }}>Medium</div>
        </div>
      )}
      {low > 0 && (
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 'var(--radius-sm)', padding: '10px 16px', textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#16a34a' }}>{low}</div>
          <div style={{ fontSize: 11, color: '#16a34a' }}>Low</div>
        </div>
      )}
    </div>
  );
}
```

---

## Existing component change summary

| Component | Change type | Detail |
|---|---|---|
| `ActionCard` | Addition | Current→Target row + Effort+Impact chip row (append only, no removal) |
| `Section` | Addition | New optional `badge` prop inserted before count and chevron |
| `ANALYSIS_RENDERERS` | Addition | `unified_workflow_layer` key added |
| New: `ConfidenceChip` | New function | Renders High/Medium/Low chip with tooltip |
| New: `UnifiedWorkflowAnalysis` | New function | Renders convergence, conflict, and top-issues blocks |
| New: `SeveritySummaryBar` | New function | Renders the three severity stat boxes |

**No existing rendering logic is modified or removed.**
