const { fetchUrl, parsePage, fetchSitemapUrls, crawlPages, resolveSiteUrl } = require("./html-fetcher");

const ADAPTER_NAME = "onPageSeoScorerAdapter";
const MAX_PAGES = 20;

async function collect(context = {}, request = {}) {
  const siteUrl = resolveSiteUrl(context, request);

  if (!siteUrl) {
    return {
      status: "integration_not_connected",
      moduleKey: "on_page_seo_scorer",
      reason: "No site URL provided. Set SITE_URL env var or pass siteUrl in context.",
      normalizedPayload: {},
    };
  }

  try {
    // Collect URLs: explicit list, sitemap, or just homepage
    let urls = Array.isArray(request.urls) && request.urls.length > 0
      ? request.urls.slice(0, MAX_PAGES)
      : null;

    if (!urls) {
      const sitemapUrls = await fetchSitemapUrls(siteUrl, MAX_PAGES);
      urls = sitemapUrls.length > 0 ? sitemapUrls : [siteUrl];
    }

    const crawled = await crawlPages(urls.slice(0, MAX_PAGES));

    if (crawled.length === 0) {
      // Fallback: fetch homepage directly
      const res = await fetchUrl(siteUrl);
      if (res.statusCode === 200) {
        crawled.push(parsePage(res.body, siteUrl));
      }
    }

    const pages = crawled.map((p) => ({
      url: p.url,
      title: p.title,
      metaDescription: p.metaDescription,
      h1: p.h1,
      h2s: p.h2s,
      h3s: p.h3s,
      bodyContent: p.bodyContent,
      wordCount: p.wordCount,
      internalLinks: p.internalLinks,
      imageAlts: p.imageAlts,
      totalImages: p.totalImages,
      targetKeywords: [],
    }));

    return {
      status: "integration_connected",
      normalizedPayload: { pages },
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
