import { cn } from '../../lib/utils';
import { NrTrendDelta } from './NrTrendDelta';

export function NrStatCard({ label, value, delta, deltaLabel, icon: Icon, iconColor, note, className }) {
  const ic = iconColor || 'var(--primary)';
  const icBg = ic.includes('var') ? ic.replace(')', '-light)').replace('var(--', 'var(--') : ic + '18';

  return (
    <div className={cn('rounded-nr p-nr-4 flex items-start justify-between gap-nr-3', className)}
      style={{ background: 'var(--surface-1)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--surface-3)' }}>

      <div className="flex-1 min-w-0">
        <p className="text-nr-xs font-medium uppercase tracking-wider mb-nr-2"
          style={{ color: 'var(--text-3)', letterSpacing: '0.06em' }}>
          {label}
        </p>
        <p className="text-nr-2xl font-extrabold font-heading mb-nr-1 truncate"
          style={{ color: 'var(--text-1)' }}>
          {value ?? '—'}
        </p>
        <div className="flex items-center gap-nr-2 flex-wrap">
          {delta !== undefined && <NrTrendDelta value={delta} />}
          {deltaLabel && (
            <span className="text-nr-xs" style={{ color: 'var(--text-3)' }}>{deltaLabel}</span>
          )}
          {note && !deltaLabel && (
            <span className="text-nr-xs" style={{ color: 'var(--text-3)' }}>{note}</span>
          )}
        </div>
      </div>

      {Icon && (
        <div className="shrink-0 flex items-center justify-center rounded-nr-sm"
          style={{ width: 40, height: 40, background: 'var(--primary-light)' }}>
          <Icon size={18} style={{ color: 'var(--primary)' }} />
        </div>
      )}
    </div>
  );
}
