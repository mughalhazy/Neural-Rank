import { cn } from '../../lib/utils';

export function NrLegendGroup({ items = [], direction = 'horizontal', className }) {
  return (
    <div className={cn('flex flex-wrap gap-nr-3', direction === 'vertical' && 'flex-col', className)}>
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-nr-2">
          <span className="shrink-0 rounded-sm" style={{ width: 24, height: 6, background: item.color }} />
          <span className="text-nr-xs" style={{ color: 'var(--text-2)' }}>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
