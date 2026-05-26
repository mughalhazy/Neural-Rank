const { fetchSitemapUrls, crawlPages, resolveSiteUrl } = require("./html-fetcher");

const ADAPTER_NAME = "optimizationLayerAdapter";
const MAX_PAGES = 10;

async function collect(context = {}, request = {}) {
  const siteUrl = resolveSiteUrl(context, request);

  if (!siteUrl) {
    return {
      status: "integration_not_connected",
      moduleKey: "optimization_layer",
      reason: "No site URL provided. Set SITE_URL env var or pass siteUrl in context.",
      sections: [],
      targetKeywords: [],
    };
  }

  try {
    let urls = await fetchSitemapUrls(siteUrl, MAX_PAGES);
    if (urls.length === 0) urls = [siteUrl];

    const crawled = await crawlPages(urls.slice(0, MAX_PAGES));

    if (crawled.length === 0) {
      return {
        status: "integration_error",
        reason: "No pages could be fetched.",
        sections: [],
        targetKeywords: [],
      };
    }

    // Each crawled page becomes a section
    const sections = crawled.map((page, i) => ({
      sectionRef: `page_${i + 1}`,
      title: page.title || page.url,
      content: page.bodyContent.slice(0, 2000),
      keywords: [],
      metadata: {
        title: page.title,
        description: page.metaDescription,
      },
      relatedTerms: page.h2s.slice(0, 5),
      lastModified: null,
    }));

    return {
      status: "integration_connected",
      sections,
      targetKeywords: [],
    };
  } catch (err) {
    return {
      status: "integration_error",
      reason: err.message,
      sections: [],
      targetKeywords: [],
    };
  }
}

module.exports = {
  adapterName: ADAPTER_NAME,
  supportsCollection: true,
  isImplemented: true,
  collect,
};
