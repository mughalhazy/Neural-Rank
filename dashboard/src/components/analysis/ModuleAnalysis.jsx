import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
  PieChart, Pie, Legend,
} from 'recharts';
import { NrScoreRing, NrProgressBar, NrStatusBadge, NrChartCard, NrStatCard, NrDataTable, NrLegendGroup, NrEmptyState } from '../nr';
import { scoreColor, CHART_COLORS, fmt } from '../../lib/utils';
import { TrendingUp, FileText, Link2, Target, MessageSquare, Search, Compass, BarChart3, Shield, Building2 } from 'lucide-react';

// ── Shared mini-components ────────────────────────────────────────────────────

function Section({ title, children }) {
  return (
    <div className="mb-nr-4">
      {title && (
        <p className="text-nr-xs font-semibold uppercase tracking-wider mb-nr-2"
          style={{ color: 'var(--text-3)', letterSpacing: '0.06em' }}>{title}</p>
      )}
      {children}
    </div>
  );
}

function PillarGrid({ pillars }) {
  return (
    <div className="grid gap-nr-2 mb-nr-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}>
      {pillars.map((p, i) => (
        <div key={i} className="rounded-nr p-nr-3 text-center"
          style={{ background: 'var(--surface-2)', border: '1px solid var(--surface-3)' }}>
          <div className="text-lg mb-1">{p.icon}</div>
          <div className="font-extrabold font-heading text-nr-xl mb-0.5"
            style={{ color: scoreColor(p.score ?? 0) }}>{p.score ?? 0}</div>
          <div className="text-nr-xs" style={{ color: 'var(--text-3)' }}>{p.label}</div>
          {p.note && <div className="text-nr-xs mt-0.5" style={{ color: 'var(--text-3)' }}>{p.note}</div>}
        </div>
      ))}
    </div>
  );
}

const TIP = ({ children }) => (
  <div className="rounded-nr-sm px-nr-3 py-nr-2 text-nr-xs"
    style={{ background: 'var(--surface-2)', color: 'var(--text-2)' }}>{children}</div>
);

// ── Module renderers ──────────────────────────────────────────────────────────

