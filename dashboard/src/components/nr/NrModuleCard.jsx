import { cn } from '../../lib/utils';
import { NrStatusBadge } from './NrStatusBadge';
import { ChevronRight } from 'lucide-react';

export function NrModuleCard({ moduleKey, displayName, icon, description, integrationStatus, lastRun, onClick, className }) {
  return (
    <button onClick={onClick}
      className={cn(
        'w-full text-left rounded-nr p-nr-4 flex items-start gap-nr-3 transition-all',
        'hover:shadow-nr group',
        className
      )}
      style={{ background: 'var(--surface-1)', border: '1px solid var(--surface-3)', cursor: 'pointer' }}>

      {icon && (
        <div className="shrink-0 flex items-center justify-center rounded-nr-sm text-lg"
          style={{ width: 40, height: 40, background: 'var(--primary-light)', fontSize: 20 }}>
          {icon}
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h4 className="text-nr-sm font-semibold font-heading truncate" style={{ color: 'var(--text-1)' }}>
            {displayName}
          </h4>
          <ChevronRight size={14} className="shrink-0 transition-transform group-hover:translate-x-0.5"
            style={{ color: 'var(--text-3)' }} />
        </div>

        {description && (
          <p className="text-nr-xs mb-2 line-clamp-2" style={{ color: 'var(--text-3)' }}>
            {description}
          </p>
        )}

        <div className="flex items-center gap-nr-2 flex-wrap">
          <NrStatusBadge status={integrationStatus || 'locked'} />
          {lastRun && (
            <span className="text-nr-xs" style={{ color: 'var(--text-3)' }}>
              Last run: {lastRun}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
