# actionMetrics.js — Specification

**Last updated:** 2026-05-27
**Anchor:** [upgrade-plan.md](../../upgrade-plan.md) — Phase 1.1
**File to create:** `backend/src/core/actionMetrics.js`

This document is the authoritative specification for the `actionMetrics` core utility. It defines the complete effort and impact lookup tables and the `enrichAction()` API that all 16 module `actions.js` files must call.

---

## Purpose

Centralises all effort estimation and impact quantification logic so that:
- No module hardcodes its own effort or impact values
- The lookup tables can be updated in one place without touching 16 files
- The frontend always receives a consistent shape regardless of which module generated the action

Consumed by: all 16 active module `actions.js` files via `enrichAction()`.

---

## API

### `getEffort(actionType: string) → { label: string, minutes: number | null }`

Returns the effort entry for the given action type. Falls back to `default` if the type is not in the table.

```js
getEffort('fix_title_tag')
// → { label: '15 min', minutes: 15 }

getEffort('unknown_action')
// → { label: 'Varies', minutes: null }
```

### `getImpact(actionType: string) → { label: string, range: [number, number] | null, unit: string | null }`

Returns the impact entry for the given action type. Falls back to `default` if the type is not in the table.

```js
getImpact('fix_title_tag')
// → { label: '+5–20% CTR', range: [5, 20], unit: 'CTR %' }

getImpact('add_eeat_signals')
// → { label: 'Trust boost · indirect ranking', range: null, unit: 'trust' }
```

### `enrichAction(actionObj: object) → object`

Merges effort and impact fields into the action object. Does not mutate the input — returns a new object. Does not overwrite `currentValue` or `targetValue` (those are set by the module before calling this function).

```js
enrichAction({
  type: 'fix_title_tag',
  title: 'Optimise page title',
  currentValue: 'Title: 23 chars',
  targetValue: '50–60 chars',
  // ...other fields
})
// → {
//   type: 'fix_title_tag',
//   title: 'Optimise page title',
//   currentValue: 'Title: 23 chars',
//   targetValue: '50–60 chars',
//   effortLabel: '15 min',
//   effortMinutes: 15,
//   typicalImpact: '+5–20% CTR',
//   impactRange: [5, 20],
//   impactUnit: 'CTR %',
//   // ...other fields preserved
// }
```

---

## Effort lookup table

Key: action `type` string (snake_case). All keys are lowercase.

| Action type | `label` | `minutes` |
|---|---|---|
| `fix_title_tag` | `15 min` | `15` |
| `fix_meta_description` | `15 min` | `15` |
| `add_h1` | `10 min` | `10` |
| `fix_h1` | `10 min` | `10` |
| `add_image_alt` | `20 min` | `20` |
| `add_schema_markup` | `1–2 hrs` | `90` |
| `fix_redirect_chain` | `30 min` | `30` |
| `keyword_targeting_adjustment` | `30 min` | `30` |
| `improve_internal_linking` | `1–2 hrs` | `90` |
| `fix_orphan_pages` | `1–2 hrs` | `90` |
| `realign_content_intent` | `2–4 hrs` | `180` |
| `rewrite_content_section` | `2–4 hrs` | `180` |
| `improve_readability` | `1–3 hrs` | `120` |
| `add_eeat_signals` | `2–4 hrs` | `180` |
| `add_author_bio` | `1 hr` | `60` |
| `add_about_page` | `2–4 hrs` | `180` |
| `add_contact_page` | `1–2 hrs` | `90` |
| `optimise_for_featured_snippet` | `1–2 hrs` | `90` |
| `fix_core_web_vitals` | `4–8 hrs` | `360` |
| `fix_site_architecture` | `1–2 days` | `960` |
| `build_topic_cluster` | `1–2 days` | `960` |
| `create_pillar_page` | `1–2 days` | `960` |
| `acquire_backlinks` | `1+ week` | `2400` |
| `update_analytics_tracking` | `1–2 hrs` | `90` |
| `default` | `Varies` | `null` |

---

## Impact lookup table

