export const MODULE_GROUPS = [
  {
    label: 'Core',
    modules: [
      { key: 'review_analysis',        name: 'Review Analysis',        icon: '⭐', desc: 'App store reviews & trust signals' },
      { key: 'content_listing_insights', name: 'Content Insights',    icon: '📄', desc: 'Listing clarity & content quality' },
      { key: 'keyword_analysis',        name: 'Keyword Analysis',      icon: '🔑', desc: 'Keyword opportunities & difficulty' },
      { key: 'rank_tracking',           name: 'Rank Tracking',         icon: '📈', desc: 'Position tracking via GSC' },
    ],
  },
  {
    label: 'Intelligence',
    modules: [
      { key: 'competitor_analysis',     name: 'Competitor Analysis',   icon: '⚔️',  desc: 'SERP competitors & gap analysis' },
      { key: 'serp_feature_analyzer',   name: 'SERP Features',         icon: '🔍', desc: 'Featured snippets & rich results' },
      { key: 'search_intent_classifier',name: 'Search Intent',         icon: '🧭', desc: 'Query intent classification' },
      { key: 'topical_authority',       name: 'Topical Authority',     icon: '🗺️', desc: 'Topic coverage & depth analysis' },
    ],
  },
  {
    label: 'SEO',
    modules: [
      { key: 'technical_seo_audit',     name: 'Technical SEO Audit',   icon: '⚙️',  desc: 'Core Web Vitals & PageSpeed' },
      { key: 'on_page_seo_scorer',      name: 'On-Page SEO Scorer',    icon: '📊', desc: 'Title, meta, H1, content scoring' },
      { key: 'backlink_intelligence',   name: 'Backlink Intelligence', icon: '🔗', desc: 'Backlink profile & authority' },
      { key: 'eeat_signals',            name: 'E-E-A-T Signals',       icon: '🏆', desc: 'Trust, expertise & authority cues' },
      { key: 'site_architecture',       name: 'Site Architecture',     icon: '🏗️', desc: 'Internal link graph & depth' },
    ],
  },
  {
    label: 'Content',
    modules: [
      { key: 'optimization_layer',      name: 'Optimization Layer',    icon: '✏️',  desc: 'Content section audit & gaps' },
      { key: 'creative_messaging_layer',name: 'Creative & Messaging',  icon: '💬', desc: 'Copy tone, CTA & messaging' },
      { key: 'analytics_integration',   name: 'Analytics Integration', icon: '📉', desc: 'GA4 traffic & conversion data' },
    ],
  },
  {
    label: 'Workflow',
    modules: [
      { key: 'unified_workflow_layer',  name: 'Unified Workflow',      icon: '🔄', desc: 'Cross-module synthesis & actions' },
    ],
  },
  {
    label: 'Local',
    modules: [
      { key: 'local_seo',               name: 'Local SEO',             icon: '📍', desc: 'Google Business Profile (opt-in)' },
    ],
  },
];

export const ALL_MODULES = MODULE_GROUPS.flatMap(g => g.modules);

export function findModule(key) {
  return ALL_MODULES.find(m => m.key === key) || { key, name: key, icon: '◆', desc: '' };
}

// Which modules benefit from a keyword input
export const KEYWORD_MODULES = new Set([
  'keyword_analysis',
  'rank_tracking',
  'competitor_analysis',
  'search_intent_classifier',
  'serp_feature_analyzer',
  'topical_authority',
]);

// Modules that have physical/API limitations (stubs)
export const STUB_MODULES = new Set([
  'review_analysis',
  'creative_messaging_layer',
  'unified_workflow_layer',
  'local_seo',
]);

// Module descriptions for settings page
export const MODULE_ENV_HINTS = {
  rank_tracking:           'Requires GSC_ACCESS_TOKEN + GSC_SITE_URL',
  keyword_analysis:        'Requires GSC_ACCESS_TOKEN + GSC_SITE_URL',
  search_intent_classifier:'Requires GSC_ACCESS_TOKEN + GSC_SITE_URL',
  technical_seo_audit:     'Requires PAGESPEED_API_KEY (free at console.cloud.google.com)',
  analytics_integration:   'Requires GA4_ACCESS_TOKEN + GA4_PROPERTY_ID',
  backlink_intelligence:   'Requires BACKLINK_PROVIDER + BACKLINK_API_KEY',
  serp_feature_analyzer:   'Requires SERP_PROVIDER + SERP_API_KEY',
  competitor_analysis:     'Requires SERP_PROVIDER + SERP_API_KEY',
};
