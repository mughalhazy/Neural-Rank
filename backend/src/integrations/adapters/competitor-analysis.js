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

function estimateScore(position) {
  if (position <= 3) return 85;
  if (position <= 5) return 70;
  if (position <= 10) return 50;
  return 30;
}

async function collect(context = {}, request = {}) {
  const query = request.query || context.targetQuery || context.primaryKeyword || null;

  if (!query) {
    return {
      status: "integration_not_connected",
      moduleKey: "competitor_analysis",
      reason: "No query provided. Pass targetQuery in context or request.query.",
      competitors: [],
    };
  }

  // serpProvider expects request.keywords as an array
  const serpResult = await serpProvider.collect(context, { keywords: [query] });

  if (serpResult.status !== "integration_connected") {
    return {
      status: serpResult.status,
      reason: serpResult.reason || "SERP provider not connected.",
      competitors: [],
    };
  }

  // serpProvider returns normalizedPayload.serpEntries — array of per-keyword results
  const serpEntries = serpResult.normalizedPayload?.serpEntries || [];
  const organicResults = serpEntries[0]?.organicResults || [];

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
    .map((r, i) => {
      const position = r.position || r.rank || i + 1;
      return {
        competitorRef: extractDomain(r.url),
        sourceType: "serp",
        keywordCoverageScore: estimateScore(position),
        contentCoverageScore: 50,
        rankVisibilityScore: estimateScore(position),
        reviewSignalScore: 0,
        domainAuthority: 0,
        topicCount: 0,
        serpOverlapScore: estimateScore(position),
        contentVelocity: null,
        notes: r.title ? [`SERP title: ${r.title.slice(0, 80)}`] : [],
      };
    });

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
