const { fetchSitemapUrls, crawlPages, resolveSiteUrl } = require("./html-fetcher");

const ADAPTER_NAME = "creativeMessagingLayerAdapter";
const MAX_PAGES = 8;

// Extract CTA text from common button/link patterns in raw HTML
function extractCtas(html = "") {
  const ctas = new Set();
  const patterns = [
    /<button[^>]*>([\s\S]*?)<\/button>/gi,
    /<a[^>]+class="[^"]*btn[^"]*"[^>]*>([\s\S]*?)<\/a>/gi,
    /<a[^>]+role="button"[^>]*>([\s\S]*?)<\/a>/gi,
    /<input[^>]+type="submit"[^>]+value="([^"]+)"/gi,
    /<input[^>]+value="([^"]+)"[^>]+type="submit"/gi,
  ];
  for (const pattern of patterns) {
    let m;
    while ((m = pattern.exec(html)) !== null) {
      const text = m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      if (text && text.length > 1 && text.length < 80) ctas.add(text);
    }
  }
  return [...ctas].slice(0, 5);
}

// Extract nav/footer link labels as audience signal hints
function extractNavLabels(html = "") {
  const labels = new Set();
  const navPattern = /<nav[\s\S]*?<\/nav>/gi;
  let navMatch;
  while ((navMatch = navPattern.exec(html)) !== null) {
    const links = navMatch[0].match(/>([^<]{2,40})</g) || [];
    for (const l of links) {
      const text = l.slice(1, -1).trim();
      if (text && !/^\d+$/.test(text)) labels.add(text);
    }
  }
  return [...labels].slice(0, 8);
}

function firstSentence(text = "") {
  const match = text.match(/[^.!?]{20,300}[.!?]/);
  return match ? match[0].trim() : text.slice(0, 200);
}

async function collect(context = {}, request = {}) {
  const siteUrl = resolveSiteUrl(context, request);

  if (!siteUrl) {
    return {
      status: "integration_not_connected",
      moduleKey: "creative_messaging_layer",
      reason: "No site URL provided. Set SITE_URL env var or pass siteUrl in context.",
      assets: [],
      targetThemes: [],
    };
  }

  try {
    let urls = await fetchSitemapUrls(siteUrl, MAX_PAGES);
    if (urls.length === 0) urls = [siteUrl];

    // Prioritise homepage + short paths (landing/key pages)
    const sorted = [siteUrl, ...urls.filter((u) => u !== siteUrl)];
    const crawled = await crawlPages(sorted.slice(0, MAX_PAGES));

    if (crawled.length === 0) {
      return {
        status: "integration_error",
        reason: "No pages could be fetched.",
        assets: [],
        targetThemes: [],
      };
    }

    // Derive target themes from H2s across all pages
    const allH2s = crawled.flatMap((p) => p.h2s);
    const themeCounts = {};
    for (const h2 of allH2s) {
      const key = h2.toLowerCase().trim();
      if (key.length > 3) themeCounts[key] = (themeCounts[key] || 0) + 1;
    }
    const targetThemes = Object.entries(themeCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([theme]) => theme);

    // Each page becomes a creative asset
    const assets = crawled.map((page, i) => {
      const headline = page.h1 || page.title || `Page ${i + 1}`;
      const body = page.metaDescription || firstSentence(page.bodyContent) || "";
      const callToAction = extractCtas(page.rawHtml || "")[0] || "";
      const audienceSignals = extractNavLabels(page.rawHtml || "");

      return {
        assetRef: page.url,
        headline,
        body,
        callToAction,
        audienceSignals,
      };
    });

    return {
      status: "integration_connected",
      assets,
      targetThemes,
    };
  } catch (err) {
    return {
      status: "integration_error",
      reason: err.message,
      assets: [],
      targetThemes: [],
    };
  }
}

module.exports = {
  adapterName: ADAPTER_NAME,
  supportsCollection: true,
  isImplemented: true,
  collect,
};
