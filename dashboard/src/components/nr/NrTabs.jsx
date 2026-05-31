import { cn } from '../../lib/utils';

export function NrTabs({ tabs = [], active, onChange, className }) {
  return (
    <div className={cn('flex gap-0 border-b', className)} style={{ borderColor: 'var(--surface-3)' }}>
      {tabs.map(tab => {
        const isActive = active === tab.id;
        return (
          <button key={tab.id}
            onClick={() => onChange?.(tab.id)}
            className={cn(
              'px-nr-4 py-nr-2 text-nr-sm font-medium transition-colors relative',
              'hover:opacity-80'
            )}
            style={{
              color: isActive ? 'var(--primary)' : 'var(--text-3)',
              borderBottom: isActive ? '2px solid var(--primary)' : '2px solid transparent',
              marginBottom: -1,
              background: 'none',
              cursor: 'pointer',
            }}>
            {tab.icon && <tab.icon size={13} className="inline mr-1 -mt-0.5" />}
            {tab.label}
            {tab.count !== undefined && (
              <span className="ml-1.5 text-nr-xs px-1 rounded"
                style={{ background: isActive ? 'var(--primary-light)' : 'var(--surface-2)',
                         color: isActive ? 'var(--primary)' : 'var(--text-3)' }}>
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