Key: action `type` string (snake_case). All keys are lowercase.

| Action type | `label` | `range` | `unit` |
|---|---|---|---|
| `fix_title_tag` | `+5–20% CTR` | `[5, 20]` | `CTR %` |
| `fix_meta_description` | `+3–10% CTR` | `[3, 10]` | `CTR %` |
| `add_h1` | `+2–5% relevance score` | `[2, 5]` | `relevance %` |
| `fix_h1` | `+2–5% relevance score` | `[2, 5]` | `relevance %` |
| `add_image_alt` | `+accessibility & indexing` | `null` | `null` |
| `add_schema_markup` | `+eligibility for rich results` | `null` | `null` |
| `fix_redirect_chain` | `+5–10% crawl efficiency` | `[5, 10]` | `crawl %` |
| `keyword_targeting_adjustment` | `+5–15% impression share` | `[5, 15]` | `impressions %` |
| `improve_internal_linking` | `+10–15% crawl coverage` | `[10, 15]` | `crawl %` |
| `fix_orphan_pages` | `+5–10% indexed pages` | `[5, 10]` | `index %` |
| `realign_content_intent` | `+10–25% relevance score` | `[10, 25]` | `relevance %` |
| `rewrite_content_section` | `+5–15% engagement` | `[5, 15]` | `engagement %` |
| `improve_readability` | `+8–20% time on page` | `[8, 20]` | `engagement %` |
| `add_eeat_signals` | `Trust boost · indirect ranking` | `null` | `trust` |
| `add_author_bio` | `Trust boost · indirect ranking` | `null` | `trust` |
| `add_about_page` | `Trust boost · indirect ranking` | `null` | `trust` |
| `add_contact_page` | `Trust boost · indirect ranking` | `null` | `trust` |
| `optimise_for_featured_snippet` | `+20–30% CTR` | `[20, 30]` | `CTR %` |
| `fix_core_web_vitals` | `+2–5 positions` | `[2, 5]` | `positions` |
| `fix_site_architecture` | `+10–20% crawl efficiency` | `[10, 20]` | `crawl %` |
| `build_topic_cluster` | `+15–40% topical traffic` | `[15, 40]` | `traffic %` |
| `create_pillar_page` | `+10–25% topical authority` | `[10, 25]` | `authority %` |
| `acquire_backlinks` | `+DA 2–5 pts per 10 links` | `[2, 5]` | `DA pts` |
| `update_analytics_tracking` | `Measurement accuracy improvement` | `null` | `null` |
| `default` | `Incremental improvement` | `null` | `null` |

---

## Implementation skeleton

