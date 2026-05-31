import { useNavigate } from 'react-router-dom';
import { NrBreadcrumb, NrStatusBadge } from '../components/nr';
import { MODULE_GROUPS } from '../moduleConfig';
import { ChevronRight } from 'lucide-react';

const NO_API = new Set([
  'eeat_signals','on_page_seo_scorer','site_architecture','topical_authority',
  'content_listing_insights','optimization_layer','creative_messaging_layer',
  'unified_workflow_layer','keyword_analysis','search_intent_classifier',
]);

export default function ModulesList() {
  const navigate = useNavigate();

  return (
    <div className="p-nr-5" style={{ maxWidth: 1200, margin: '0 auto' }}>
      <NrBreadcrumb items={[{ label: 'Dashboard', href: '/' }, { label: 'All Modules' }]} className="mb-nr-4" />

      <h1 className="font-heading font-extrabold mb-1" style={{ fontSize: 22, color: 'var(--text-1)' }}>
        All Modules
      </h1>
      <p className="text-nr-sm mb-nr-5" style={{ color: 'var(--text-3)' }}>
        {MODULE_GROUPS.flatMap(g => g.modules).length} modules — {NO_API.size} ready without API keys
      </p>

      {MODULE_GROUPS.map(group => (
        <div key={group.label} className="mb-nr-5">
          <h2 className="font-heading font-bold mb-nr-3 text-nr-md" style={{ color: 'var(--text-2)' }}>
            {group.label}
          </h2>
          <div className="rounded-nr overflow-hidden" style={{ border: '1px solid var(--surface-3)' }}>
            {group.modules.map((mod, i) => {
              const live = NO_API.has(mod.key);
              return (
                <button key={mod.key} onClick={() => navigate(`/modules/${mod.key}`)}
                  className="w-full text-left flex items-center gap-nr-3 px-nr-4 transition-colors hover:opacity-90 group"
                  style={{
                    height: 52, background: 'var(--surface-1)', border: 'none', cursor: 'pointer',
                    borderTop: i > 0 ? '1px solid var(--surface-2)' : 'none',
                  }}>
                  <span className="text-lg shrink-0 w-7 text-center">{mod.icon}</span>
                  <div className="flex-1 min-w-0">
                    <span className="text-nr-sm font-semibold" style={{ color: 'var(--text-1)' }}>{mod.name}</span>
                    <span className="text-nr-xs ml-nr-3 hidden sm:inline" style={{ color: 'var(--text-3)' }}>{mod.desc}</span>
                  </div>
                  <div className="flex items-center gap-nr-2 shrink-0">
                    <NrStatusBadge status={live ? 'connected' : 'locked'} label={live ? 'Live' : 'Needs API'} />
                    <ChevronRight size={13} className="transition-transform group-hover:translate-x-0.5"
                      style={{ color: 'var(--text-3)' }} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
