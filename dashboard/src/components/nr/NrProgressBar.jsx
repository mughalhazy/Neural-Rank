import { cn } from '../../lib/utils';
import { scoreColor } from '../../lib/utils';

export function NrProgressBar({ label, value, max = 100, note, color, height = 6, className }) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  const barColor = color || scoreColor(pct);

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center justify-between mb-1">
        {label && (
          <span className="text-nr-xs font-medium" style={{ color: 'var(--text-2)' }}>{label}</span>
        )}
        <span className="text-nr-xs ml-auto" style={{ color: 'var(--text-3)' }}>
          {note ?? `${pct}%`}
        </span>
      </div>
      <div className="w-full rounded-full overflow-hidden" style={{ height, background: 'var(--surface-2)' }}>
        <div className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: barColor }} />
      </div>
    </div>
  );
}
