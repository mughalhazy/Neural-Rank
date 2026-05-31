import { cn } from '../../lib/utils';

const CONFIG = {
  strong:               { label: 'Strong',       bg: '#dcfce7', color: '#15803d' },
  moderate:             { label: 'Moderate',     bg: '#fef9c3', color: '#a16207' },
  weak:                 { label: 'Weak',         bg: '#fee2e2', color: '#b91c1c' },
  locked:               { label: 'Locked',       bg: '#f1f5f9', color: '#64748b' },
  error:                { label: 'Error',        bg: '#fee2e2', color: '#b91c1c' },
  connected:            { label: 'Connected',    bg: '#dcfce7', color: '#15803d' },
  integration_connected:     { label: 'Live',   bg: '#dcfce7', color: '#15803d' },
  integration_not_connected: { label: 'Needs API', bg: '#f1f5f9', color: '#64748b' },
  integration_error:    { label: 'Error',        bg: '#fee2e2', color: '#b91c1c' },
  direct_input:         { label: 'Direct',       bg: '#eff6ff', color: '#1d4ed8' },
  high:                 { label: 'High',         bg: '#fee2e2', color: '#b91c1c' },
  medium:               { label: 'Medium',       bg: '#fef9c3', color: '#a16207' },
  low:                  { label: 'Low',          bg: '#dcfce7', color: '#15803d' },
  ok:                   { label: 'Good',         bg: '#dcfce7', color: '#15803d' },
  high_scrutiny:        { label: 'YMYL',         bg: '#fef3c7', color: '#92400e' },
  standard:             { label: 'Standard',     bg: '#f1f5f9', color: '#475569' },
};

export function NrStatusBadge({ status, label, className }) {
  const key = status?.toLowerCase?.() ?? '';
  const cfg = CONFIG[key] ?? { label: label || key, bg: '#f1f5f9', color: '#475569' };
  const display = label || cfg.label;

  return (
    <span
      className={cn('inline-flex items-center px-nr-2 rounded-full text-nr-xs font-semibold', className)}
      style={{ background: cfg.bg, color: cfg.color, height: 20, paddingLeft: 8, paddingRight: 8 }}>
      {display}
    </span>
  );
}
