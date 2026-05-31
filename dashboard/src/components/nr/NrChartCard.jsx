import { cn } from '../../lib/utils';

export function NrChartCard({ title, subtitle, action, children, className, noPad }) {
  return (
    <div className={cn('rounded-nr flex flex-col', className)}
      style={{ background: 'var(--surface-1)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--surface-3)' }}>

      {(title || action) && (
        <div className="flex items-start justify-between gap-nr-3 px-nr-4 pt-nr-4 pb-nr-3"
          style={{ borderBottom: '1px solid var(--surface-2)' }}>
          <div>
            {title && (
              <h3 className="text-nr-md font-semibold font-heading" style={{ color: 'var(--text-1)' }}>
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-nr-xs mt-0.5" style={{ color: 'var(--text-3)' }}>{subtitle}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}

      <div className={cn('flex-1', noPad ? '' : 'p-nr-4')}>
        {children}
      </div>
    </div>
  );
}