function EeatRenderer({ a }) {
  if (!a) return <NrEmptyState type="empty" message="No analysis data" />;
  const exp   = a.experience || {};
  const expt  = a.expertise  || {};
  const auth  = a.authoritativeness || {};
  const tw    = a.trustworthiness   || {};

  const pillars = [
    { label: 'Experience',       score: exp.experienceScore,    icon: '🎯', note: exp.firstHandSignals > 0 ? `${exp.firstHandSignals} signals` : null },
    { label: 'Expertise',        score: expt.expertiseScore,    icon: '🎓', note: expt.contentDepthScore > 0 ? `depth ${expt.contentDepthScore}` : null },
    { label: 'Authoritativeness',score: auth.authorityScore,    icon: '🏆', note: auth.externalCitationCount > 0 ? `${auth.externalCitationCount} citations` : null },
    { label: 'Trustworthiness',  score: tw.trustScore,          icon: '🔒', note: (tw.signalTypes||[]).length > 0 ? `${(tw.signalTypes||[]).length} signals` : null },
  ];

  const radarData = pillars.map(p => ({ subject: p.label.slice(0,5), value: p.score ?? 0, fullMark: 100 }));

  return (
    <div>
      <div className="flex items-start gap-nr-4 mb-nr-4 flex-wrap">
        <NrScoreRing score={a.overallEeatScore} label="E-E-A-T Score" size={90} />
        <div className="flex gap-nr-2 flex-wrap items-center">
          {a.eeatTier && <NrStatusBadge status={a.eeatTier} label={a.eeatTier.replace(/_/g,' ')} />}
          {a.ymylRiskLevel && <NrStatusBadge status={a.ymylRiskLevel === 'high_scrutiny' ? 'high' : 'low'} label={a.ymylRiskLevel === 'high_scrutiny' ? 'YMYL' : 'Standard'} />}
          {(tw.signalTypes||[]).length > 0 && <NrStatusBadge status="connected" label={`${(tw.signalTypes||[]).length} trust signals`} />}
        </div>
      </div>

      <PillarGrid pillars={pillars} />

      <div className="grid gap-nr-3 mb-nr-4" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <NrChartCard title="E-E-A-T Radar">
          <ResponsiveContainer width="100%" height={180}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="var(--surface-3)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: 'var(--text-3)' }} />
              <Radar dataKey="value" stroke="var(--chart-primary)" fill="var(--chart-primary)" fillOpacity={0.25} />
            </RadarChart>
          </ResponsiveContainer>
        </NrChartCard>

        <NrChartCard title="Pillar Scores">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={pillars} margin={{ top: 4, right: 4, bottom: 4, left: -20 }}>
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: 'var(--text-3)' }} tickFormatter={v => v.slice(0,4)} />
              <YAxis domain={[0,100]} tick={{ fontSize: 10, fill: 'var(--text-3)' }} />
              <Tooltip contentStyle={{ background: 'var(--surface-1)', border: '1px solid var(--surface-3)', borderRadius: 6, fontSize: 12 }} />
              <Bar dataKey="score" radius={[4,4,0,0]}>
                {pillars.map((p,i) => <Cell key={i} fill={scoreColor(p.score ?? 0)} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </NrChartCard>
      </div>

      <Section title="Trust Signals">
        {(tw.signalTypes||[]).length > 0
          ? <div className="flex flex-wrap gap-nr-2">
              {(tw.signalTypes||[]).map((s,i) => <NrStatusBadge key={i} status="connected" label={s.replace(/_/g,' ')} />)}
            </div>
          : <TIP>No trust signals detected. Add SSL, privacy policy, and terms of service.</TIP>
        }
      </Section>

      <Section title="Page Presence">
        <div className="flex flex-wrap gap-nr-2">
          <NrStatusBadge status={tw.aboutPagePresent ? 'connected' : 'weak'} label={`About page: ${tw.aboutPagePresent ? 'found' : 'missing'}`} />
          <NrStatusBadge status={tw.contactPagePresent ? 'connected' : 'weak'} label={`Contact page: ${tw.contactPagePresent ? 'found' : 'missing'}`} />
        </div>
      </Section>

      {expt.contentDepthScore !== undefined && (
        <Section title="Content Depth">
          <NrProgressBar label="Content depth score" value={expt.contentDepthScore} max={100} />
        </Section>
      )}
    </div>
  );
}

