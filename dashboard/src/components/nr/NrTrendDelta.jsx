import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '../../lib/utils';

export function NrTrendDelta({ value, suffix = '%', className }) {
  if (value === null || value === undefined) return null;
  const positive = value > 0;
  const neutral  = value === 0;

  return (
    <span className={cn('inline-flex items-center gap-0.5 text-nr-xs font-medium', className)}
      style={{ color: neutral ? 'var(--text-3)' : positive ? 'var(--chart-success)' : 'var(--chart-danger)' }}>
      {neutral
        ? <Minus size={11} />
        : positive
          ? <TrendingUp size={11} />
          : <TrendingDown size={11} />}
      {neutral ? '—' : `${positive ? '+' : ''}${value}${suffix}`}
    </span>
  );
}
