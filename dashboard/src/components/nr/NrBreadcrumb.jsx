import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

export function NrBreadcrumb({ items = [], className }) {
  return (
    <nav className={cn('flex items-center gap-1', className)} aria-label="Breadcrumb">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={12} style={{ color: 'var(--text-3)' }} />}
            {isLast || !item.href
              ? <span className="text-nr-xs font-medium" style={{ color: isLast ? 'var(--text-1)' : 'var(--text-3)' }}>
                  {item.label}
                </span>
              : <Link to={item.href} className="text-nr-xs hover:underline transition-colors"
                  style={{ color: 'var(--text-3)' }}>
                  {item.label}
                </Link>
            }
          </span>
        );
      })}
    </nav>
  );
}
