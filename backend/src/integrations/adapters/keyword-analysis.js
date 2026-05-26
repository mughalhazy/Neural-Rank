const gsc = require("./google-search-console");

const ADAPTER_NAME = "keywordAnalysisAdapter";

async function collect(context = {}, request = {}) {
  const raw = await gsc.collect(context, request);

  if (raw.status !== "integration_connected") {
    return { ...raw, moduleKey: "keyword_analysis", normalizedPayload: {} };
  }

  const rows = raw.normalizedPayload?.gscData?.searchAnalytics || [];

  const keywords = rows
    .filter((r) => r.query)
    .map((r) => ({
      keyword: r.query,
      position: r.position != null ? Math.round(r.position) : null,
      volume: r.impressions || 0,
      difficulty: null,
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
