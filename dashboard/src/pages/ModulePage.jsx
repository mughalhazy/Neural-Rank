import React, { useState, useEffect } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import { findModule, KEYWORD_MODULES, STUB_MODULES, MODULE_ENV_HINTS } from '../moduleConfig.js';
import { api } from '../api.js';
import ResultRenderer from '../components/ResultRenderer.jsx';

const CACHE_PREFIX = 'nr_module_';
const SITE_URL_KEY = 'nr_site_url';
const KEYWORD_KEY = 'nr_keyword';

const MODULE_DESCRIPTIONS = {
  review_analysis:          'Analyses app store reviews to surface trust signals, complaint patterns, and sentiment shifts. Requires manual review data input.',
  content_listing_insights: 'Fetches and analyses your site pages for content quality, listing clarity, and structural completeness.',
  keyword_analysis:         'Pulls GSC search analytics to identify keyword opportunities, position averages, and volume estimates.',
  rank_tracking:            'Tracks keyword positions via Google Search Console, showing clicks, impressions, and position trends.',
  competitor_analysis:      'Uses SERP data to identify which competitors are ranking for your target keywords.',
  optimization_layer:       'Crawls your site to identify content sections, gaps, and optimisation opportunities.',
  creative_messaging_layer: 'Analyses creative copy tone, CTA effectiveness, and messaging alignment. Requires manual asset input.',
  unified_workflow_layer:   'Synthesises outputs across all modules to generate a unified set of prioritised actions.',
  technical_seo_audit:      'Runs PageSpeed Insights to surface Core Web Vitals, performance scores, and technical issues.',
  on_page_seo_scorer:       'Crawls site pages to score titles, meta descriptions, H1 tags, and on-page structure.',
  backlink_intelligence:    'Analyses backlink profile via configured backlink provider.',
  eeat_signals:             'Crawls for trust signals: about page, contact info, SSL, privacy policy, author/team content.',
  search_intent_classifier: 'Uses GSC query data to classify search intent across your top-impression keywords.',
  serp_feature_analyzer:    'Queries SERP provider to detect featured snippets, PAA boxes, and rich results for your keywords.',
  topical_authority:        'Analyses URL structure and site content to measure topical depth and coverage gaps.',
  site_architecture:        'Maps internal link graph, page depth distribution, and crawl accessibility.',
  analytics_integration:    'Pulls GA4 traffic, conversion, and engagement data.',
  local_seo:                'Google Business Profile insights (opt-in). Requires Google Business Profile API credentials.',
};

