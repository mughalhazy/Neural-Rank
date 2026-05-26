const { fetchUrl, parsePage, resolveSiteUrl } = require("./html-fetcher");

const ADAPTER_NAME = "contentListingInsightsAdapter";

async function collect(context = {}, request = {}) {
  const url = resolveSiteUrl(context, request);

  if (!url) {
    return {
      status: "integration_not_connected",
      moduleKey: "content_listing_insights",
      reason: "No site URL provided. Set SITE_URL env var or pass siteUrl in context.",
      normalizedPayload: {},
    };
  }

  try {
    const res = await fetchUrl(url);
    if (res.statusCode !== 200) {
      return {
        status: "integration_error",
        reason: `HTTP ${res.statusCode} fetching ${url}`,
        normalizedPayload: {},
      };
    }

    const page = parsePage(res.body, url);

    return {
      status: "integration_connected",
      normalizedPayload: {
        content: {
          title: page.title,
          summary: page.metaDescription,
          body: page.bodyContent,
          keywords: [],
        },
        listing: {},
      },
    };
  } catch (err) {
    return {
      status: "integration_error",
      reason: err.message,
      normalizedPayload: {},
    };
  }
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