function OnPageRenderer({ a }) {
  if (!a) return <NrEmptyState type="empty" message="No analysis data" />;
  const score = a.overallOnPageScore ?? a.totalScore ?? 0;

  const categories = [
    { key: 'titleTag',          label: 'Title Tag',          icon: '📌' },
    { key: 'metaDescription',   label: 'Meta Description',   icon: '📝' },
    { key: 'headingStructure',  label: 'Headings',           icon: '🗂️' },
    { key: 'contentQuality',    label: 'Content Quality',    icon: '✍️' },
    { key: 'internalLinking',   label: 'Internal Links',     icon: '🔗' },
    { key: 'imageOptimization', label: 'Images',             icon: '🖼️' },
  ].filter(c => a[c.key]?.score !== undefined);

  const barData = categories.map(c => ({ name: c.label.slice(0,8), score: a[c.key].score }));

  return (
    <div>
      <div className="flex items-start gap-nr-4 mb-nr-4 flex-wrap">
        <NrScoreRing score={score} label="On-Page Score" size={90} />
        {a.onPageBand && <NrStatusBadge status={a.onPageBand} label={a.onPageBand.replace(/_/g,' ')} />}
      </div>

      {barData.length > 0 && (
        <NrChartCard title="Category Scores" className="mb-nr-4">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={barData} margin={{ top: 4, right: 4, bottom: 4, left: -20 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-3)' }} />
              <YAxis domain={[0,100]} tick={{ fontSize: 10, fill: 'var(--text-3)' }} />
              <Tooltip contentStyle={{ background: 'var(--surface-1)', border: '1px solid var(--surface-3)', borderRadius: 6, fontSize: 12 }} />
              <Bar dataKey="score" radius={[4,4,0,0]}>
                {barData.map((d,i) => <Cell key={i} fill={scoreColor(d.score)} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </NrChartCard>
      )}

      <Section title="Category Breakdown">
        <div className="flex flex-col gap-nr-2">
          {categories.map(c => (
            <NrProgressBar key={c.key} label={`${c.icon} ${c.label}`} value={a[c.key].score} max={100} />
          ))}
        </div>
      </Section>
    </div>
  );
}

function SiteArchRenderer({ a }) {
  if (!a) return <NrEmptyState type="empty" message="No analysis data" />;
  const depthBuckets = a.crawlDepth?.buckets || {};
  const depthData = Object.entries(depthBuckets).map(([k,v]) => ({
    name: k.replace('depth','D').replace('plus','+'), count: v,
  }));

  return (
    <div>
      <div className="flex items-start gap-nr-4 mb-nr-4 flex-wrap">
        <NrScoreRing score={a.overallArchitectureScore} label="Architecture" size={90} />
        <div className="flex gap-nr-2 flex-wrap items-center pt-1">
          {a.architectureBand && <NrStatusBadge status={a.architectureBand} label={a.architectureBand.replace(/_/g,' ')} />}
          {a.crawlDepth?.totalPages > 0 && <NrStatusBadge status="connected" label={`${a.crawlDepth.totalPages} pages`} />}
          {a.orphanAnalysis?.orphanCount > 0 && <NrStatusBadge status="weak" label={`${a.orphanAnalysis.orphanCount} orphans`} />}
        </div>
      </div>

      {depthData.length > 0 && (
        <NrChartCard title="Crawl Depth Distribution" className="mb-nr-4">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={depthData} margin={{ top: 4, right: 4, bottom: 4, left: -20 }}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-3)' }} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text-3)' }} />
              <Tooltip contentStyle={{ background: 'var(--surface-1)', border: '1px solid var(--surface-3)', borderRadius: 6, fontSize: 12 }} />
              <Bar dataKey="count" fill="var(--chart-primary)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </NrChartCard>
      )}

      {a.siloAnalysis?.siloScore !== undefined && (
        <Section title="Silo Strength">
          <NrProgressBar label="Silo score" value={a.siloAnalysis.siloScore} max={100} />
        </Section>
      )}

      {a.crawlDepth?.deepPageRatio > 0 && (
        <TIP>
          {Math.round(a.crawlDepth.deepPageRatio * 100)}% of pages are buried 4+ clicks deep — consider flattening structure.
        </TIP>
      )}
    </div>
  );
}

