import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Zap, Lock, Activity, ChevronRight, Circle } from 'lucide-react';
import { NrStatCard, NrAlertBanner, NrStatusBadge } from '../components/nr';
import { api } from '../api';
import { MODULE_GROUPS } from '../moduleConfig';

const NO_API_MODULES = new Set([
  'eeat_signals','on_page_seo_scorer','site_architecture','topical_authority',
  'content_listing_insights','optimization_layer','creative_messaging_layer',
  'unified_workflow_layer','keyword_analysis','search_intent_classifier',
]);

const SITE_URL_KEY = 'nr-site-url';

export default function Overview() {
  const navigate = useNavigate();
  const [health, setHealth]     = useState(null);
  const [url, setUrl]           = useState(() => localStorage.getItem(SITE_URL_KEY) || '');
  const [inputUrl, setInputUrl] = useState(() => localStorage.getItem(SITE_URL_KEY) || '');

  useEffect(() => {
    api.health().then(setHealth).catch(() => setHealth({ status: 'error' }));
  }, []);

  const handleSetUrl = () => {
    const trimmed = inputUrl.trim();
    if (!trimmed) return;
    setUrl(trimmed);
    localStorage.setItem(SITE_URL_KEY, trimmed);
  };

  const handleKey = e => { if (e.key === 'Enter') handleSetUrl(); };

  const backendOk    = health?.status === 'ok';
  const backendErr   = health?.status === 'error';
  const activeCount  = health?.activeModuleCount ?? 0;
  const liveCount    = NO_API_MODULES.size;
  const lockedCount  = Math.max(0, activeCount - liveCount);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>

      {/* ── Compact top bar ──────────────────────────────────────────────────── */}
      <div className="flex items-center gap-nr-3 px-nr-5 flex-wrap"
        style={{ borderBottom: '1px solid var(--surface-3)', height: 56, background: 'var(--primary)' }}>

        {/* Title + backend status */}
        <div className="flex items-center gap-nr-2 shrink-0">
          <h1 className="font-heading font-extrabold" style={{ fontSize: 17, color: '#ffffff', margin: 0 }}>
            NeuralRank SEO OS
          </h1>
          <span className="flex items-center gap-1 text-nr-xs px-2 py-0.5 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.15)',
              color: '#ffffff',
            }}>
            <Circle size={6} fill="currentColor" stroke="none" />
            {backendOk ? `${activeCount} modules` : backendErr ? 'Offline' : 'Connecting…'}
          </span>
        </div>

        {/* URL input — flex fills remaining space */}
        <div className="flex items-center gap-nr-2 flex-1" style={{ minWidth: 240 }}>
          <div className="relative flex-1" style={{ maxWidth: 400 }}>
            <Globe size={13} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-3)' }} />
            <input type="text" value={inputUrl}
              onChange={e => setInputUrl(e.target.value)} onKeyDown={handleKey}
              placeholder="Enter target domain…"
              className="w-full pl-7 pr-3 text-nr-sm rounded-nr-sm outline-none"
              style={{ height: 32, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.4)',
                color: '#fff', fontFamily: 'Work Sans, sans-serif' }}
              onFocus={e => e.target.style.borderColor = 'var(--primary)'}
              onBlur={e => e.target.style.borderColor = 'var(--surface-3)'}
            />
          </div>
          <button onClick={handleSetUrl}
            className="shrink-0 text-nr-xs font-semibold rounded-nr-sm px-nr-3 transition-opacity hover:opacity-90"
            style={{ height: 32, background: '#fff', color: 'var(--primary)', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', fontWeight: 700 }}>
            Set Target
          </button>
          {url && (
            <span className="text-nr-xs shrink-0 hidden md:inline" style={{ color: 'rgba(255,255,255,0.75)' }}>
              → <span style={{ color: '#fff', fontWeight: 600 }}>{url}</span>
            </span>
          )}
        </div>
      </div>

      {/* ── Backend offline banner ────────────────────────────────────────────── */}
      {backendErr && (
        <NrAlertBanner type="error" className="mx-nr-5 mt-nr-3"
          message="Backend not reachable"
          detail="Run: node backend/src/server.js in D:\Neural Rank" />
      )}

      {/* ── KPI bar ──────────────────────────────────────────────────────────── */}
      <div className="flex gap-nr-3 px-nr-5 py-nr-3 flex-wrap"
        style={{ borderBottom: '1px solid var(--surface-3)', background: 'var(--surface-0)' }}>
        <StatChip icon={Activity} label="Active Modules" value={backendOk ? activeCount : '—'}
          note={backendOk ? 'backend live' : 'connect backend'} />
        <StatChip icon={Zap}      label="Live Now"       value={liveCount}   note="no API keys" accent="green" />
        <StatChip icon={Lock}     label="Need API Keys"  value={backendOk ? lockedCount : '—'} note="credentials required" />
      </div>

      {/* ── Module groups ─────────────────────────────────────────────────────── */}
      <div className="p-nr-5">
        {MODULE_GROUPS.filter(g => g.label !== 'Local').map(group => (
          <div key={group.label} className="mb-nr-5">
            <p className="text-nr-xs font-semibold uppercase tracking-wider mb-nr-3"
              style={{ color: 'var(--text-3)', letterSpacing: '0.08em' }}>
              {group.label}
            </p>
            <div className="grid gap-nr-2"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
              {group.modules.map(mod => {
                const live = NO_API_MODULES.has(mod.key);
                return (
                  <button key={mod.key}
                    onClick={() => navigate(`/modules/${mod.key}`)}
                    className="text-left rounded-nr p-nr-3 flex items-center gap-nr-3 transition-all group"
                    style={{
                      background: 'var(--surface-1)',
                      border: '1px solid var(--surface-3)',
                      boxShadow: 'var(--shadow-sm)',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow)'}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow-sm)'}
                  >
                    <span className="text-xl shrink-0 w-8 text-center">{mod.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-nr-sm font-semibold truncate" style={{ color: 'var(--text-1)' }}>
                        {mod.name}
                      </p>
                      <p className="text-nr-xs truncate" style={{ color: 'var(--text-3)' }}>{mod.desc}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <NrStatusBadge status={live ? 'connected' : 'locked'} label={live ? 'Live' : 'API'} />
                      <ChevronRight size={13} className="transition-transform group-hover:translate-x-0.5"
                        style={{ color: 'var(--text-3)' }} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatChip({ icon: Icon, label, value, note, accent }) {
  const color = accent === 'green' ? 'var(--chart-success)' : 'var(--primary)';
  const bg    = accent === 'green' ? '#f0fdf4' : 'var(--primary-light)';
  return (
    <div className="flex items-center gap-nr-2 rounded-nr px-nr-3"
      style={{ height: 40, background: 'var(--surface-1)', border: '1px solid var(--surface-3)',
               boxShadow: 'var(--shadow-sm)' }}>
      <div className="flex items-center justify-center rounded-nr-sm"
        style={{ width: 28, height: 28, background: bg }}>
        <Icon size={14} style={{ color }} />
      </div>
      <div>
        <p className="text-nr-2xl font-extrabold font-heading leading-none" style={{ color: 'var(--text-1)' }}>
          {value}
        </p>
        <p className="text-nr-xs" style={{ color: 'var(--text-3)' }}>{note}</p>
      </div>
    </div>
  );
}
