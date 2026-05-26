const { fetchUrl, parsePage, resolveSiteUrl } = require("./html-fetcher");

const ADAPTER_NAME = "eeatSignalsAdapter";

const ABOUT_SLUGS = ["/about", "/about-us", "/our-team", "/team", "/who-we-are", "/about-me"];
const CONTACT_SLUGS = ["/contact", "/contact-us", "/get-in-touch", "/reach-us"];
const TRUST_SLUGS = [
  { slug: "/privacy-policy", type: "privacy_policy" },
  { slug: "/privacy", type: "privacy_policy" },
  { slug: "/terms", type: "terms_of_service" },
  { slug: "/terms-of-service", type: "terms_of_service" },
  { slug: "/terms-and-conditions", type: "terms_of_service" },
];

const EMAIL_PATTERN = /[\w.+-]+@[\w-]+\.[a-zA-Z]{2,}/;
const PHONE_PATTERN = /(\+\d[\d\s\-().]{7,}\d|\(\d{3}\)\s?\d{3}[-.\s]?\d{4})/;
const ADDRESS_PATTERN = /\d{1,5}\s[\w\s]{3,30}(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Way|Court|Ct)/i;

async function tryFetch(base, slugs) {
  for (const slug of slugs) {
    try {
      const res = await fetchUrl(`${base}${slug}`, { timeout: 8000 });
      if (res.statusCode === 200 && res.body.length > 200) {
        return { url: `${base}${slug}`, body: res.body, page: parsePage(res.body, `${base}${slug}`) };
      }
    } catch {
      // try next
    }
  }
  return null;
}

async function collect(context = {}, request = {}) {
  const rawUrl = resolveSiteUrl(context, request);

  if (!rawUrl) {
    return {
      status: "integration_not_connected",
      moduleKey: "eeat_signals",
      reason: "No site URL provided. Set SITE_URL env var or pass siteUrl in context.",
      normalizedPayload: {},
    };
  }

  try {
    const { URL } = require("node:url");
    const parsed = new URL(rawUrl);
    const base = `${parsed.protocol}//${parsed.hostname}`;
    const isHttps = parsed.protocol === "https:";

    const [aboutResult, contactResult, homepageResult] = await Promise.allSettled([
      tryFetch(base, ABOUT_SLUGS),
      tryFetch(base, CONTACT_SLUGS),
      fetchUrl(rawUrl, { timeout: 10000 }),
    ]);

    const about = aboutResult.status === "fulfilled" ? aboutResult.value : null;
    const contact = contactResult.status === "fulfilled" ? contactResult.value : null;
    const homepage = homepageResult.status === "fulfilled" && homepageResult.value?.statusCode === 200
      ? homepageResult.value
      : null;

    // Detect trust signals from homepage HTML
    const trustSignals = [];
    if (isHttps) trustSignals.push({ type: "ssl_cert", value: true });

    if (homepage) {
      const homeLower = homepage.body.toLowerCase();
      if (homeLower.includes("privacy-policy") || homeLower.includes("privacy policy")) {
        trustSignals.push({ type: "privacy_policy", value: true });
      }
      if (homeLower.includes("terms-of-service") || homeLower.includes("terms and conditions") || homeLower.includes("/terms")) {
        trustSignals.push({ type: "terms_of_service", value: true });
      }
    }

    // Optionally check explicit trust slug existence
    for (const { slug, type } of TRUST_SLUGS) {
      if (trustSignals.some((s) => s.type === type)) continue;
      try {
        const res = await fetchUrl(`${base}${slug}`, { timeout: 5000 });
        if (res.statusCode === 200) {
          trustSignals.push({ type, value: true });
          break; // found one of this type
        }
      } catch {
        // ignore
      }
    }

    // About page analysis
    const aboutPage = about
      ? {
          exists: true,
          wordCount: about.page.wordCount,
          hasTeamSection: /team|staff|meet|our people/i.test(about.body),
          hasCompanyHistory: /founded|established|history|since \d{4}|years? of/i.test(about.body),
        }
      : { exists: false, wordCount: 0, hasTeamSection: false, hasCompanyHistory: false };

    // Contact page analysis
    const contactPage = contact
      ? {
          exists: true,
          hasEmail: EMAIL_PATTERN.test(contact.body),
          hasPhone: PHONE_PATTERN.test(contact.body),
          hasAddress: ADDRESS_PATTERN.test(contact.body),
        }
      : { exists: false, hasEmail: false, hasPhone: false, hasAddress: false };

    // Build pages array from homepage (simplified EEAT page signals)
    const pages = homepage
      ? [
          {
            url: rawUrl,
            hasAuthorBio: /author|written by|by [A-Z]/i.test(homepage.body),
            authorCredentials: [],
            hasByline: /by [A-Z][a-z]+ [A-Z][a-z]+|author:/i.test(homepage.body),
            bodyContent: parsePage(homepage.body, rawUrl).bodyContent,
          },
        ]
      : [];

    return {
      status: "integration_connected",
      normalizedPayload: {
        pages,
        aboutPage,
        contactPage,
        trustSignals,
        externalCitations: [],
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
