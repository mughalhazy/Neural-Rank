const http = require("node:http");
const https = require("node:https");
const { URL } = require("node:url");

const DEFAULT_TIMEOUT = 12000;
const MAX_REDIRECTS = 4;
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;

function fetchUrl(rawUrl, options = {}) {
  return new Promise((resolve, reject) => {
    let parsed;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return reject(new Error(`Invalid URL: ${rawUrl}`));
    }

    const lib = parsed.protocol === "https:" ? https : http;
    const redirectCount = options._redirectCount || 0;

    const req = lib.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || (parsed.protocol === "https:" ? 443 : 80),
        path: parsed.pathname + parsed.search,
        method: "GET",
        headers: {
          "User-Agent": "NeuralRank/1.0 (owner-crawler; single-site)",
          Accept: "text/html,application/xhtml+xml,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.9",
          "Accept-Encoding": "identity",
          Connection: "close",
        },
        timeout: options.timeout || DEFAULT_TIMEOUT,
      },
      (res) => {
        if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
          if (redirectCount >= MAX_REDIRECTS) {
            res.resume();
            return reject(new Error("Max redirects exceeded"));
          }
          let redirectUrl;
          try {
            redirectUrl = new URL(res.headers.location, rawUrl).toString();
          } catch {
            res.resume();
            return reject(new Error(`Bad redirect location: ${res.headers.location}`));
          }
          res.resume();
          return resolve(fetchUrl(redirectUrl, { ...options, _redirectCount: redirectCount + 1 }));
        }

        const chunks = [];
        let totalBytes = 0;

        res.on("data", (chunk) => {
          totalBytes += chunk.length;
          if (totalBytes > MAX_RESPONSE_BYTES) {
            req.destroy();
            return;
          }
          chunks.push(chunk);
        });

        res.on("end", () => {
          resolve({ statusCode: res.statusCode, body: Buffer.concat(chunks).toString("utf8"), finalUrl: rawUrl });
        });

        res.on("error", reject);
      },
    );

    req.on("error", reject);
    req.on("timeout", () => {
      req.destroy();
      reject(new Error(`Timeout fetching ${rawUrl}`));
    });
    req.end();
  });
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, " ");
}

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&nbsp;/g, " ");
}

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? decodeEntities(stripTags(m[1])).trim() : "";
}

function extractMeta(html, name) {
  const p1 = new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']([^"']*)["']`, "i");
  const p2 = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+name=["']${name}["']`, "i");
  const m = html.match(p1) || html.match(p2);
  return m ? decodeEntities(m[1]).trim() : "";
}

function extractH1(html) {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  return m ? decodeEntities(stripTags(m[1])).trim() : "";
}

function extractHeadings(html, tag) {
  const pattern = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi");
  return [...html.matchAll(pattern)]
    .map((m) => decodeEntities(stripTags(m[1])).trim())
    .filter(Boolean);
}

function extractBodyText(html) {
  const cleaned = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<nav[\s\S]*?<\/nav>/gi, "")
    .replace(/<header[\s\S]*?<\/header>/gi, "")
    .replace(/<footer[\s\S]*?<\/footer>/gi, "");
  return decodeEntities(stripTags(cleaned)).replace(/\s+/g, " ").trim();
}

function extractInternalLinks(html, baseUrl) {
  let baseHost;
  try {
    baseHost = new URL(baseUrl).hostname;
  } catch {
    return [];
  }

  const links = [];
  const pattern = /<a[^>]+href=["']([^"'#][^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi;

  for (const m of html.matchAll(pattern)) {
    try {
      const resolved = new URL(m[1], baseUrl);
      if (resolved.hostname === baseHost) {
        links.push({
          href: resolved.href,
          anchorText: decodeEntities(stripTags(m[2])).trim(),
        });
      }
    } catch {
      // skip malformed
    }
  }

  return links;
}

function extractImageAlts(html) {
  return [...html.matchAll(/<img[^>]+alt=["']([^"']*)["']/gi)].map((m) =>
    decodeEntities(m[1]).trim(),
  );
}

function countImages(html) {
  return (html.match(/<img[^>]*>/gi) || []).length;
}

function parsePage(html, url) {
  const title = extractTitle(html);
  const metaDescription = extractMeta(html, "description");
  const h1 = extractH1(html);
  const h2s = extractHeadings(html, "h2");
  const h3s = extractHeadings(html, "h3");
  const bodyContent = extractBodyText(html);
  const wordCount = bodyContent.split(/\s+/).filter(Boolean).length;
  const internalLinks = extractInternalLinks(html, url);
  const imageAlts = extractImageAlts(html);
  const totalImages = countImages(html);

  return { url, title, metaDescription, h1, h2s, h3s, bodyContent, wordCount, internalLinks, imageAlts, totalImages, rawHtml: html };
}

async function fetchSitemapUrls(siteUrl, maxUrls = 100) {
  const base = siteUrl.replace(/\/$/, "");
  const candidates = [`${base}/sitemap.xml`, `${base}/sitemap_index.xml`];

  try {
    const robots = await fetchUrl(`${base}/robots.txt`, { timeout: 6000 });
    if (robots.statusCode === 200) {
      const m = robots.body.match(/^Sitemap:\s*(.+)$/im);
      if (m) candidates.unshift(m[1].trim());
    }
  } catch {
    // ignore
  }

  for (const candidate of candidates) {
    try {
      const res = await fetchUrl(candidate, { timeout: 8000 });
      if (res.statusCode !== 200) continue;

      if (res.body.includes("<sitemapindex")) {
        const nested = [...res.body.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
        const all = [];
        for (const nestedUrl of nested.slice(0, 3)) {
          try {
            const nr = await fetchUrl(nestedUrl, { timeout: 8000 });
            if (nr.statusCode === 200) {
              all.push(...[...nr.body.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim()));
            }
          } catch {
            // skip
          }
          if (all.length >= maxUrls) break;
        }
        return filterByHost(all, base).slice(0, maxUrls);
      }

      const urls = [...res.body.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
      return filterByHost(urls, base).slice(0, maxUrls);
    } catch {
      // try next
    }
  }

  return [];
}

function filterByHost(urls, base) {
  let baseHost;
  try {
    baseHost = new URL(base).hostname;
  } catch {
    return [];
  }
  return urls.filter((u) => {
    try {
      return new URL(u).hostname === baseHost;
    } catch {
      return false;
    }
  });
}

async function crawlPages(urls, concurrency = 5) {
  const results = [];
  for (let i = 0; i < urls.length; i += concurrency) {
    const batch = urls.slice(i, i + concurrency);
    const settled = await Promise.allSettled(
      batch.map(async (url) => {
        const res = await fetchUrl(url, { timeout: 10000 });
        if (res.statusCode !== 200) return null;
        return parsePage(res.body, url);
      }),
    );
    for (const r of settled) {
      if (r.status === "fulfilled" && r.value) results.push(r.value);
    }
  }
  return results;
}

function resolveSiteUrl(context = {}, request = {}) {
  const raw =
    request.url ||
    context.siteUrl ||
    context.targetUrl ||
    context.targetDomain ||
    process.env.SITE_URL ||
    null;
  if (!raw) return null;
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
}

module.exports = { fetchUrl, parsePage, fetchSitemapUrls, crawlPages, resolveSiteUrl, extractBodyText };
