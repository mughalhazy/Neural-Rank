import React, { useState } from 'react';
import { api } from '../api.js';

const ENV_VARS = [
  {
    group: 'Core',
    vars: [
      { key: 'SITE_URL', required: true, desc: 'Your website URL. Used by all HTML-fetch adapters (on-page SEO, E-E-A-T, site architecture, etc.).' },
    ],
  },
  {
    group: 'Google Search Console (free)',
    vars: [
      { key: 'GSC_ACCESS_TOKEN', required: true, desc: 'OAuth2 access token from Google Search Console. Enables rank_tracking, keyword_analysis, search_intent_classifier.' },
      { key: 'GSC_SITE_URL', required: true, desc: 'Your GSC property URL e.g. https://yoursite.com/ or sc-domain:yoursite.com' },
    ],
  },
  {
    group: 'Google Analytics 4 (free)',
    vars: [
      { key: 'GA4_ACCESS_TOKEN', required: false, desc: 'OAuth2 access token for GA4 Data API.' },
      { key: 'GA4_PROPERTY_ID', required: false, desc: 'GA4 property ID in format properties/123456789.' },
    ],
  },
  {
    group: 'PageSpeed Insights (free)',
    vars: [
      { key: 'PAGESPEED_API_KEY', required: false, desc: 'Free API key from Google Cloud Console. Enables technical_seo_audit. Works without a key at lower quota.' },
    ],
  },
  {
    group: 'SERP Provider (serp_feature_analyzer, competitor_analysis)',
    vars: [
      { key: 'SERP_PROVIDER', required: false, desc: 'Provider name: serperdev, valueserp, or serpapi.' },
      { key: 'SERP_API_KEY', required: false, desc: 'API key for the chosen SERP provider. Free tiers available on all three.' },
    ],
  },
  {
    group: 'Backlink Provider (backlink_intelligence)',
    vars: [
      { key: 'BACKLINK_PROVIDER', required: false, desc: 'Provider name: moz, ahrefs, or semrush.' },
      { key: 'BACKLINK_API_KEY', required: false, desc: 'API key for the chosen backlink provider.' },
    ],
  },
  {
    group: 'Local SEO — opt-in only',
    vars: [
      { key: 'GOOGLE_BUSINESS_PROFILE_CLIENT_ID', required: false, desc: 'OAuth2 client ID for Google Business Profile API.' },
      { key: 'GOOGLE_BUSINESS_PROFILE_CLIENT_SECRET', required: false, desc: 'OAuth2 client secret for Google Business Profile API.' },
    ],
  },
];

export default function Settings() {
  const [healthResult, setHealthResult] = useState(null);
  const [checking, setChecking] = useState(false);

  async function checkBackend() {
    setChecking(true);
    setHealthResult(null);
    try {
      const d = await api.health();
      setHealthResult({ ok: true, data: d });
    } catch (err) {
      setHealthResult({ ok: false, error: err.message });
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="page">
      <div className="module-header">
        <div className="module-eyebrow">Configuration</div>
        <h1 className="module-title">Settings</h1>
        <p className="module-desc">
          Environment variables required by the backend. Set these in <code>backend/.env</code> or your Render dashboard.
          Never commit secrets to git.
        </p>
      </div>

      {/* Backend health check */}
      <div className="card card-padded" style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Backend Connection</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13, color: 'var(--text-2)' }}>
            API base: <code style={{ fontSize: 12, background: 'var(--surface-2)', padding: '2px 6px', borderRadius: 4 }}>
              {import.meta.env.VITE_API_BASE || '/v1'}
            </code>
          </span>
          <button className="btn btn-secondary btn-sm" onClick={checkBackend} disabled={checking}>
            {checking && <span className="spin" />}
            {checking ? 'Checking…' : 'Test connection'}
          </button>
        </div>
        {healthResult && (
          <div style={{
            marginTop: 12,
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            background: healthResult.ok ? 'var(--c-connected-bg)' : 'var(--c-error-bg)',
            color: healthResult.ok ? 'var(--c-connected)' : 'var(--c-error)',
            fontSize: 13,
          }}>
            {healthResult.ok
              ? `✓ Connected — backend ${healthResult.data.status}, ${healthResult.data.activeModuleCount} modules active`
              : `✗ ${healthResult.error}`
            }
          </div>
        )}
      </div>

      {/* Environment variables */}
      {ENV_VARS.map(group => (
        <div className="settings-section" key={group.group}>
          <div className="settings-section-title">{group.group}</div>
          {group.vars.map(v => (
            <div className="env-row" key={v.key}>
              <div className="env-key">{v.key}</div>
              <div className="env-desc">
                {v.required && <span className="env-required">[Required] </span>}
                {v.desc}
              </div>
            </div>
          ))}
        </div>
      ))}

      <div className="card card-padded" style={{ background: 'var(--accent-light)', border: '1px solid var(--accent-muted)' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent)', marginBottom: 8 }}>
          Free tier summary
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>
          <strong>Zero-cost modules (14):</strong> content_listing_insights, on_page_seo_scorer, eeat_signals,
          site_architecture, topical_authority, optimization_layer — these crawl your site directly with no API keys.
          rank_tracking, keyword_analysis, search_intent_classifier, analytics_integration, technical_seo_audit
          require free Google OAuth tokens. serp_feature_analyzer + competitor_analysis require a free-tier SERP key.
          backlink_intelligence requires a free backlink API tier.
          <br /><br />
          <strong>Stub modules (4):</strong> review_analysis (no free app store API), creative_messaging_layer
          (needs user assets), unified_workflow_layer (synthesises other modules), local_seo (deferred OAuth).
        </div>
      </div>
    </div>
  );
}
