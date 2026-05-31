const { integrationCatalog = {} } = require("./catalog");
const { createProviderAdapter } = require("../core/createProviderAdapter");
const adapterImplementations = require("./adapters");

// Maps each module key to its concrete adapter implementation.
// Modules not listed here fall back to createProviderAdapter (stub).
const ADAPTER_MAP = {
  rank_tracking: adapterImplementations.rankTracking,
  technical_seo_audit: adapterImplementations.pageSpeedInsights,
  backlink_intelligence: adapterImplementations.backlinkProvider,
  serp_feature_analyzer: adapterImplementations.serpFeatureAnalyzer,
  analytics_integration: adapterImplementations.googleAnalytics4,
  keyword_analysis: adapterImplementations.keywordAnalysis,
  search_intent_classifier: adapterImplementations.searchIntentClassifier,
  content_listing_insights: adapterImplementations.contentListingInsights,
  on_page_seo_scorer: adapterImplementations.onPageSeoScorer,
  eeat_signals: adapterImplementations.eeatSignals,
  site_architecture: adapterImplementations.siteArchitecture,
  topical_authority: adapterImplementations.topicalAuthority,
  competitor_analysis: adapterImplementations.competitorAnalysis,
  optimization_layer: adapterImplementations.optimizationLayer,
  creative_messaging_layer: adapterImplementations.creativeMessagingLayer,
  unified_workflow_layer: adapterImplementations.unifiedWorkflowLayer,
};

function resolveIntegrationSource(context = {}) {
  return (
    context.integrationOverrides ||
    context.integrations ||
    context.providerAdapters ||
    {}
  );
}

function normalizeRuntimeAdapter(moduleKey, runtimeAdapter, catalogEntry = {}) {
  if (!runtimeAdapter) {
    return null;
  }

  if (typeof runtimeAdapter.collect === "function") {
    return {
      moduleKey,
      adapterName:
        runtimeAdapter.adapterName ||
        catalogEntry.adapterName ||
        `${moduleKey}RuntimeAdapter`,
      supportsCollection: true,
      isImplemented: true,
      async collect(...args) {
        return runtimeAdapter.collect(...args);
      },
      async normalizeInput(context = {}, request = {}) {
        if (typeof runtimeAdapter.normalizeInput === "function") {
          return runtimeAdapter.normalizeInput(context, request);
        }

        const result = await runtimeAdapter.collect(context, request);
        return {
          ...result,
          normalizedPayload: result?.normalizedPayload || {},
        };
      },
    };
  }

  if (typeof runtimeAdapter.normalizeInput === "function") {
    return {
      moduleKey,
      adapterName:
        runtimeAdapter.adapterName ||
        catalogEntry.adapterName ||
        `${moduleKey}RuntimeAdapter`,
      supportsCollection: true,
      isImplemented: true,
      async collect(context = {}, request = {}) {
        const result = await runtimeAdapter.normalizeInput(context, request);
        return {
          ...result,
          normalizedPayload: result?.normalizedPayload || {},
        };
      },
      async normalizeInput(context = {}, request = {}) {
        const result = await runtimeAdapter.normalizeInput(context, request);
        return {
          ...result,
          normalizedPayload: result?.normalizedPayload || {},
        };
      },
    };
  }

  if (typeof runtimeAdapter === "function") {
    return {
      moduleKey,
      adapterName:
        catalogEntry.adapterName || `${moduleKey}RuntimeAdapter`,
      supportsCollection: true,
      isImplemented: true,
      async collect(...args) {
        return runtimeAdapter(...args);
      },
      async normalizeInput(context = {}, request = {}) {
        const result = await runtimeAdapter(context, request);
        return {
          ...result,
          normalizedPayload: result?.normalizedPayload || {},
        };
      },
    };
  }

  return null;
}

function getModuleAdapter(moduleKey, context = {}) {
  const integrationSource = resolveIntegrationSource(context);
  const catalogEntry = integrationCatalog[moduleKey];

  // 1. Runtime override (highest priority — allows per-request injection)
  const runtimeAdapter = normalizeRuntimeAdapter(
    moduleKey,
    integrationSource[moduleKey],
    catalogEntry,
  );
  if (runtimeAdapter) return runtimeAdapter;

  // 2. Concrete adapter implementation
  if (ADAPTER_MAP[moduleKey]) return ADAPTER_MAP[moduleKey];

  // 3. Stub (returns integration_incomplete / integration_not_connected)
  if (!catalogEntry) return null;
  return createProviderAdapter({ moduleKey, ...catalogEntry });
}

function getIntegrationRegistry(context = {}) {
  return Object.keys(integrationCatalog).reduce((registry, moduleKey) => {
    registry[moduleKey] = getModuleAdapter(moduleKey, context);
    return registry;
  }, {});
}

module.exports = {
  getIntegrationRegistry,
  getModuleAdapter,
};
