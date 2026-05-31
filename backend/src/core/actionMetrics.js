const EFFORT = {
  fix_title_tag:                { label: '15 min',   minutes: 15   },
  fix_meta_description:         { label: '15 min',   minutes: 15   },
  add_h1:                       { label: '10 min',   minutes: 10   },
  fix_h1:                       { label: '10 min',   minutes: 10   },
  add_image_alt:                { label: '20 min',   minutes: 20   },
  add_schema_markup:            { label: '1–2 hrs',  minutes: 90   },
  fix_redirect_chain:           { label: '30 min',   minutes: 30   },
  keyword_targeting_adjustment: { label: '30 min',   minutes: 30   },
  improve_internal_linking:     { label: '1–2 hrs',  minutes: 90   },
  fix_orphan_pages:             { label: '1–2 hrs',  minutes: 90   },
  realign_content_intent:       { label: '2–4 hrs',  minutes: 180  },
  rewrite_content_section:      { label: '2–4 hrs',  minutes: 180  },
  improve_readability:          { label: '1–3 hrs',  minutes: 120  },
  add_eeat_signals:             { label: '2–4 hrs',  minutes: 180  },
  add_author_bio:               { label: '1 hr',     minutes: 60   },
  add_about_page:               { label: '2–4 hrs',  minutes: 180  },
  add_contact_page:             { label: '1–2 hrs',  minutes: 90   },
  optimise_for_featured_snippet:{ label: '1–2 hrs',  minutes: 90   },
  fix_core_web_vitals:          { label: '4–8 hrs',  minutes: 360  },
  fix_site_architecture:        { label: '1–2 days', minutes: 960  },
  build_topic_cluster:          { label: '1–2 days', minutes: 960  },
  create_pillar_page:           { label: '1–2 days', minutes: 960  },
  acquire_backlinks:            { label: '1+ week',  minutes: 2400 },
  update_analytics_tracking:    { label: '1–2 hrs',  minutes: 90   },
  default:                      { label: 'Varies',   minutes: null },
};

const IMPACT = {
  fix_title_tag:                { label: '+5–20% CTR',                    range: [5,  20], unit: 'CTR %'        },
  fix_meta_description:         { label: '+3–10% CTR',                    range: [3,  10], unit: 'CTR %'        },
  add_h1:                       { label: '+2–5% relevance score',          range: [2,   5], unit: 'relevance %'  },
  fix_h1:                       { label: '+2–5% relevance score',          range: [2,   5], unit: 'relevance %'  },
  add_image_alt:                { label: '+accessibility & indexing',      range: null,     unit: null           },
  add_schema_markup:            { label: '+eligibility for rich results',  range: null,     unit: null           },
  fix_redirect_chain:           { label: '+5–10% crawl efficiency',        range: [5,  10], unit: 'crawl %'      },
  keyword_targeting_adjustment: { label: '+5–15% impression share',        range: [5,  15], unit: 'impressions %'},
  improve_internal_linking:     { label: '+10–15% crawl coverage',         range: [10, 15], unit: 'crawl %'      },
  fix_orphan_pages:             { label: '+5–10% indexed pages',           range: [5,  10], unit: 'index %'      },
  realign_content_intent:       { label: '+10–25% relevance score',        range: [10, 25], unit: 'relevance %'  },
  rewrite_content_section:      { label: '+5–15% engagement',              range: [5,  15], unit: 'engagement %' },
  improve_readability:          { label: '+8–20% time on page',            range: [8,  20], unit: 'engagement %' },
  add_eeat_signals:             { label: 'Trust boost · indirect ranking', range: null,     unit: 'trust'        },
  add_author_bio:               { label: 'Trust boost · indirect ranking', range: null,     unit: 'trust'        },
  add_about_page:               { label: 'Trust boost · indirect ranking', range: null,     unit: 'trust'        },
  add_contact_page:             { label: 'Trust boost · indirect ranking', range: null,     unit: 'trust'        },
  optimise_for_featured_snippet:{ label: '+20–30% CTR',                    range: [20, 30], unit: 'CTR %'        },
  fix_core_web_vitals:          { label: '+2–5 positions',                 range: [2,   5], unit: 'positions'    },
  fix_site_architecture:        { label: '+10–20% crawl efficiency',       range: [10, 20], unit: 'crawl %'      },
  build_topic_cluster:          { label: '+15–40% topical traffic',        range: [15, 40], unit: 'traffic %'    },
  create_pillar_page:           { label: '+10–25% topical authority',      range: [10, 25], unit: 'authority %'  },
  acquire_backlinks:            { label: '+DA 2–5 pts per 10 links',       range: [2,   5], unit: 'DA pts'       },
  update_analytics_tracking:    { label: 'Measurement accuracy improvement',range: null,    unit: null           },
  default:                      { label: 'Incremental improvement',        range: null,     unit: null           },
};

function getEffort(actionType) {
  return EFFORT[actionType] || EFFORT.default;
}

function getImpact(actionType) {
  return IMPACT[actionType] || IMPACT.default;
}

function enrichAction(action) {
  const effort = getEffort(action.type);
  const impact = getImpact(action.type);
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
