import { useState } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown, Plus } from 'lucide-react';
import { cn } from '../../lib/utils';
import { NrEmptyState } from './NrEmptyState';

export function NrDataTable({ columns = [], rows = [], pageSize = 20, loading, emptyMessage, className }) {
  const [sort, setSort] = useState({ key: null, dir: 'asc' });
  const [shown, setShown] = useState(pageSize);

  const toggleSort = key => {
    setSort(s => s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' });
  };

  const sorted = sort.key
    ? [...rows].sort((a, b) => {
        const av = a[sort.key], bv = b[sort.key];
        const cmp = typeof av === 'number' && typeof bv === 'number'
          ? av - bv : String(av ?? '').localeCompare(String(bv ?? ''));
        return sort.dir === 'desc' ? -cmp : cmp;
      })
    : rows;

  const visible = sorted.slice(0, shown);
  const hasMore = shown < sorted.length;

  return (
    <div className={cn('w-full overflow-x-auto', className)}>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr style={{ borderBottom: '1px solid var(--surface-3)' }}>
            {columns.map(col => (
              <th key={col.key}
                onClick={() => col.sortable !== false && toggleSort(col.key)}
                className={cn('px-nr-3 py-nr-2 text-nr-xs font-semibold uppercase tracking-wider select-none',
                  col.sortable !== false && 'cursor-pointer hover:opacity-70')}
                style={{ color: 'var(--text-3)', letterSpacing: '0.05em',
                  textAlign: col.align || 'left', width: col.width }}>
                <span className="inline-flex items-center gap-1">
                  {col.label}
                  {col.sortable !== false && (
                    sort.key === col.key
                      ? sort.dir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />
                      : <ChevronsUpDown size={11} style={{ opacity: 0.4 }} />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--surface-2)' }}>
                  {columns.map(col => (
                    <td key={col.key} className="px-nr-3 py-nr-2">
                      <div className="h-3 rounded animate-shimmer"
                        style={{ width: '60%', background: 'linear-gradient(90deg, var(--surface-2) 25%, var(--surface-3) 50%, var(--surface-2) 75%)', backgroundSize: '400% 100%' }} />
                    </td>
                  ))}
                </tr>
              ))
            : visible.length === 0
              ? <tr><td colSpan={columns.length}><NrEmptyState type="no_results" message={emptyMessage} /></td></tr>
              : visible.map((row, ri) => (
                  <tr key={ri}
                    className="transition-colors hover:opacity-90"
                    style={{ borderBottom: '1px solid var(--surface-2)',
                      background: ri % 2 === 0 ? 'transparent' : 'var(--surface-0)' }}>
                    {columns.map(col => (
                      <td key={col.key} className="px-nr-3 py-nr-2"
                        style={{ textAlign: col.align || 'left' }}>
                        {col.render ? col.render(row[col.key], row) : (
                          <span className="text-nr-sm" style={{ color: col.muted ? 'var(--text-3)' : 'var(--text-2)' }}>
                            {row[col.key] ?? '—'}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))
          }
        </tbody>
      </table>

      {hasMore && (
        <button onClick={() => setShown(s => s + pageSize)}
          className="w-full flex items-center justify-center gap-1 py-nr-2 text-nr-xs font-medium transition-opacity hover:opacity-70"
          style={{ color: 'var(--primary)', borderTop: '1px solid var(--surface-2)', background: 'none', border: 'none', cursor: 'pointer', marginTop: 0 }}>
          <Plus size={12} /> Load {Math.min(pageSize, sorted.length - shown)} more
        </button>
      )}
    </div>
  );
}
