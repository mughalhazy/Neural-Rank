import { useState, useRef, useEffect } from 'react';
import { MoreVertical } from 'lucide-react';
import { cn } from '../../lib/utils';

export function NrDropdownMenu({ items = [], trigger, align = 'right', className }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className={cn('relative inline-block', className)}>
      <button onClick={() => setOpen(o => !o)}
        className="flex items-center justify-center rounded-nr-sm hover:opacity-70 transition-opacity"
        style={{ width: 28, height: 28, background: 'var(--surface-2)', color: 'var(--text-2)', border: 'none', cursor: 'pointer' }}>
        {trigger || <MoreVertical size={14} />}
      </button>

      {open && (
        <div className="absolute z-50 rounded-nr-sm py-1 min-w-36 animate-fade-in"
          style={{
            top: 'calc(100% + 4px)',
            [align === 'right' ? 'right' : 'left']: 0,
            background: 'var(--surface-1)',
            boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--surface-3)',
          }}>
          {items.map((item, i) => (
            item.separator
              ? <div key={i} style={{ height: 1, background: 'var(--surface-2)', margin: '4px 0' }} />
              : <button key={i}
                  onClick={() => { item.onClick?.(); setOpen(false); }}
                  className="w-full flex items-center gap-nr-2 px-nr-3 py-nr-2 text-nr-sm text-left hover:opacity-80 transition-opacity"
                  style={{
                    color: item.danger ? 'var(--chart-danger)' : 'var(--text-1)',
                    background: 'none', border: 'none', cursor: 'pointer',
                  }}>
                  {item.icon && <item.icon size={13} />}
                  {item.label}
                </button>
          ))}
        </div>
      )}
    </div>
  );
}
