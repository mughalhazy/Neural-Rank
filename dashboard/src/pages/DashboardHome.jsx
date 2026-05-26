import React, { useState, useEffect } from 'react';
import { useOutletContext, useNavigate, Link } from 'react-router-dom';
import { MODULE_GROUPS, ALL_MODULES, STUB_MODULES } from '../moduleConfig.js';

const CACHE_KEY = 'nr_last_run';

function getPriority(result) {
  if (!result) return 0;
  const s = result.status;
  if (s === 'integration_error') return 3;
  if (s === 'integration_not_connected' || s === 'integration_incomplete') return 2;
  if (s === 'integration_connected' || s === 'ok') return 1;
  return 0;
}

function getStatusVariant(result) {
  if (!result) return 'idle';
  const s = result.status;
  if (s === 'integration_connected' || s === 'ok') return 'connected';
  if (s === 'integration_error') return 'error';
  if (s === 'integration_not_connected') return 'incomplete';
  if (s === 'integration_incomplete') return 'stub';
  return 'idle';
}

function getStatusLabel(result) {
  if (!result) return 'Not run';
  const s = result.status || '';
  return s.replace(/^integration_/, '').replace(/_/g, ' ') || 'ok';
}

function ModuleCard({ mod, result }) {
  const variant = getStatusVariant(result);
  const label = getStatusLabel(result);
  const isStub = STUB_MODULES.has(mod.key);

  const iconBg = {
    connected:  'var(--c-connected-bg)',
    error:      'var(--c-error-bg)',
    incomplete: 'var(--c-incomplete-bg)',
    stub:       'var(--c-stub-bg)',
    idle:       'var(--surface-2)',
  }[variant];

  return (
    <Link to={`/modules/${mod.key}`} className="module-card" style={{ textDecoration: 'none' }}>
      <div className="module-card-icon" style={{ background: iconBg }}>
        {mod.icon}
      </div>
      <div className="module-card-body">
        <div className="module-card-name">{mod.name}</div>
        <div className="module-card-sub">
          {result ? label : isStub ? 'stub — manual input' : 'not yet run'}
        </div>
      </div>
      <div className={`nav-status-dot ${variant}`} />
    </Link>
  );
}

