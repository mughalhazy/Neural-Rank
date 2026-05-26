const { fetchSitemapUrls, crawlPages, resolveSiteUrl } = require("./html-fetcher");
const { URL } = require("node:url");

const ADAPTER_NAME = "topicalAuthorityAdapter";
const MAX_SITEMAP_URLS = 100;
const MAX_CRAWL_PAGES = 15;

function extractTopicFromUrl(url) {
  try {
    const path = new URL(url).pathname;
    const segments = path.split("/").filter(Boolean);
    return {
      topicKey: segments[0] || "root",
      subtopicKey: segments[1] || "",
    };
  } catch {
    return { topicKey: "root", subtopicKey: "" };
  }
}

async function collect(context = {}, request = {}) {
  const siteUrl = resolveSiteUrl(context, request);

  if (!siteUrl) {
    return {
      status: "integration_not_connected",
      moduleKey: "topical_authority",
      reason: "No site URL provided. Set SITE_URL env var or pass siteUrl in context.",
      normalizedPayload: {},
    };
  }

  try {
    const allUrls = await fetchSitemapUrls(siteUrl, MAX_SITEMAP_URLS);

    // Group URLs by top-level path segment to discover topic clusters
    const topicMap = new Map();
    for (const url of allUrls) {
      const { topicKey, subtopicKey } = extractTopicFromUrl(url);
      if (!topicMap.has(topicKey)) {
        topicMap.set(topicKey, { subtopics: new Set(), urls: [] });
      }
      topicMap.get(topicKey).urls.push(url);
      if (subtopicKey) topicMap.get(topicKey).subtopics.add(subtopicKey);
    }

    // Build targetTopics from discovered clusters
    const targetTopics = [...topicMap.entries()].map(([key, data]) => ({
      topicKey: key,
      subtopics: [...data.subtopics].slice(0, 10),
    }));

    // Crawl a sample of pages to get word counts
    const sampleUrls = allUrls.slice(0, MAX_CRAWL_PAGES);
    const crawled = await crawlPages(sampleUrls);

    const existingContent = crawled.map((page) => {
      const { topicKey, subtopicKey } = extractTopicFromUrl(page.url);
      return {
        url: page.url,
        topicKey,
        subtopicKey,
        wordCount: page.wordCount,
        hasSchema: page.bodyContent.includes('"@type"') || page.bodyContent.includes("application/ld+json"),
      };
    });

    return {
      status: "integration_connected",
      normalizedPayload: {
        targetTopics,
        existingContent,
        competitorTopics: [],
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