function TopicalRenderer({ a }) {
  if (!a) return <NrEmptyState type="empty" message="No analysis data" />;
  const topics = a.topicClusters || a.topics || [];
  const topicData = topics.slice(0,8).map(t => ({ name: (t.topic||t.name||'').slice(0,12), score: t.relevanceScore || t.score || 0 }));

  return (
    <div>
      <div className="flex items-start gap-nr-4 mb-nr-4 flex-wrap">
        <NrScoreRing score={a.topicalAuthorityScore ?? a.overallScore} label="Authority" size={90} />
        {a.authorityBand && <NrStatusBadge status={a.authorityBand} label={a.authorityBand.replace(/_/g,' ')} />}
      </div>

      {topicData.length > 0 && (
        <NrChartCard title="Topic Coverage" className="mb-nr-4">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={topicData} layout="vertical" margin={{ top: 4, right: 4, bottom: 4, left: 40 }}>
              <XAxis type="number" domain={[0,100]} tick={{ fontSize: 10, fill: 'var(--text-3)' }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-3)' }} width={44} />
              <Tooltip contentStyle={{ background: 'var(--surface-1)', border: '1px solid var(--surface-3)', borderRadius: 6, fontSize: 12 }} />
              <Bar dataKey="score" radius={[0,4,4,0]}>
                {topicData.map((d,i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </NrChartCard>
      )}

      {a.coverageGaps?.length > 0 && (
        <Section title="Coverage Gaps">
          <div className="flex flex-wrap gap-nr-2">
            {a.coverageGaps.slice(0,8).map((g,i) => (
              <NrStatusBadge key={i} status="weak" label={String(g.topic || g).slice(0,24)} />
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

function ContentListingRenderer({ a }) {
  if (!a) return <NrEmptyState type="empty" message="No analysis data" />;
  const pages = a.pages || a.listings || [];
  const cols = [
    { key: 'url', label: 'URL', render: v => <span className="text-nr-xs font-mono" style={{ color: 'var(--primary)' }}>{String(v||'').replace(/^https?:\/\//,'').slice(0,45)}</span> },
    { key: 'qualityScore', label: 'Quality', render: v => <NrStatusBadge status={v >= 70 ? 'strong' : v >= 40 ? 'moderate' : 'weak'} label={String(v ?? '—')} /> },
    { key: 'wordCount', label: 'Words', muted: true },
  ];

  return (
    <div>
      <div className="flex items-start gap-nr-4 mb-nr-4 flex-wrap">
        <NrScoreRing score={a.overallScore ?? a.listingScore} label="Content Score" size={90} />
        {a.totalPages > 0 && <NrStatCard label="Pages Found" value={a.totalPages} className="flex-1 min-w-40" />}
      </div>
      {pages.length > 0
        ? <NrDataTable columns={cols} rows={pages} pageSize={10} />
        : <TIP>No listing pages detected. Ensure your site has a blog or content index.</TIP>
      }
    </div>
  );
}

function OptimizationRenderer({ a }) {
  if (!a) return <NrEmptyState type="empty" message="No analysis data" />;
  const score = a.optimizationScore ?? a.overallScore ?? 0;
  const sections = a.sections || a.contentSections || [];
  const sectionData = sections.slice(0,8).map(s => ({ name: (s.section||s.name||'').slice(0,10), score: s.score ?? 0 }));

  return (
    <div>
      <div className="flex items-start gap-nr-4 mb-nr-4 flex-wrap">
        <NrScoreRing score={Math.round(score * 10) / 10} label="Optimization" size={90} />
        {a.optimizationBand && <NrStatusBadge status={a.optimizationBand} label={a.optimizationBand.replace(/_/g,' ')} />}
      </div>

      {sectionData.length > 0 && (
        <NrChartCard title="Section Scores" className="mb-nr-4">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={sectionData} margin={{ top: 4, right: 4, bottom: 4, left: -20 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-3)' }} />
              <YAxis domain={[0,100]} tick={{ fontSize: 10, fill: 'var(--text-3)' }} />
              <Tooltip contentStyle={{ background: 'var(--surface-1)', border: '1px solid var(--surface-3)', borderRadius: 6, fontSize: 12 }} />
              <Bar dataKey="score" radius={[4,4,0,0]}>
                {sectionData.map((d,i) => <Cell key={i} fill={scoreColor(d.score)} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </NrChartCard>
      )}
    </div>
  );
}

function CreativeRenderer({ a }) {
  if (!a) return <NrEmptyState type="empty" message="No analysis data" />;
  const score = Math.round(a.messageStrengthScore ?? a.overallScore ?? 0);
  const frames = a.messagingFrameworks || a.frameworks || [];
  const frameData = frames.slice(0,6).map(f => ({ name: (f.framework||f.name||'').slice(0,10), score: f.score ?? 0 }));

  return (
    <div>
      <div className="flex items-start gap-nr-4 mb-nr-4 flex-wrap">
        <NrScoreRing score={score} label="Message Strength" size={90} />
        {a.messagingBand && <NrStatusBadge status={a.messagingBand} label={a.messagingBand.replace(/_/g,' ')} />}
      </div>

      {frameData.length > 0 && (
        <NrChartCard title="Messaging Frameworks" className="mb-nr-4">
          <ResponsiveContainer width="100%" height={180}>
            <RadarChart data={frameData.map(f => ({ subject: f.name, value: f.score, fullMark: 100 }))}>
              <PolarGrid stroke="var(--surface-3)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: 'var(--text-3)' }} />
              <Radar dataKey="value" stroke="var(--chart-accent)" fill="var(--chart-accent)" fillOpacity={0.25} />
            </RadarChart>
          </ResponsiveContainer>
        </NrChartCard>
      )}

      {a.ctaStrength !== undefined && (
        <Section title="CTA Strength">
          <NrProgressBar label="Call-to-action effectiveness" value={a.ctaStrength} max={100} />
        </Section>
      )}
    </div>
  );
}

function KeywordRenderer({ a }) {
  if (!a) return <NrEmptyState type="empty" message="No analysis data" />;
  const keywords = a.keywords || a.opportunities || [];
  const cols = [
    { key: 'keyword', label: 'Keyword' },
    { key: 'searchVolume', label: 'Volume', render: v => <span className="text-nr-xs font-medium" style={{ color: 'var(--text-2)' }}>{fmt(v)}</span> },
    { key: 'difficulty', label: 'KD', render: v => <NrStatusBadge status={v >= 70 ? 'weak' : v >= 40 ? 'moderate' : 'strong'} label={String(v ?? '—')} /> },
    { key: 'intent', label: 'Intent', render: v => v ? <NrStatusBadge status="direct_input" label={String(v)} /> : '—' },
  ];

  const intentData = (() => {
    const counts = {};
    keywords.forEach(k => { if (k.intent) counts[k.intent] = (counts[k.intent] || 0) + 1; });
    return Object.entries(counts).map(([name,value], i) => ({ name, value, fill: CHART_COLORS[i % CHART_COLORS.length] }));
  })();

  return (
    <div>
      <div className="grid gap-nr-3 mb-nr-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
        {a.totalKeywords > 0 && <NrStatCard label="Total Keywords" value={fmt(a.totalKeywords)} icon={Search} />}
        {a.avgDifficulty !== undefined && <NrStatCard label="Avg Difficulty" value={a.avgDifficulty} icon={BarChart3} />}
      </div>

      {intentData.length > 0 && (
        <NrChartCard title="Intent Distribution" className="mb-nr-4">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={intentData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                {intentData.map((d,i) => <Cell key={i} fill={d.fill} />)}
              </Pie>
              <Tooltip contentStyle={{ background: 'var(--surface-1)', border: '1px solid var(--surface-3)', borderRadius: 6, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </NrChartCard>
      )}

      {keywords.length > 0 && <NrDataTable columns={cols} rows={keywords} pageSize={15} />}
    </div>
  );
}

function SearchIntentRenderer({ a }) {
  if (!a) return <NrEmptyState type="empty" message="No analysis data" />;
  const intentScore = a.intentConfidence ?? a.confidenceScore ?? 0;
  const distribution = a.intentDistribution || {};
  const distData = Object.entries(distribution).map(([name,value], i) => ({
    name: name.replace(/_/g,' '), value: typeof value === 'number' ? Math.round(value * 100) : value,
    fill: CHART_COLORS[i % CHART_COLORS.length],
  }));

  return (
    <div>
      <div className="flex items-start gap-nr-4 mb-nr-4 flex-wrap">
        <NrScoreRing score={Math.round(intentScore * 100)} label="Confidence" size={90} />
        <div className="flex gap-nr-2 flex-wrap items-center pt-1">
          {a.primaryIntent && <NrStatusBadge status="direct_input" label={`Primary: ${a.primaryIntent}`} />}
          {a.funnelStage  && <NrStatusBadge status="moderate" label={`Stage: ${a.funnelStage}`} />}
        </div>
      </div>

      {distData.length > 0 && (
        <NrChartCard title="Intent Distribution" className="mb-nr-4">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={distData} cx="50%" cy="50%" outerRadius={70} dataKey="value"
                label={({ name, value }) => `${name} ${value}%`} labelLine={false} fontSize={10}>
                {distData.map((d,i) => <Cell key={i} fill={d.fill} />)}
              </Pie>
              <Tooltip contentStyle={{ background: 'var(--surface-1)', border: '1px solid var(--surface-3)', borderRadius: 6, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </NrChartCard>
      )}

      {a.contentRecommendations?.length > 0 && (
        <Section title="Content Recommendations">
          {a.contentRecommendations.slice(0,4).map((r,i) => (
            <TIP key={i}>{typeof r === 'string' ? r : r.recommendation || r.title || JSON.stringify(r)}</TIP>
          ))}
        </Section>
      )}
    </div>
  );
}

function UnifiedWorkflowRenderer({ a }) {
  if (!a) return <NrEmptyState type="empty" message="No analysis data" />;
  const score = a.workflowScore ?? a.overallScore ?? 0;
  const modules = a.moduleResults || a.results || [];

  return (
    <div>
      <div className="flex items-start gap-nr-4 mb-nr-4 flex-wrap">
        <NrScoreRing score={score} label="Workflow Score" size={90} />
      </div>
      {modules.length > 0 && (
        <Section title="Module Results">
          <div className="flex flex-col gap-nr-2">
            {modules.map((m,i) => (
              <NrProgressBar key={i} label={m.moduleKey || m.module || `Module ${i+1}`} value={m.score ?? 50} max={100} />
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

function GenericRenderer({ a }) {
  if (!a) return <NrEmptyState type="empty" message="No analysis data" />;
  const score = a.overallScore ?? a.score ?? a.totalScore;
  const entries = Object.entries(a).filter(([k,v]) => !['normalizedInput','confidence','productTarget'].includes(k) && typeof v !== 'object');

  return (
    <div>
      {score !== undefined && (
        <div className="flex items-center gap-nr-4 mb-nr-4">
          <NrScoreRing score={Math.round(score)} label="Score" size={90} />
        </div>
      )}
      <div className="grid gap-nr-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
        {entries.slice(0,12).map(([k,v]) => (
          <div key={k} className="rounded-nr-sm px-nr-3 py-nr-2"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--surface-3)' }}>
            <p className="text-nr-xs" style={{ color: 'var(--text-3)' }}>{k.replace(/([A-Z])/g,' $1').trim()}</p>
            <p className="text-nr-sm font-semibold mt-0.5" style={{ color: 'var(--text-1)' }}>{String(v)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Router ────────────────────────────────────────────────────────────────────

const RENDERERS = {
  eeat_signals:             EeatRenderer,
  on_page_seo_scorer:       OnPageRenderer,
  site_architecture:        SiteArchRenderer,
  topical_authority:        TopicalRenderer,
  content_listing_insights: ContentListingRenderer,
  optimization_layer:       OptimizationRenderer,
  creative_messaging_layer: CreativeRenderer,
  keyword_analysis:         KeywordRenderer,
  search_intent_classifier: SearchIntentRenderer,
  unified_workflow_layer:   UnifiedWorkflowRenderer,
};

export function ModuleAnalysis({ moduleKey, analysisData }) {
  const Renderer = RENDERERS[moduleKey] || GenericRenderer;
  return <Renderer a={analysisData} />;
}
