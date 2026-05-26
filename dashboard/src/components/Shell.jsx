import React, { useState, useEffect, useCallback } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { MODULE_GROUPS } from '../moduleConfig.js';
import { api } from '../api.js';

const POLL_INTERVAL = 15000;

function BrandIcon() {
  return (
    <svg viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="6.5" cy="6.5" r="5" stroke="white" strokeWidth="2" />
      <circle cx="6.5" cy="6.5" r="2" fill="white" />
    </svg>
  );
}

export default function Shell() {
  const location = useLocation();
  const [health, setHealth] = useState(null);
  const [checking, setChecking] = useState(true);

  const fetchHealth = useCallback(() => {
    api.health()
      .then(d => { setHealth(d); setChecking(false); })
      .catch(() => { setHealth(null); setChecking(false); });
  }, []);

  useEffect(() => {
    fetchHealth();
    const id = setInterval(fetchHealth, POLL_INTERVAL);
    return () => clearInterval(id);
  }, [fetchHealth]);

  const backendStatus = checking ? 'checking'
    : health ? (health.status === 'ok' ? 'ok' : 'degraded')
    : 'offline';

  const backendOnline = backendStatus === 'ok' || backendStatus === 'degraded';

  const statusLabel = {
    ok: 'Backend online',
    degraded: 'Degraded',
    checking: 'Connecting…',
    offline: 'Backend offline',
  }[backendStatus];

  const currentTitle = (() => {
    if (location.pathname === '/') return 'Dashboard';
    if (location.pathname === '/run') return 'Run All Modules';
    if (location.pathname === '/settings') return 'Settings';
    const seg = location.pathname.split('/modules/')[1];
    if (seg) {
      const mod = MODULE_GROUPS.flatMap(g => g.modules).find(m => m.key === seg);
      return mod ? mod.name : seg;
    }
    return 'Neural Rank';
  })();

  return (
    <div className="shell">
      <aside className="sidebar">
        <NavLink to="/" className="sidebar-brand">
          <div className="sidebar-brand-dot"><BrandIcon /></div>
          <span className="sidebar-brand-name">Neural Rank</span>
        </NavLink>

        <nav className="sidebar-nav">
          <div className="nav-group">
            <NavLink to="/" end className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
              <HomeIcon />
              Dashboard
            </NavLink>
            <NavLink to="/run" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
              <RunIcon />
              Run All Modules
            </NavLink>
          </div>

          {MODULE_GROUPS.map(group => (
            <div className="nav-group" key={group.label}>
              <div className="nav-group-label">{group.label}</div>
              {group.modules.map(mod => (
                <NavLink
                  key={mod.key}
                  to={`/modules/${mod.key}`}
                  className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
                >
                  <span className="nav-icon" style={{ fontSize: 14 }}>{mod.icon}</span>
                  {mod.name}
                </NavLink>
              ))}
            </div>
          ))}

          <div className="nav-group">
            <div className="nav-group-label">System</div>
            <NavLink to="/settings" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
              <SettingsIcon />
              Settings
            </NavLink>
          </div>
        </nav>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <span className="topbar-title">{currentTitle}</span>
          <div className="topbar-backend-status">
            <div className={`status-dot ${backendStatus}`} />
            <span>{statusLabel}</span>
            {health && (
              <span style={{ color: 'var(--text-3)', marginLeft: 4 }}>
                · {health.activeModuleCount} modules active
              </span>
            )}
            {!backendOnline && !checking && (
              <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--c-error)', fontWeight: 600 }}>
                — run: node backend/src/server.js
              </span>
            )}
          </div>
        </header>

        {/* Offline banner */}
        {!backendOnline && !checking && (
          <div style={{
            background: 'var(--c-error-bg)',
            borderBottom: '1px solid #fecaca',
            padding: '10px 32px',
            fontSize: 13,
            color: 'var(--c-error)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}>
            <strong>Backend offline.</strong>
            Start it with: <code style={{ background: '#fee2e2', padding: '2px 8px', borderRadius: 4, fontSize: 12 }}>
              node backend/src/server.js
            </code>
            — then this banner clears automatically.
          </div>
        )}

        <main style={{ flex: 1 }}>
          <Outlet context={{ health, checking, backendOnline }} />
        </main>
      </div>
    </div>
  );
}

function HomeIcon() {
  return (
    <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 6.5L8 2l6 4.5V14a1 1 0 01-1 1H3a1 1 0 01-1-1V6.5z" />
      <path d="M6 15v-5h4v5" />
    </svg>
  );
}

function RunIcon() {
  return (
    <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="8" cy="8" r="6" />
      <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="8" cy="8" r="2.5" />
      <path d="M8 2v1.5M8 12.5V14M14 8h-1.5M3.5 8H2M12.2 3.8l-1 1M4.8 11.2l-1 1M12.2 12.2l-1-1M4.8 4.8l-1-1" />
    </svg>
  );
}
