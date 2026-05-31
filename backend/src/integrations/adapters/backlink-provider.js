const https = require("node:https");

const ADAPTER_NAME = "backlinkProviderAdapter";

const SUPPORTED_PROVIDERS = new Set(["ahrefs", "semrush", "moz"]);

function httpsRequest(options, body = null) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => {
        try {
          const raw = Buffer.concat(chunks).toString("utf8");
          resolve({ statusCode: res.statusCode, body: JSON.parse(raw) });
        } catch {
          reject(new Error("Failed to parse backlink provider API response"));
        }
      });
    });
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

// ── Ahrefs ───────────────────────────────────────────────────────────────────

async function fetchAhrefs(apiKey, target, request = {}) {
  const limit = Math.min(request.limit || 500, 1000);

  const backlinksPath = `/v3/site-explorer/backlinks?select=url_from,domain_from,ahrefs_rank,domain_rating,anchor,url_to,first_seen,last_visited,is_dofollow&target=${encodeURIComponent(target)}&limit=${limit}&output=json`;

  const refDomainsPath = `/v3/site-explorer/referring-domains?select=domain,domain_rating,ahrefs_rank,backlinks,dofollow_backlinks&target=${encodeURIComponent(target)}&limit=200&output=json`;

  const [blRes, rdRes] = await Promise.all([
    httpsRequest({
      hostname: "apiv2.ahrefs.com",
      path: backlinksPath,
      method: "GET",
      headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" },
    }),
    httpsRequest({
      hostname: "apiv2.ahrefs.com",
      path: refDomainsPath,
      method: "GET",
      headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" },
    }),
  ]);

  if (blRes.statusCode !== 200) {
    throw new Error(`Ahrefs API error: ${blRes.statusCode}`);
  }

  const backlinks = (blRes.body?.backlinks || []).map((bl) => ({
    sourceUrl: bl.url_from || "",
    sourceDomain: bl.domain_from || "",
    targetUrl: bl.url_to || "",
    anchor: bl.anchor || "",
    domainAuthority: bl.domain_rating || 0,
    isDoFollow: bl.is_dofollow !== false,
    firstSeen: bl.first_seen || null,
    lastSeen: bl.last_visited || null,
    spamScore: 0,
  }));

  const referringDomains = (rdRes.body?.refdomains || []).map((rd) => ({
    domain: rd.domain || "",
    domainAuthority: rd.domain_rating || 0,
    backlinks: rd.backlinks || 0,
    doFollowBacklinks: rd.dofollow_backlinks || 0,
  }));

  return { backlinks, referringDomains };
}

// ── Semrush ──────────────────────────────────────────────────────────────────

async function fetchSemrush(apiKey, target, request = {}) {
  const limit = Math.min(request.limit || 500, 1000);

  const blParams = new URLSearchParams({
    key: apiKey,
    action: "report",
    type: "backlinks",
    target,
    target_type: "root_domain",
    display_limit: String(limit),
    export_columns: "page_ascore,source_url,target_url,anchor,external_num,nofollow,first_seen,last_seen",
  });

  const rdParams = new URLSearchParams({
    key: apiKey,
    action: "report",
    type: "backlinks_refdomains",
    target,
    target_type: "root_domain",
    display_limit: "200",
    export_columns: "domain_ascore,domain,backlinks_num",
  });

  const [blRes, rdRes] = await Promise.all([
    httpsRequest({
      hostname: "api.semrush.com",
      path: `/?${blParams.toString()}`,
      method: "GET",
      headers: { Accept: "application/json" },
    }),
    httpsRequest({
      hostname: "api.semrush.com",
      path: `/?${rdParams.toString()}`,
      method: "GET",
      headers: { Accept: "application/json" },
    }),
  ]);

  if (blRes.statusCode !== 200) {
    throw new Error(`Semrush API error: ${blRes.statusCode}`);
  }

  const blRows = blRes.body || [];
  const backlinks = Array.isArray(blRows)
    ? blRows.map((row) => ({
        sourceUrl: row.source_url || "",
        sourceDomain: extractDomain(row.source_url || ""),
        targetUrl: row.target_url || "",
        anchor: row.anchor || "",
        domainAuthority: Number(row.page_ascore || 0),
        isDoFollow: row.nofollow !== "1",
        firstSeen: row.first_seen || null,
        lastSeen: row.last_seen || null,
        spamScore: 0,
      }))
    : [];

  const rdRows = rdRes.body || [];
  const referringDomains = Array.isArray(rdRows)
    ? rdRows.map((rd) => ({
        domain: rd.domain || "",
        domainAuthority: Number(rd.domain_ascore || 0),
        backlinks: Number(rd.backlinks_num || 0),
        doFollowBacklinks: 0,
      }))
    : [];

  return { backlinks, referringDomains };
}

