import { Loader2, SearchX, AlertCircle, BarChart2 } from 'lucide-react';
import { cn } from '../../lib/utils';

const PRESETS = {
  loading: { Icon: Loader2, title: 'Running analysis…', spin: true },
  empty:   { Icon: BarChart2, title: 'No data yet' },
  error:   { Icon: AlertCircle, title: 'Something went wrong' },
  no_results: { Icon: SearchX, title: 'No results found' },
};

export function NrEmptyState({ type = 'empty', title, message, icon: CustomIcon, action, className }) {
  const preset = PRESETS[type] ?? PRESETS.empty;
  const Icon = CustomIcon || preset.Icon;
  const heading = title || preset.title;

  return (
    <div className={cn('flex flex-col items-center justify-center text-center gap-nr-3 py-10 px-nr-5', className)}>
      <div className="flex items-center justify-center rounded-full"
        style={{ width: 52, height: 52, background: 'var(--surface-2)' }}>
        <Icon size={22} className={preset.spin ? 'animate-spin' : ''}
          style={{ color: type === 'error' ? 'var(--chart-danger)' : 'var(--text-3)' }} />
      </div>
      <div>
        <p className="text-nr-md font-semibold font-heading" style={{ color: 'var(--text-1)' }}>{heading}</p>
        {message && <p className="text-nr-sm mt-1" style={{ color: 'var(--text-3)' }}>{message}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
