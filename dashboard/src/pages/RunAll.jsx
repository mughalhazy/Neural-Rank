import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { api } from '../api.js';
import { ALL_MODULES, findModule } from '../moduleConfig.js';
import ResultRenderer from '../components/ResultRenderer.jsx';

const SITE_URL_KEY = 'nr_site_url';
const KEYWORD_KEY = 'nr_keyword';
const CACHE_KEY = 'nr_last_run';

export default function RunAll() {
  const { backendOnline = true } = useOutletContext() || {};
  const [siteUrl, setSiteUrl] = useState(() => localStorage.getItem(SITE_URL_KEY) || '');
  const [keyword, setKeyword] = useState(() => localStorage.getItem(KEYWORD_KEY) || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); } catch { return {}; }
  });
  const [expanded, setExpanded] = useState({});

  function toggle(key) {
    setExpanded(p => ({ ...p, [key]: !p[key] }));
  }

  function persistSiteUrl(v) {
    setSiteUrl(v);
    if (v) localStorage.setItem(SITE_URL_KEY, v);
  }

  function persistKeyword(v) {
    setKeyword(v);
    if (v) localStorage.setItem(KEYWORD_KEY, v);
  }

  async function runAll() {
    setLoading(true);
    setError(null);
    try {
      const context = {};
      if (siteUrl) { context.siteUrl = siteUrl; context.targetUrl = siteUrl; }
      if (keyword) { context.primaryKeyword = keyword; context.targetQuery = keyword; }

      const data = await api.runDefault(context);
      const moduleResults = data?.results || data || {};
      setResults(moduleResults);
      localStorage.setItem(CACHE_KEY, JSON.stringify(moduleResults));

      // Also update per-module cache
      for (const [k, v] of Object.entries(moduleResults)) {
        try { localStorage.setItem(`nr_module_${k}`, JSON.stringify(v)); } catch {}
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function runActivationAware() {
    setLoading(true);
    setError(null);
    try {
      const context = {};
      if (siteUrl) { context.siteUrl = siteUrl; context.targetUrl = siteUrl; }
      if (keyword) { context.primaryKeyword = keyword; context.targetQuery = keyword; }

      const data = await api.runActivationAware(context, {});
      const moduleResults = data?.results || data || {};
      setResults(moduleResults);
      localStorage.setItem(CACHE_KEY, JSON.stringify(moduleResults));
      for (const [k, v] of Object.entries(moduleResults)) {
        try { localStorage.setItem(`nr_module_${k}`, JSON.stringify(v)); } catch {}
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const moduleKeys = Object.keys(results).length > 0
    ? ALL_MODULES.map(m => m.key).filter(k => results[k] !== undefined)
    : [];

  const connected = moduleKeys.filter(k => {
    const s = results[k]?.status;
    return s === 'integration_connected' || s === 'ok';
  }).length;

  const notConnected = moduleKeys.filter(k => {
    const s = results[k]?.status;
    return s === 'integration_not_connected' || s === 'integration_incomplete';
  }).length;

  const errors = moduleKeys.filter(k => results[k]?.status === 'integration_error').length;

  return (
    <div className="page">
      <div className="module-header">
        <div className="module-eyebrow">Full Pipeline</div>
        <h1 className="module-title">Run All Modules</h1>
        <p className="module-desc">
          Runs the complete Neural Rank backend flow across all 18 modules simultaneously.
          Results are cached locally and shown below.
        </p>
      </div>

      {/* Run form */}
      <div className="run-form">
        <div className="run-form-title">Pipeline Context</div>
        <div className="form-grid">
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
          <div className="form-field">
            <label className="form-label" htmlFor="keyword">Primary Keyword</label>
            <input
              id="keyword"
              className="form-input"
              type="text"
              placeholder="e.g. seo analytics tool"
              value={keyword}
              onChange={e => persistKeyword(e.target.value)}
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-lg" onClick={runAll} disabled={loading || !backendOnline}
            title={!backendOnline ? 'Backend is offline — start the server first' : undefined}>
            {loading && <span className="spin" />}
            {loading ? 'Running all modules…' : !backendOnline ? 'Backend offline' : 'Run Default Flow'}
          </button>
          <button className="btn btn-secondary" onClick={runActivationAware} disabled={loading || !backendOnline}>
            Run Activation-Aware Flow
          </button>
          {Object.keys(results).length > 0 && (
            <button
              className="btn btn-ghost"
              onClick={() => { setResults({}); localStorage.removeItem(CACHE_KEY); }}
              disabled={loading}
            >
              Clear cache
            </button>
          )}
        </div>
        <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-3)' }}>
          Default Flow runs MVP + backend-active modules. Activation-Aware respects module gating.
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

      {/* Summary strip */}
      {moduleKeys.length > 0 && (
        <div className="split-3" style={{ marginBottom: 24 }}>
          <div className="card card-padded">
            <div className="data-cell-label">Modules Run</div>
            <div className="data-cell-value">{moduleKeys.length}</div>
          </div>
          <div className="card card-padded">
            <div className="data-cell-label">Collecting Data</div>
            <div className="data-cell-value" style={{ color: 'var(--c-connected)' }}>{connected}</div>
          </div>
          <div className="card card-padded">
            <div className="data-cell-label">Need Config</div>
            <div className="data-cell-value" style={{ color: notConnected > 0 ? 'var(--c-incomplete)' : 'var(--c-connected)' }}>
              {notConnected + errors}
            </div>
          </div>
        </div>
      )}

      {/* Results accordion */}
      {moduleKeys.length > 0 && (
        <div>
          <div className="result-section-title" style={{ marginBottom: 12 }}>
            Module Results
            <button
              className="btn btn-ghost btn-sm"
              style={{ marginLeft: 12 }}
              onClick={() => {
                const allOpen = moduleKeys.every(k => expanded[k]);
                const next = {};
                moduleKeys.forEach(k => { next[k] = !allOpen; });
                setExpanded(next);
              }}
            >
              {moduleKeys.every(k => expanded[k]) ? 'Collapse all' : 'Expand all'}
            </button>
          </div>
          <div className="run-result-list">
            {moduleKeys.map(key => {
              const mod = findModule(key);
              const res = results[key];
              const s = res?.status || '';
              const chipClass = s === 'integration_connected' || s === 'ok' ? 'chip-connected'
                : s === 'integration_error' ? 'chip-error'
                : s === 'integration_not_connected' ? 'chip-incomplete'
                : 'chip-stub';
              const chipLabel = s.replace(/^integration_/, '').replace(/_/g, ' ') || 'ok';

              return (
                <div className="run-result-item" key={key}>
                  <div
                    className="run-result-header"
                    onClick={() => toggle(key)}
                    style={{ userSelect: 'none' }}
                  >
                    <span style={{ fontSize: 15 }}>{mod.icon}</span>
                    <span className="run-result-name">{mod.name}</span>
                    <span className={`chip ${chipClass}`}>{chipLabel}</span>
                    <span style={{ color: 'var(--text-3)', fontSize: 13, marginLeft: 4 }}>
                      {expanded[key] ? '▲' : '▼'}
                    </span>
                  </div>
                  {expanded[key] && (
                    <div className="run-result-body" style={{ paddingTop: 16 }}>
                      <ResultRenderer moduleKey={key} result={res} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {moduleKeys.length === 0 && !loading && !error && (
        <div className="empty-state card" style={{ padding: '48px 24px' }}>
          <div className="empty-state-icon">▶</div>
          <div className="empty-state-title">No pipeline results yet</div>
          <div className="empty-state-desc">
            Enter your site URL above and click "Run Default Flow" to start.
          </div>
        </div>
      )}
    </div>
  );
}
