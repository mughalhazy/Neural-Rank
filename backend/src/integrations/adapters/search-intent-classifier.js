const gsc = require("./google-search-console");

const ADAPTER_NAME = "searchIntentClassifierAdapter";

async function collect(context = {}, request = {}) {
  const raw = await gsc.collect(context, request);

  if (raw.status !== "integration_connected") {
    return { ...raw, moduleKey: "search_intent_classifier", normalizedPayload: {} };
  }

  const rows = raw.normalizedPayload?.gscData?.searchAnalytics || [];

  // Sort by impressions descending, take top 100 queries
  const sorted = [...rows].sort((a, b) => (b.impressions || 0) - (a.impressions || 0)).slice(0, 100);

  const keywords = sorted
    .filter((r) => r.query)
    .map((r) => ({
      keyword: r.query,
      url: r.page || null,
      existingContentType: null,
    }));

  return {
    status: "integration_connected",
    normalizedPayload: { keywords },
  };
}

async function normalizeInput(context = {}, request = {}) {
  return collect(context, request);
}

module.exports = {
  adapterName: ADAPTER_NAME,
  supportsCollection: true,
  isImplemented: true,
  collect,
  normalizeInput,
};