```js
// backend/src/core/actionMetrics.js

const EFFORT = {
  fix_title_tag:               { label: '15 min',    minutes: 15   },
  fix_meta_description:        { label: '15 min',    minutes: 15   },
  add_h1:                      { label: '10 min',    minutes: 10   },
  fix_h1:                      { label: '10 min',    minutes: 10   },
  add_image_alt:               { label: '20 min',    minutes: 20   },
  add_schema_markup:           { label: '1–2 hrs',   minutes: 90   },
  fix_redirect_chain:          { label: '30 min',    minutes: 30   },
  keyword_targeting_adjustment:{ label: '30 min',    minutes: 30   },
  improve_internal_linking:    { label: '1–2 hrs',   minutes: 90   },
  fix_orphan_pages:            { label: '1–2 hrs',   minutes: 90   },
  realign_content_intent:      { label: '2–4 hrs',   minutes: 180  },
  rewrite_content_section:     { label: '2–4 hrs',   minutes: 180  },
  improve_readability:         { label: '1–3 hrs',   minutes: 120  },
  add_eeat_signals:            { label: '2–4 hrs',   minutes: 180  },
  add_author_bio:              { label: '1 hr',      minutes: 60   },
  add_about_page:              { label: '2–4 hrs',   minutes: 180  },
  add_contact_page:            { label: '1–2 hrs',   minutes: 90   },
  optimise_for_featured_snippet:{ label: '1–2 hrs',  minutes: 90   },
  fix_core_web_vitals:         { label: '4–8 hrs',   minutes: 360  },
  fix_site_architecture:       { label: '1–2 days',  minutes: 960  },
  build_topic_cluster:         { label: '1–2 days',  minutes: 960  },
  create_pillar_page:          { label: '1–2 days',  minutes: 960  },
  acquire_backlinks:           { label: '1+ week',   minutes: 2400 },
  update_analytics_tracking:   { label: '1–2 hrs',   minutes: 90   },
  default:                     { label: 'Varies',    minutes: null },
};

const IMPACT = {
  fix_title_tag:               { label: '+5–20% CTR',                    range: [5, 20],   unit: 'CTR %'        },
  fix_meta_description:        { label: '+3–10% CTR',                    range: [3, 10],   unit: 'CTR %'        },
  add_h1:                      { label: '+2–5% relevance score',          range: [2, 5],    unit: 'relevance %'  },
  fix_h1:                      { label: '+2–5% relevance score',          range: [2, 5],    unit: 'relevance %'  },
  add_image_alt:               { label: '+accessibility & indexing',      range: null,      unit: null           },
  add_schema_markup:           { label: '+eligibility for rich results',  range: null,      unit: null           },
  fix_redirect_chain:          { label: '+5–10% crawl efficiency',        range: [5, 10],   unit: 'crawl %'      },
  keyword_targeting_adjustment:{ label: '+5–15% impression share',        range: [5, 15],   unit: 'impressions %'},
  improve_internal_linking:    { label: '+10–15% crawl coverage',         range: [10, 15],  unit: 'crawl %'      },
  fix_orphan_pages:            { label: '+5–10% indexed pages',           range: [5, 10],   unit: 'index %'      },
  realign_content_intent:      { label: '+10–25% relevance score',        range: [10, 25],  unit: 'relevance %'  },
  rewrite_content_section:     { label: '+5–15% engagement',              range: [5, 15],   unit: 'engagement %' },
  improve_readability:         { label: '+8–20% time on page',            range: [8, 20],   unit: 'engagement %' },
  add_eeat_signals:            { label: 'Trust boost · indirect ranking', range: null,      unit: 'trust'        },
  add_author_bio:              { label: 'Trust boost · indirect ranking', range: null,      unit: 'trust'        },
  add_about_page:              { label: 'Trust boost · indirect ranking', range: null,      unit: 'trust'        },
  add_contact_page:            { label: 'Trust boost · indirect ranking', range: null,      unit: 'trust'        },
  optimise_for_featured_snippet:{ label: '+20–30% CTR',                   range: [20, 30],  unit: 'CTR %'        },
  fix_core_web_vitals:         { label: '+2–5 positions',                 range: [2, 5],    unit: 'positions'    },
  fix_site_architecture:       { label: '+10–20% crawl efficiency',       range: [10, 20],  unit: 'crawl %'      },
  build_topic_cluster:         { label: '+15–40% topical traffic',        range: [15, 40],  unit: 'traffic %'    },
  create_pillar_page:          { label: '+10–25% topical authority',      range: [10, 25],  unit: 'authority %'  },
  acquire_backlinks:           { label: '+DA 2–5 pts per 10 links',       range: [2, 5],    unit: 'DA pts'       },
  update_analytics_tracking:   { label: 'Measurement accuracy improvement',range: null,     unit: null           },
  default:                     { label: 'Incremental improvement',         range: null,      unit: null           },
};

function getEffort(actionType) {
  return EFFORT[actionType] || EFFORT.default;
}

function getImpact(actionType) {
  return IMPACT[actionType] || IMPACT.default;
}

function enrichAction(action) {
  const { type } = action;
  const effort = getEffort(type);
  const impact = getImpact(type);
  return {
    ...action,
    effortLabel:   effort.label,
    effortMinutes: effort.minutes,
    typicalImpact: impact.label,
    impactRange:   impact.range,
    impactUnit:    impact.unit,
  };
}

module.exports = { getEffort, getImpact, enrichAction };
```
