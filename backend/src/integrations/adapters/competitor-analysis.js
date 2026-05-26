const serpProvider = require("./serp-provider");
const { URL } = require("node:url");

const ADAPTER_NAME = "competitorAnalysisAdapter";

function extractDomain(url) {
  try {
    return new URL(url.startsWith("http") ? url : `https://${url}`).hostname;
  } catch {
    return url;
  }
}

function estimateScore(rank) {
  // Rough SERP visibility score based on position
  if (rank <= 3) return 85;
  if (rank <= 5) return 70;
  if (rank <= 10) return 50;
  return 30;
}

async function collect(context = {}, request = {}) {
  // Fetch SERP results for the target keyword(s)
  const query = request.query || context.targetQuery || context.primaryKeyword || null;

  if (!query) {
    return {
      status: "integration_not_connected",
      moduleKey: "competitor_analysis",
      reason: "No query provided. Pass targetQuery in context or request.query.",
      competitors: [],
    };
  }

  const serpResult = await serpProvider.collect(context, { query, rowLimit: 10 });

  if (serpResult.status !== "integration_connected") {
    return {
      status: serpResult.status,
      reason: serpResult.reason || "SERP provider not connected.",
      competitors: [],
    };
  }

  const serpData = serpResult.normalizedPayload?.serpData || {};
  const organicResults = serpData.organicResults || [];

  // Exclude the target site itself
  const targetHost = context.siteUrl
    ? extractDomain(context.siteUrl)
    : process.env.SITE_URL
      ? extractDomain(process.env.SITE_URL)
      : null;

  const competitors = organicResults
    .filter((r) => {
      if (!r.url) return false;
      const domain = extractDomain(r.url);
      return !targetHost || domain !== targetHost;
    })
    .slice(0, 8)
    .map((r, i) => ({
      competitorRef: extractDomain(r.url),
      sourceType: "serp",
      keywordCoverageScore: estimateScore(r.rank || i + 1),
      contentCoverageScore: 50,
      rankVisibilityScore: estimateScore(r.rank || i + 1),
      reviewSignalScore: 0,
      domainAuthority: 0,
      topicCount: 0,
      serpOverlapScore: estimateScore(r.rank || i + 1),
      contentVelocity: null,
      notes: r.title ? [`SERP title: ${r.title.slice(0, 80)}`] : [],
    }));

  return {
    status: "integration_connected",
    competitors,
  };
}

module.exports = {
  adapterName: ADAPTER_NAME,
  supportsCollection: true,
  isImplemented: true,
  collect,
};
