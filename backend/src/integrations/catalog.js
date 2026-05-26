const integrationCatalog = {
  // ── Original boundaries ───────────────────────────────────────────────────
  review_analysis: {
    moduleKey: "review_analysis",
    adapterName: "reviewAnalysisAdapterBoundary",
    supportsCollection: true,
    isImplemented: false,
  },
  content_listing_insights: {
    moduleKey: "content_listing_insights",
    adapterName: "contentListingInsightsAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  keyword_analysis: {
    moduleKey: "keyword_analysis",
    adapterName: "keywordAnalysisAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  rank_tracking: {
    moduleKey: "rank_tracking",
    adapterName: "googleSearchConsoleAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  competitor_analysis: {
    moduleKey: "competitor_analysis",
    adapterName: "competitorAnalysisAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  optimization_layer: {
    moduleKey: "optimization_layer",
    adapterName: "optimizationLayerAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  creative_messaging_layer: {
    moduleKey: "creative_messaging_layer",
    adapterName: "creativeMessagingLayerAdapterBoundary",
    supportsCollection: true,
    isImplemented: false,
  },
  unified_workflow_layer: {
    moduleKey: "unified_workflow_layer",
    adapterName: "unifiedWorkflowLayerAdapterBoundary",
    supportsCollection: false,
    isImplemented: false,
  },

  // ── Phase 6 — new module boundaries ──────────────────────────────────────

  technical_seo_audit: {
    moduleKey: "technical_seo_audit",
    adapterName: "pageSpeedInsightsAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  on_page_seo_scorer: {
    moduleKey: "on_page_seo_scorer",
    adapterName: "onPageSeoScorerAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  backlink_intelligence: {
    moduleKey: "backlink_intelligence",
    adapterName: "backlinkProviderAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  eeat_signals: {
    moduleKey: "eeat_signals",
    adapterName: "eeatSignalsAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  search_intent_classifier: {
    moduleKey: "search_intent_classifier",
    adapterName: "searchIntentClassifierAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  serp_feature_analyzer: {
    moduleKey: "serp_feature_analyzer",
    adapterName: "serpProviderAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  topical_authority: {
    moduleKey: "topical_authority",
    adapterName: "topicalAuthorityAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  site_architecture: {
    moduleKey: "site_architecture",
    adapterName: "siteArchitectureAdapter",
    supportsCollection: true,
    isImplemented: true,
  },
  analytics_integration: {
    moduleKey: "analytics_integration",
    adapterName: "googleAnalytics4Adapter",
    supportsCollection: true,
    isImplemented: true,
  },
  local_seo: {
    moduleKey: "local_seo",
    adapterName: "localSeoAdapterBoundary",
    supportsCollection: true,
    isImplemented: false,
  },
};

module.exports = {
  integrationCatalog,
};
