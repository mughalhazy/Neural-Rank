import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from 'lucide-react';
import { cn } from '../../lib/utils';

const CONFIG = {
  info:    { icon: Info,          bg: '#eff6ff', border: '#bfdbfe', color: '#1e40af', Icon: Info },
  warning: { icon: AlertTriangle, bg: '#fefce8', border: '#fde68a', color: '#92400e', Icon: AlertTriangle },
  error:   { icon: AlertCircle,   bg: '#fee2e2', border: '#fecaca', color: '#991b1b', Icon: AlertCircle },
  success: { icon: CheckCircle,   bg: '#f0fdf4', border: '#bbf7d0', color: '#166534', Icon: CheckCircle },
};

export function NrAlertBanner({ type = 'info', message, detail, onDismiss, className }) {
  const cfg = CONFIG[type] ?? CONFIG.info;
  const { Icon } = cfg;

  return (
    <div className={cn('flex items-start gap-nr-3 rounded-nr px-nr-4 py-nr-3', className)}
      style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
      <Icon size={15} className="shrink-0 mt-0.5" style={{ color: cfg.color }} />
      <div className="flex-1 min-w-0">
        <p className="text-nr-sm font-medium" style={{ color: cfg.color }}>{message}</p>
        {detail && <p className="text-nr-xs mt-0.5" style={{ color: cfg.color, opacity: 0.75 }}>{detail}</p>}
      </div>
      {onDismiss && (
        <button onClick={onDismiss} className="shrink-0 rounded hover:opacity-70 transition-opacity"
          style={{ color: cfg.color }}>
          <X size={14} />
        </button>
      )}
    </div>
  );
}
