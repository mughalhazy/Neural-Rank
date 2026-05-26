const { fetchSitemapUrls, crawlPages, resolveSiteUrl } = require("./html-fetcher");
const { URL } = require("node:url");

const ADAPTER_NAME = "siteArchitectureAdapter";
const MAX_PAGES = 30;

function urlDepth(url) {
  try {
    const path = new URL(url).pathname;
    return path.split("/").filter(Boolean).length;
  } catch {
    return 1;
  }
}

function buildLinkGraph(crawled) {
  const inboundCount = {};
  const edges = [];

  for (const page of crawled) {
    inboundCount[page.url] = inboundCount[page.url] || 0;
    for (const link of page.internalLinks) {
      edges.push({ sourceUrl: page.url, targetUrl: link.href, anchorText: link.anchorText });
      inboundCount[link.href] = (inboundCount[link.href] || 0) + 1;
    }
  }

  return { edges, inboundCount };
}

async function collect(context = {}, request = {}) {
  const siteUrl = resolveSiteUrl(context, request);

  if (!siteUrl) {
    return {
      status: "integration_not_connected",
      moduleKey: "site_architecture",
      reason: "No site URL provided. Set SITE_URL env var or pass siteUrl in context.",
      normalizedPayload: {},
    };
  }

  try {
    let urls = await fetchSitemapUrls(siteUrl, MAX_PAGES);

    // If sitemap is empty, at least crawl homepage
    if (urls.length === 0) {
      urls = [siteUrl];
    }

    const crawled = await crawlPages(urls.slice(0, MAX_PAGES));

    if (crawled.length === 0) {
      return {
        status: "integration_error",
        reason: "No pages could be fetched from the site.",
        normalizedPayload: {},
      };
    }

    const { edges, inboundCount } = buildLinkGraph(crawled);

    const pages = crawled.map((p) => ({
      url: p.url,
      depth: urlDepth(p.url),
      inboundInternalLinks: inboundCount[p.url] || 0,
      outboundInternalLinks: p.internalLinks.length,
      wordCount: p.wordCount,
      lastModified: null,
      isRedirect: false,
      redirectDepth: 0,
    }));

    return {
      status: "integration_connected",
      normalizedPayload: {
        pages,
        internalLinkGraph: edges,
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
