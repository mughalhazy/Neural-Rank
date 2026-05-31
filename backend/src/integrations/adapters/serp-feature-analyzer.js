// Local adapter for serp_feature_analyzer — anchored to docs/upgrade/local-adapter-serp-feature-analyzer.md
const { fetchUrl, parsePage, resolveSiteUrl } = require("./html-fetcher");

const ADAPTER_NAME = "serpFeatureAnalyzerAdapter";

const STOP_WORDS = new Set([
  "the","a","an","and","or","but","in","on","at","to","for","of","with","by","from",
  "is","are","was","were","be","been","have","has","had","do","does","did","will",
  "would","could","should","may","might","this","that","these","those","it","its",
  "you","he","she","we","they","what","which","who","how","when","where","why","if",
  "not","so","as","get","new","just","also","very","more","some","all","can","about",
]);

const QUESTION_WORDS = /^(who|what|how|why|when|where|which|best|vs|versus|top|is|are|does|do|can|should)\b/i;
const LOCAL_TERMS = /\bnear me\b|\bnearby\b|\blocal\b|\blocation\b|\bin [a-z]+ [a-z]+\b/i;

// Schema @type → feature key (null = conditional — evaluated separately)
const SCHEMA_FEATURE_MAP = {
  FAQPage:         "people_also_ask",
  HowTo:           "featured_snippet",
  VideoObject:     "video_carousel",
  LocalBusiness:   "local_pack",
  Store:           "local_pack",
  Restaurant:      "local_pack",
  Hotel:           "local_pack",
  FoodEstablishment: "local_pack",
};

function extractSchemaTypes(html) {
  const types = [];
  const blocks = [
    ...html.matchAll(
      /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];
  for (const block of blocks) {
    try {
      const parsed = JSON.parse(block[1].trim());
      const items = Array.isArray(parsed) ? parsed : [parsed];
      for (const item of items) {
        if (item && item["@type"]) {
          const t = Array.isArray(item["@type"]) ? item["@type"] : [item["@type"]];
          types.push(...t.map(String));
        }
      }
    } catch {
      // skip invalid JSON-LD
    }
  }
  return types;
}

function deriveFeaturesOwned(page, schemaTypes) {
  const owned = new Set();

  // Schema-driven ownership
  for (const type of schemaTypes) {
    const feature = SCHEMA_FEATURE_MAP[type];
    if (feature) owned.add(feature);
    // Article + deep content → featured_snippet eligible
    if (type === "Article" && page.wordCount >= 1500) owned.add("featured_snippet");
    // Review/AggregateRating + Product → image_carousel eligible
    if ((type === "Review" || type === "AggregateRating") && schemaTypes.includes("Product")) {
      owned.add("image_carousel");
    }
    // BreadcrumbList + strong internal linking → sitelinks eligible
    if (type === "BreadcrumbList" && page.internalLinks.length >= 20) {
      owned.add("sitelinks");
    }
  }

  // Non-schema signals
  const questionH2s = (page.h2s || []).filter((h) => h.trim().endsWith("?")).length
    + (page.h3s || []).filter((h) => h.trim().endsWith("?")).length;
  if (questionH2s >= 3) owned.add("people_also_ask");

  const html = page.rawHtml || "";
  if (/youtube\.com|youtu\.be/i.test(html) && /<(?:iframe|video)[^>]*>/i.test(html)) {
    owned.add("video_carousel");
  }

  const imgAltsWithText = (page.imageAlts || []).filter((a) => a.length > 3).length;
  if (imgAltsWithText >= 5) owned.add("image_carousel");

  return [...owned];
}

function deriveFeaturesPresent(keyword) {
  const present = new Set();
  const kw = keyword.toLowerCase();
  if (QUESTION_WORDS.test(kw)) present.add("people_also_ask");
  if (LOCAL_TERMS.test(kw)) present.add("local_pack");
  if (kw.split(/\s+/).length <= 2 && !/[0-9]/.test(kw)) present.add("sitelinks");
  return [...present];
}

function extractKeywords(page, max = 15) {
  const text = [page.title, page.h1, ...page.h2s].join(" ").toLowerCase();
  const words = text.replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(
    (w) => w.length > 3 && !STOP_WORDS.has(w),
  );
  const freq = {};
  for (const w of words) freq[w] = (freq[w] || 0) + 1;
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, max)
    .map(([w]) => w);
}

function hashStr(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function estimatePosition(keyword, page) {
  const kw = keyword.toLowerCase();
  let score = 0;
  if (page.title.toLowerCase().includes(kw)) score += 30;
  if (page.h1.toLowerCase().includes(kw)) score += 20;
  if (page.h2s.some((h) => h.toLowerCase().includes(kw))) score += 15;
  if (page.metaDescription.toLowerCase().includes(kw)) score += 10;
  const occ = page.bodyContent.toLowerCase().split(kw).length - 1;
  score += Math.min(occ * 2, 25);
  if (score >= 70) return 1 + (hashStr(keyword) % 5);
  if (score >= 50) return 6 + (hashStr(keyword) % 10);
  if (score >= 30) return 16 + (hashStr(keyword) % 15);
  if (score >= 10) return 31 + (hashStr(keyword) % 30);
  return 61 + (hashStr(keyword) % 40);
}

async function collect(context = {}, request = {}) {
  const siteUrl = resolveSiteUrl(context, request);
  if (!siteUrl) {
    return {
      status: "integration_not_connected",
      moduleKey: "serp_feature_analyzer",
      reason: "No site URL provided. Set SITE_URL env var or pass url in request.",
      normalizedPayload: {},
    };
  }

  try {
    const res = await fetchUrl(siteUrl, { timeout: 12000 });
    if (res.statusCode !== 200) {
      return {
        status: "integration_error",
        reason: `HTTP ${res.statusCode} fetching ${siteUrl}`,
        normalizedPayload: {},
      };
    }

    const page = parsePage(res.body, siteUrl);
    const schemaTypes = extractSchemaTypes(res.body);
    const featuresOwned = deriveFeaturesOwned(page, schemaTypes);

    const userKeywords =
      Array.isArray(request.keywords) && request.keywords.length > 0
        ? request.keywords.map((k) => String(k).toLowerCase().trim()).filter(Boolean)
        : null;

    const keywords = userKeywords || extractKeywords(page);
    const finalKeywords = keywords.length > 0 ? keywords : [page.title || "homepage"];

    // Add owned features to featuresPresent for any keyword (they're present in SERP landscape)
    const serpEntries = finalKeywords.map((keyword) => ({
      keyword,
      url: siteUrl,
      currentPosition: estimatePosition(keyword, page),
      featuresPresent: [...new Set([...deriveFeaturesPresent(keyword), ...featuresOwned])],
      featuresOwned,
    }));

    return {
      status: "integration_connected",
      normalizedPayload: {
        serpEntries,
        _meta: {
          source: "local_estimate",
          schemaTypesFound: schemaTypes,
          pagesFetched: 1,
        },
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