export default function ModulePage() {
  const { moduleKey } = useParams();
  const { backendOnline = true } = useOutletContext() || {};
  const mod = findModule(moduleKey);
  const isStub = STUB_MODULES.has(moduleKey);
  const needsKeyword = KEYWORD_MODULES.has(moduleKey);
  const envHint = MODULE_ENV_HINTS[moduleKey];

  const [siteUrl, setSiteUrl] = useState(() => localStorage.getItem(SITE_URL_KEY) || '');
  const [keyword, setKeyword] = useState(() => localStorage.getItem(KEYWORD_KEY) || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CACHE_PREFIX + moduleKey) || 'null'); } catch { return null; }
  });

  // Reload cached result when module changes
  useEffect(() => {
    try {
      setResult(JSON.parse(localStorage.getItem(CACHE_PREFIX + moduleKey) || 'null'));
    } catch {
      setResult(null);
    }
    setError(null);
  }, [moduleKey]);

  function persistSiteUrl(v) {
    setSiteUrl(v);
    if (v) localStorage.setItem(SITE_URL_KEY, v);
  }

  function persistKeyword(v) {
    setKeyword(v);
    if (v) localStorage.setItem(KEYWORD_KEY, v);
  }

  async function run() {
    setLoading(true);
    setError(null);
    try {
      const moduleInput = {};
      const context = {};
      if (siteUrl) {
        moduleInput.websiteUrl = siteUrl;
        moduleInput.url = siteUrl;
        moduleInput.domain = siteUrl;
        context.siteUrl = siteUrl;
        context.targetUrl = siteUrl;
      }
      if (keyword) {
        moduleInput.keywords = [keyword];
        moduleInput.query = keyword;
        context.primaryKeyword = keyword;
        context.targetQuery = keyword;
      }

      const data = await api.runModule(moduleKey, moduleInput, context);
      const moduleResult = data || {};
      setResult(moduleResult);
      localStorage.setItem(CACHE_PREFIX + moduleKey, JSON.stringify(moduleResult));

      // Also update the dashboard cache
      try {
        const all = JSON.parse(localStorage.getItem('nr_last_run') || '{}');
        all[moduleKey] = moduleResult;
        localStorage.setItem('nr_last_run', JSON.stringify(all));
      } catch {}
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      {/* Module header */}
      <div className="module-header">
        <div className="module-eyebrow">Module · {mod.icon}</div>
        <h1 className="module-title">{mod.name}</h1>
        <p className="module-desc">{MODULE_DESCRIPTIONS[moduleKey] || mod.desc}</p>
      </div>

      {/* Stub notice */}
      {isStub && (
        <div style={{
          background: 'var(--c-stub-bg)',
          border: '1px solid #e9d5ff',
          borderRadius: 'var(--radius-sm)',
          padding: '14px 18px',
          marginBottom: 24,
          fontSize: 13,
          color: '#7c3aed',
        }}>
          <strong>Physical limitation:</strong> This module requires manual input data or a third-party integration
          that has no free automated source available. You can still run it — the backend will process any module
          input you supply.
        </div>
      )}

      {/* Env hint */}
      {envHint && (
        <div style={{
          background: 'var(--c-incomplete-bg)',
          border: '1px solid #fcd34d',
          borderRadius: 'var(--radius-sm)',
          padding: '12px 18px',
          marginBottom: 24,
          fontSize: 13,
          color: '#92400e',
        }}>
          <strong>Credentials required:</strong> {envHint}. Set these in your backend <code>.env</code> file.
        </div>
      )}

      {/* Run form */}
      <div className="run-form">
        <div className="run-form-title">Run Module</div>
        <div className="form-grid" style={{ gridTemplateColumns: needsKeyword ? '1fr 1fr' : '1fr' }}>
          <div className="form-field">
            <label className="form-label" htmlFor="siteUrl">Site URL</label>
            <input
              id="siteUrl"
              className="form-input"
              type="url"
              placeholder="https://yoursite.com"
              value={siteUrl}
              onChange={e => persistSiteUrl(e.target.value)}
            />
          </div>
          {needsKeyword && (
            <div className="form-field">
              <label className="form-label" htmlFor="keyword">Target Keyword</label>
              <input
                id="keyword"
                className="form-input"
                type="text"
                placeholder="e.g. seo tool"
                value={keyword}
                onChange={e => persistKeyword(e.target.value)}
              />
            </div>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-primary" onClick={run} disabled={loading || !backendOnline}
            title={!backendOnline ? 'Backend is offline — start the server first' : undefined}>
            {loading && <span className="spin" />}
            {loading ? 'Running…' : !backendOnline ? 'Backend offline' : `Run ${mod.name}`}
          </button>
          {result && (
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => { setResult(null); localStorage.removeItem(CACHE_PREFIX + moduleKey); }}
            >
              Clear result
            </button>
          )}
          {result && <span className="text-muted">Cached result shown below</span>}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div style={{
          background: 'var(--c-error-bg)',
          border: '1px solid #fecaca',
          borderRadius: 'var(--radius-sm)',
          padding: '14px 18px',
          marginBottom: 24,
          fontSize: 13,
          color: 'var(--c-error)',
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Results */}
      {result && (
        <div>
          <div className="result-section-title" style={{ marginBottom: 16 }}>Results</div>
          <ResultRenderer moduleKey={moduleKey} result={result} />
        </div>
      )}

      {!result && !loading && !error && (
        <div className="empty-state card" style={{ padding: '48px 24px' }}>
          <div className="empty-state-icon">{mod.icon}</div>
          <div className="empty-state-title">No results yet</div>
          <div className="empty-state-desc">
            {siteUrl ? 'Hit "Run" to collect live data for this module.' : 'Enter your site URL above and hit Run.'}
          </div>
        </div>
      )}
    </div>
  );
}