function PriorityBars({ results }) {
  const items = ALL_MODULES
    .map(m => ({ mod: m, score: getPriority(results[m.key]) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📊</div>
        <div className="empty-state-title">No run data yet</div>
        <div className="empty-state-desc">Run modules to see the priority stack</div>
      </div>
    );
  }

  const maxScore = 3;
  const labelFor = (score) => ({ 3: 'Error', 2: 'Not connected', 1: 'Connected' }[score] || '');

  return (
    <div className="priority-stack">
      {items.map(({ mod, score }) => (
        <div className="pstack-row" key={mod.key}>
          <div className="pstack-label">
            <span>{mod.name}</span>
            <span style={{ color: score === 3 ? 'var(--c-error)' : score === 2 ? 'var(--c-incomplete)' : 'var(--c-connected)' }}>
              {labelFor(score)}
            </span>
          </div>
          <div className="pstack-bar-bg">
            <div
              className="pstack-bar-fill"
              style={{
                width: `${(score / maxScore) * 100}%`,
                background: score === 3 ? 'var(--c-error)' : score === 2 ? 'var(--c-incomplete)' : 'var(--c-connected)',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function CrossModuleSummary({ results }) {
  const errors = ALL_MODULES.filter(m => results[m.key]?.status === 'integration_error');
  const unconnected = ALL_MODULES.filter(m =>
    results[m.key]?.status === 'integration_not_connected' || results[m.key]?.status === 'integration_incomplete'
  );
  const connected = ALL_MODULES.filter(m =>
    results[m.key]?.status === 'integration_connected' || results[m.key]?.status === 'ok'
  );

  if (Object.keys(results).length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">◎</div>
        <div className="empty-state-title">No modules run yet</div>
        <div className="empty-state-desc">Use "Run All Modules" or run individual modules</div>
      </div>
    );
  }

  const rows = [];
  if (errors.length > 0) rows.push({ label: 'Errors', copy: errors.map(m => m.name).join(', '), chip: 'chip-critical', chipLabel: 'Error' });
  if (unconnected.length > 0) rows.push({ label: 'Not connected', copy: `${unconnected.length} module${unconnected.length !== 1 ? 's' : ''} need credentials`, chip: 'chip-medium', chipLabel: 'Config' });
  if (connected.length > 0) rows.push({ label: 'Collecting data', copy: `${connected.length} module${connected.length !== 1 ? 's' : ''} returning live data`, chip: 'chip-connected', chipLabel: 'Active' });

  return (
    <div>
      {rows.map((r, i) => (
        <div className="list-row" key={i}>
          <div className="list-row-body">
            <div className="list-row-title">{r.label}</div>
            <div className="list-row-copy">{r.copy}</div>
          </div>
          <span className={`chip ${r.chip}`}>{r.chipLabel}</span>
        </div>
      ))}
    </div>
  );
}

export default function DashboardHome() {
  const { health } = useOutletContext();
  const navigate = useNavigate();
  const [results, setResults] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); } catch { return {}; }
  });

  const runCount = Object.keys(results).length;
  const connectedCount = Object.values(results).filter(r => r?.status === 'integration_connected' || r?.status === 'ok').length;
  const errorCount = Object.values(results).filter(r => r?.status === 'integration_error').length;

  const topAction = (() => {
    if (errorCount > 0) return { label: 'Fix module errors first', detail: `${errorCount} module${errorCount !== 1 ? 's' : ''} returned errors — check credentials or connectivity.` };
    if (runCount === 0) return { label: 'Run your first analysis', detail: 'Enter your site URL, hit "Run All Modules" to collect live data across all 18 modules.' };
    if (connectedCount < 5) return { label: 'Connect more data sources', detail: 'Add GSC, GA4, and PageSpeed API keys to unlock automated data collection.' };
    return { label: 'Review top priority insights', detail: 'Modules are collecting data. Browse individual module pages for insight details and action steps.' };
  })();

  return (
    <div className="page">
      {/* Header */}
      <div className="dash-header">
        <div className="dash-eyebrow">Home / Command</div>
        <h1 className="dash-title">Start with the one task that moves growth.</h1>
        <p className="dash-subtitle">System state, top priority, and next best action — all in one view.</p>
      </div>

      {/* Hero */}
      <div className="hero-block">
        <div className="hero-pill">Top action now</div>
        <div className="hero-value">{topAction.label}</div>
        <p className="hero-explain">{topAction.detail}</p>
        <div className="hero-actions">
          <button className="btn btn-white" onClick={() => navigate('/run')}>
            Run All Modules
          </button>
          <button className="btn btn-white-outline" onClick={() => navigate('/settings')}>
            Configure Credentials
          </button>
        </div>
      </div>

      {/* Health stats */}
      {health && (
        <div className="split-3 mb-24">
          <div className="card card-padded">
            <div className="data-cell-label">Active Modules</div>
            <div className="data-cell-value">{health.activeModuleCount || '—'}</div>
            <div className="data-cell-sub">of 18 total</div>
          </div>
          <div className="card card-padded">
            <div className="data-cell-label">Data Collecting</div>
            <div className="data-cell-value">{connectedCount}</div>
            <div className="data-cell-sub">{runCount > 0 ? `from ${runCount} run modules` : 'run modules to see'}</div>
          </div>
          <div className="card card-padded">
            <div className="data-cell-label">Backend DB</div>
            <div className="data-cell-value" style={{ fontSize: 16 }}>
              {health.checks?.db === 'pass' ? '✓ Pass' : health.checks?.db || '—'}
            </div>
            <div className="data-cell-sub">{health.status}</div>
          </div>
        </div>
      )}

      {/* Cross-module summary + Priority stack */}
      <div className="split-2">
        <div className="card card-padded">
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-1)', marginBottom: 12 }}>
            Cross-module summary
          </div>
          <CrossModuleSummary results={results} />
        </div>
        <div className="card card-padded">
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-1)', marginBottom: 12 }}>
            Priority stack
          </div>
          <PriorityBars results={results} />
          {runCount > 0 && (
            <div style={{ marginTop: 16 }}>
              <Link to="/run" className="btn btn-secondary btn-sm">View full run results →</Link>
            </div>
          )}
        </div>
      </div>

      {/* All modules grid */}
      <div style={{ marginBottom: 12 }}>
        <div className="result-section-title">All Modules</div>
      </div>
      {MODULE_GROUPS.map(group => (
        <div key={group.label} style={{ marginBottom: 20 }}>
          <div className="nav-group-label" style={{ marginBottom: 8 }}>{group.label}</div>
          <div className="module-status-grid">
            {group.modules.map(mod => (
              <ModuleCard key={mod.key} mod={mod} result={results[mod.key]} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