// ── Moz ──────────────────────────────────────────────────────────────────────

async function fetchMoz(apiKey, target, request = {}) {
  const limit = Math.min(request.limit || 500, 1000);

  const payload = JSON.stringify({
    jsonrpc: "2.0",
    id: "nr-backlinks",
    method: "data.site.metrics.fetch",
    params: { site: target },
  });

  const blPayload = JSON.stringify({
    jsonrpc: "2.0",
    id: "nr-links",
    method: "data.links.fetch",
    params: {
      target,
      scope: "site.to.url",
      limit,
      select: ["anchor_text", "source.url", "source.domain_authority", "link_type", "first_seen", "last_seen"],
    },
  });

  const [metricsRes, linksRes] = await Promise.all([
    httpsRequest(
      {
        hostname: "api.moz.com",
        path: "/jsonrpc",
        method: "POST",
        headers: {
          "x-moz-token": apiKey,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload),
        },
      },
      payload
    ),
    httpsRequest(
      {
        hostname: "api.moz.com",
        path: "/jsonrpc",
        method: "POST",
        headers: {
          "x-moz-token": apiKey,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(blPayload),
        },
      },
      blPayload
    ),
  ]);

  if (linksRes.statusCode !== 200) {
    throw new Error(`Moz API error: ${linksRes.statusCode}`);
  }

  const links = linksRes.body?.result?.results_by_index?.["0"]?.links || [];
  const backlinks = links.map((link) => ({
    sourceUrl: link.source?.url || "",
    sourceDomain: extractDomain(link.source?.url || ""),
    targetUrl: target,
    anchor: link.anchor_text || "",
    domainAuthority: link.source?.domain_authority || 0,
    isDoFollow: link.link_type !== "nofollow",
    firstSeen: link.first_seen || null,
    lastSeen: link.last_seen || null,
    spamScore: link.source?.spam_score || 0,
  }));

  const domainMetrics = metricsRes.body?.result || {};
  const referringDomains = [
    {
      domain: target,
      domainAuthority: domainMetrics.domain_authority || 0,
      backlinks: domainMetrics.linking_domains || 0,
      doFollowBacklinks: 0,
    },
  ];

  return { backlinks, referringDomains };
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function extractDomain(url) {
  try {
    return new URL(url.startsWith("http") ? url : `https://${url}`).hostname;
  } catch {
    return url;
  }
}

// ── Local fallback — anchored to docs/upgrade/local-adapter-backlink-intelligence.md ──

const { fetchUrl: htmlFetch, parsePage: htmlParse, resolveSiteUrl } = require("./html-fetcher");

const HIGH_DA_DOMAINS = new Set([
  "google.com","youtube.com","wikipedia.org","facebook.com","twitter.com","linkedin.com",
  "instagram.com","github.com","microsoft.com","apple.com","amazon.com","reddit.com",
  "stackoverflow.com","medium.com","mozilla.org","w3.org","web.dev",
]);

function estimateDomainAuthority(domain) {
  const d = domain.toLowerCase();
  if (HIGH_DA_DOMAINS.has(d)) return 85 + Math.floor(Math.random() * 10);
  if (d.endsWith(".gov")) return 82;
  if (d.endsWith(".edu")) return 75;
  if (d.endsWith(".org")) return 45;
  if (d.endsWith(".co.uk") || d.endsWith(".com")) return 28;
  return 15;
}

function scoreTrustSignals(signals) {
  const pts = {
    https: 10, sitemap: 8, robots: 5, schema: 8,
    about: 6, privacy: 5, deepContent: 5, internalLinks: 5, social: 4, contact: 4,
  };
  return Object.entries(signals).reduce((sum, [k, v]) => sum + (v ? (pts[k] || 0) : 0), 0);
}

