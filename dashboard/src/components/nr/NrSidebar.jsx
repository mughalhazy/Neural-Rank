import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sun, Moon } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useTheme } from '../../context/ThemeContext';

export function NrSidebar({ groups = [], logo, className }) {
  const [collapsed, setCollapsed] = useState(false);
  const { dark, toggle } = useTheme();

  return (
    <aside
      className={cn('flex flex-col shrink-0 transition-all duration-200', className)}
      style={{
        width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
        background: 'var(--surface-1)',
        borderRight: '1px solid var(--surface-3)',
        height: '100vh',
        position: 'sticky',
        top: 0,
        overflowY: 'auto',
        overflowX: 'hidden',
      }}>

      {/* Logo */}
      <div className="flex items-center justify-between px-nr-4 py-nr-4 shrink-0"
        style={{ borderBottom: '1px solid var(--surface-2)', height: 56 }}>
        {!collapsed && (
          <span className="font-heading font-extrabold text-nr-lg tracking-tight"
            style={{ color: 'var(--primary)' }}>
            {logo || 'NeuralRank'}
          </span>
        )}
        <button onClick={() => setCollapsed(c => !c)}
          className="ml-auto flex items-center justify-center rounded-nr-sm hover:opacity-70 transition-opacity"
          style={{ width: 28, height: 28, background: 'var(--surface-2)', border: 'none', cursor: 'pointer', color: 'var(--text-3)', flexShrink: 0 }}>
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Nav groups */}
      <nav className="flex-1 py-nr-3 overflow-y-auto">
        {groups.map((group, gi) => (
          <div key={gi} style={{ marginBottom: 'var(--sidebar-group-gap)' }}>
            {!collapsed && group.label && (
              <p className="px-nr-4 mb-1 text-nr-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-3)', letterSpacing: '0.08em' }}>
                {group.label}
              </p>
            )}
            {group.items.map((item, ii) => (
              <NavLink key={ii} to={item.href}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) => cn(
                  'flex items-center gap-nr-3 px-nr-4 font-medium text-nr-sm transition-colors relative',
                  isActive ? 'font-semibold' : 'hover:opacity-80'
                )}
                style={({ isActive }) => ({
                  height: 'var(--sidebar-item-height)',
                  color: isActive ? 'var(--primary)' : 'var(--text-2)',
                  background: isActive ? 'var(--primary-light)' : 'transparent',
                  borderRight: isActive ? '2px solid var(--primary)' : '2px solid transparent',
                  fontSize: 'var(--sidebar-font-size)',
                })}>
                {item.icon && (
                  <item.icon size={parseInt('var(--sidebar-icon-size)') || 18}
                    style={{ flexShrink: 0 }} />
                )}
                {!collapsed && (
                  <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                      <span className="text-nr-xs px-1.5 py-0.5 rounded-full"
                        style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer: theme toggle */}
      <div className="shrink-0 px-nr-4 py-nr-3" style={{ borderTop: '1px solid var(--surface-2)' }}>
        <button onClick={toggle}
          className="flex items-center gap-nr-2 w-full rounded-nr-sm px-nr-3 hover:opacity-70 transition-opacity"
          style={{ height: 'var(--sidebar-item-height)', background: 'var(--surface-2)', border: 'none', cursor: 'pointer', color: 'var(--text-2)', fontSize: 'var(--sidebar-font-size)' }}>
          {dark ? <Sun size={15} /> : <Moon size={15} />}
          {!collapsed && <span className="text-nr-sm font-medium">{dark ? 'Light mode' : 'Dark mode'}</span>}
        </button>
      </div>
    </aside>
  );
}
