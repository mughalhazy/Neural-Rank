import { useState } from 'react';
import { Globe, Hash, Play, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export function NrRunForm({ needsKeyword, onRun, loading, defaultUrl, defaultKeyword, className }) {
  const [url, setUrl] = useState(defaultUrl || localStorage.getItem('nr-site-url') || '');
  const [keyword, setKeyword] = useState(defaultKeyword || localStorage.getItem('nr-keyword') || '');

  const handleRun = () => {
    if (needsKeyword && !keyword.trim()) return;
    if (!needsKeyword && !url.trim()) return;
    if (url) localStorage.setItem('nr-site-url', url);
    if (keyword) localStorage.setItem('nr-keyword', keyword);
    onRun?.({ url: url.trim(), keyword: keyword.trim() });
  };

  const handleKey = e => { if (e.key === 'Enter') handleRun(); };

  return (
    <div className={cn('flex gap-nr-2 flex-wrap', className)}>
      {(!needsKeyword || true) && (
        <div className="relative flex-1 min-w-48">
          <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--text-3)' }} />
          <input
            type="text"
            value={url}
            onChange={e => setUrl(e.target.value)}
            onKeyDown={handleKey}
            placeholder="yoursite.com"
            className="w-full pl-8 pr-3 text-nr-sm rounded-nr-sm outline-none transition-all"
            style={{
              height: 36, background: 'var(--surface-1)', border: '1px solid var(--surface-3)',
              color: 'var(--text-1)', fontFamily: 'Work Sans, sans-serif',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--primary)'}
            onBlur={e => e.target.style.borderColor = 'var(--surface-3)'}
          />
        </div>
      )}

      {needsKeyword && (
        <div className="relative flex-1 min-w-36">
          <Hash size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--text-3)' }} />
          <input
            type="text"
            value={keyword}
            onChange={e => setKeyword(e.target.value)}
            onKeyDown={handleKey}
            placeholder="keyword or topic"
            className="w-full pl-8 pr-3 text-nr-sm rounded-nr-sm outline-none transition-all"
            style={{
              height: 36, background: 'var(--surface-1)', border: '1px solid var(--surface-3)',
              color: 'var(--text-1)', fontFamily: 'Work Sans, sans-serif',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--primary)'}
            onBlur={e => e.target.style.borderColor = 'var(--surface-3)'}
          />
        </div>
      )}

      <button onClick={handleRun} disabled={loading}
        className="flex items-center gap-nr-2 px-nr-4 rounded-nr-sm text-nr-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
        style={{ height: 36, background: 'var(--primary)', color: '#fff', border: 'none', cursor: loading ? 'not-allowed' : 'pointer' }}>
        {loading
          ? <><Loader2 size={14} className="animate-spin" /> Running…</>
          : <><Play size={14} /> Run</>
        }
      </button>
    </div>
  );
}