function extractOutboundLinks(html, baseUrl) {
  const links = [];
  let baseHost;
  try { baseHost = new URL(baseUrl).hostname; } catch { return []; }
  for (const m of html.matchAll(/<a[^>]+href=["']([^"'#][^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    try {
      const resolved = new URL(m[1], baseUrl);
      if (resolved.hostname !== baseHost && resolved.protocol.startsWith("http")) {
        links.push({ href: resolved.href, domain: resolved.hostname, anchor: m[2].replace(/<[^>]+>/g, "").trim() });
      }
    } catch { /* skip */ }
  }
  return links;
}

async function tryFetch(url, timeout = 6000) {
  try {
    const r = await htmlFetch(url, { timeout });
    return r.statusCode === 200 ? r : null;
  } catch { return null; }
}

async function collectLocal(context = {}, request = {}) {
  const rawUrl = resolveSiteUrl(context, request)
    || request.target
    || context.targetDomain
    || process.env.BACKLINK_TARGET
    || null;

  if (!rawUrl) {
    return {
      status: "integration_not_connected",
      moduleKey: "backlink_intelligence",
      reason: "No target URL or domain provided for local backlink analysis.",
      normalizedPayload: {},
    };
  }

  try {
    const { URL: NodeURL } = require("node:url");
    const parsed = new NodeURL(rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`);
    const base = `${parsed.protocol}//${parsed.hostname}`;
    const domain = parsed.hostname;

    const [homeRes, sitemapRes, robotsRes, aboutRes, contactRes] = await Promise.allSettled([
      htmlFetch(base, { timeout: 12000 }),
      htmlFetch(`${base}/sitemap.xml`, { timeout: 6000 }),
      htmlFetch(`${base}/robots.txt`, { timeout: 5000 }),
      tryFetch(`${base}/about`, 5000).then((r) => r || tryFetch(`${base}/about-us`, 5000)),
      tryFetch(`${base}/contact`, 5000).then((r) => r || tryFetch(`${base}/contact-us`, 5000)),
    ]);

    const homeOk = homeRes.status === "fulfilled" && homeRes.value?.statusCode === 200;
    const homePage = homeOk ? htmlParse(homeRes.value.body, base) : null;
    const homeHtml = homeOk ? homeRes.value.body : "";

    const hasSchema = /<script[^>]+type=["']application\/ld\+json["']/i.test(homeHtml);
    const hasSocial = /linkedin\.com|twitter\.com|x\.com|facebook\.com|instagram\.com/i.test(homeHtml);
    const hasPrivacy = /privacy[-_]?policy|\/privacy/i.test(homeHtml);
    const hasDeepContent = homePage ? homePage.wordCount >= 800 : false;
    const hasInternalLinks = homePage ? homePage.internalLinks.length >= 10 : false;

    const trustSignals = {
      https: base.startsWith("https"),
      sitemap: sitemapRes.status === "fulfilled" && sitemapRes.value?.statusCode === 200,
      robots: robotsRes.status === "fulfilled" && robotsRes.value?.statusCode === 200,
      schema: hasSchema,
      about: aboutRes.status === "fulfilled" && aboutRes.value != null,
      privacy: hasPrivacy,
      deepContent: hasDeepContent,
      internalLinks: hasInternalLinks,
      social: hasSocial,
      contact: contactRes.status === "fulfilled" && contactRes.value != null,
    };

    const targetDA = Math.min(scoreTrustSignals(trustSignals), 60);

    // Outbound links as synthetic backlink neighbourhood
    const outboundLinks = homeOk ? extractOutboundLinks(homeHtml, base) : [];
    const seen = new Set();
    const backlinks = [];
    const refDomainMap = new Map();

    for (const link of outboundLinks.slice(0, 30)) {
      const da = estimateDomainAuthority(link.domain);
      backlinks.push({
        sourceUrl: link.href,
        sourceDomain: link.domain,
        domainAuthority: da,
        anchorText: link.anchor,
        spamScore: 0,
        linkType: "dofollow",
        firstSeen: null,
      });
      if (!seen.has(link.domain)) {
        seen.add(link.domain);
        refDomainMap.set(link.domain, { domain: link.domain, domainAuthority: da, linkCount: 1 });
      } else {
        refDomainMap.get(link.domain).linkCount++;
      }
    }

    const referringDomains = [...refDomainMap.values()];

    // Competitor backlinks from competitor pages if provided
    const competitors = request.competitors || context.competitors || [];
    const competitorBacklinks = [];
    const compSeen = new Set();

    for (const comp of competitors.slice(0, 3)) {
      try {
        const compUrl = comp.startsWith("http") ? comp : `https://${comp}`;
        const compRes = await htmlFetch(compUrl, { timeout: 10000 });
        if (compRes.statusCode !== 200) continue;
        const compLinks = extractOutboundLinks(compRes.body, compUrl);
        for (const link of compLinks) {
          if (!compSeen.has(link.domain)) {
            compSeen.add(link.domain);
            competitorBacklinks.push({
              domain: link.domain,
              domainAuthority: estimateDomainAuthority(link.domain),
              linkCount: 1,
            });
          }
        }
      } catch { /* skip failed competitor */ }
    }

    return {
      status: "integration_connected",
      normalizedPayload: {
        domain,
        targetDA,
        backlinks,
        referringDomains,
        competitorBacklinks,
        _meta: { source: "local_estimate", pagesFetched: 1 + competitors.length },
      },
    };
  } catch (err) {
    return { status: "integration_error", reason: err.message, normalizedPayload: {} };
  }
}

// Returns a flat list of referring-domain objects { domain, domainAuthority, backlinks, doFollowBacklinks }
// that link to at least one competitor. The backlink-intelligence module compares this flat list
// against the target's own referringDomains to identify link-gap opportunities.
async function fetchCompetitorBacklinks(provider, apiKey, competitors = [], request = {}) {
  const seen = new Set();
  const flat = [];

  for (const competitor of competitors.slice(0, 3)) {
    try {
      let data = { backlinks: [], referringDomains: [] };
      if (provider === "ahrefs") data = await fetchAhrefs(apiKey, competitor, { ...request, limit: 100 });
      else if (provider === "semrush") data = await fetchSemrush(apiKey, competitor, { ...request, limit: 100 });
      else if (provider === "moz") data = await fetchMoz(apiKey, competitor, { ...request, limit: 100 });

      for (const rd of data.referringDomains) {
        const key = rd.domain;
        if (key && !seen.has(key)) {
          seen.add(key);
          flat.push({
            domain: rd.domain,
            domainAuthority: rd.domainAuthority || 0,
            backlinks: rd.backlinks || 0,
            doFollowBacklinks: rd.doFollowBacklinks || 0,
          });
        }
      }
    } catch {
      // skip failed competitor lookups — don't block the main result
    }
  }

  return flat;
}

async function collect(context = {}, request = {}) {
  const bl = context.backlinkCredentials || context.credentials?.backlinkProvider || {};
  const provider = (bl.provider || context.backlinkProvider || process.env.BACKLINK_PROVIDER || "").toLowerCase();
  const apiKey = bl.apiKey || bl.api_key || context.backlinkApiKey || process.env.BACKLINK_API_KEY || null;
  const target = bl.target || request.target || context.targetDomain || process.env.BACKLINK_TARGET || null;

  // Local fallback when no provider credentials
  if (!provider || !SUPPORTED_PROVIDERS.has(provider) || !apiKey || !target) {
    return collectLocal(context, request);
  }

  try {
    let data = { backlinks: [], referringDomains: [] };

    if (provider === "ahrefs") data = await fetchAhrefs(apiKey, target, request);
    else if (provider === "semrush") data = await fetchSemrush(apiKey, target, request);
    else if (provider === "moz") data = await fetchMoz(apiKey, target, request);

    const competitors = request.competitors || context.competitors || [];
    const competitorBacklinks = await fetchCompetitorBacklinks(provider, apiKey, competitors, request);

    return {
      status: "integration_connected",
      normalizedPayload: {
        domain: target,
        backlinks: data.backlinks,
        referringDomains: data.referringDomains,
        competitorBacklinks,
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
  const result = await collect(context, request);
  return { ...result, normalizedPayload: result.normalizedPayload || {} };
}

module.exports = {
  adapterName: ADAPTER_NAME,
  supportsCollection: true,
  isImplemented: true,
  collect,
  normalizeInput,
};
