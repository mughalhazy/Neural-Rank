import React, { useState } from 'react';

/* ── Label maps ──────────────────────────────────────────────── */

const ISSUE_LABELS = {
  title_missing:                  'Title tag missing',
  title_too_short:                'Title too short (under 40 chars)',
  title_too_long:                 'Title too long (over 70 chars)',
  title_missing_primary_keyword:  'Target keyword missing from title',
  meta_description_missing:       'Meta description missing',
  meta_too_short:                 'Meta description too short',
  meta_too_long:                  'Meta description too long',
  meta_missing_primary_keyword:   'Keyword missing from meta description',
  h1_missing:                     'H1 tag missing',
  h1_missing_primary_keyword:     'Keyword missing from H1',
  insufficient_h2s:               'Not enough H2 subheadings',
  no_h2s:                         'No H2 subheadings found',
  content_too_thin:               'Content too thin (under 400 words)',
  keyword_not_in_opening:         'Keyword absent from opening paragraph',
  keyword_density_too_high:       'Keyword over-used — stuffing risk',
  keyword_density_too_low:        'Keyword under-used in content',
  no_internal_links:              'No internal links on this page',
  few_internal_links:             'Too few internal links (under 3)',
  no_keyword_anchor_text:         'No keyword found in link anchor text',
  incomplete_image_alt_text:      'Some images missing alt text',
  poor_image_alt_text_coverage:   'Most images missing alt text',
  url_slug_too_long:              'URL slug too long (over 60 chars)',
  url_missing_keyword:            'Keyword missing from URL slug',
  url_has_query_params:           'URL contains query parameters',
};

const ISSUE_SEVERITY = {
  title_missing: 'high', h1_missing: 'high', meta_description_missing: 'high',
  content_too_thin: 'high', no_internal_links: 'medium', no_h2s: 'medium',
  title_too_short: 'medium', title_too_long: 'medium',
};

const DIM_LABELS  = { titleTag:'Title', metaDescription:'Meta', headingHierarchy:'Headings', contentDepth:'Content', internalLinks:'Links', imageOptimization:'Images', urlStructure:'URL' };
const DIM_MAX     = { titleTag:25, metaDescription:15, headingHierarchy:20, contentDepth:25, internalLinks:10, imageOptimization:5, urlStructure:5 };
const SEVERITY_COLOR = { critical:'#dc2626', high:'#ea580c', medium:'#d97706', low:'#16a34a' };
const PRIORITY_COLOR = { critical:'#dc2626', high:'#ea580c', medium:'#d97706', low:'#16a34a' };
const EFFORT_DOTS = { low:1, medium:2, high:3, varies:2 };
const IMPACT_DOTS = { 'incremental improvement':1, 'moderate improvement':2, 'significant improvement':3, 'major improvement':3 };

/* ── Label cleaner ───────────────────────────────────────────── */

function cleanLabel(key) {
  if (!key) return '';
  return key
    .replace(/_/g, ' ')
    .replace(/([A-Z])/g, ' $1')
    .replace(/\b(eeat)\b/gi, 'E-E-A-T')
    .replace(/\b(url)\b/gi, 'URL')
    .replace(/\b(h1|h2|h3)\b/gi, s => s.toUpperCase())
    .replace(/\b(seo)\b/gi, 'SEO')
    .replace(/\b(ctr)\b/gi, 'CTR')
    .replace(/\s+/g, ' ').trim()
    .replace(/^./, s => s.toUpperCase());
}

function cleanTitle(raw) {
  if (!raw) return '';
  // If it looks like a raw key (has underscores, no spaces), clean it
  if (raw.includes('_') && !raw.includes(' ')) return cleanLabel(raw);
  return raw;
}

function scoreColor(v) { return v >= 70 ? '#16a34a' : v >= 40 ? '#d97706' : '#dc2626'; }
function scoreGrade(v) { return v >= 70 ? 'Good' : v >= 40 ? 'Fair' : 'Needs work'; }

/* ── Score ring ──────────────────────────────────────────────── */

function ScoreRing({ value, max = 100, size = 100, label }) {
  const r = (size / 2) - 8;
  const circ = 2 * Math.PI * r;
  const dash = Math.min(1, Math.max(0, value / max)) * circ;
  const color = scoreColor(value);
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:5 }}>
      <svg width={size} height={size} style={{ transform:'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e2e8f0" strokeWidth={7} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={7}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          style={{ transition:'stroke-dasharray 0.8s ease' }} />
        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central"
          style={{ transform:'rotate(90deg)', transformOrigin:'50% 50%',
                   fontSize: size >= 90 ? 18 : 13, fontWeight:800, fill:'#0f172a', fontFamily:'Inter,sans-serif' }}>
          {Math.round(value)}
        </text>
      </svg>
      {label && <span style={{ fontSize:10, fontWeight:600, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.5px', textAlign:'center' }}>{label}</span>}
    </div>
  );
}

/* ── Score bar ───────────────────────────────────────────────── */

function ScoreBar({ label, value, max = 100 }) {
  const pct   = Math.min(100, Math.max(0, (value / max) * 100));
  const color = scoreColor(value);
  return (
    <div style={{ marginBottom:11 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:4 }}>
        <span style={{ fontSize:13, color:'#475569', fontWeight:500 }}>{label}</span>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ fontSize:11, color, fontWeight:600 }}>{scoreGrade(value)}</span>
          <span style={{ fontSize:14, fontWeight:800, color:'#0f172a', minWidth:28, textAlign:'right' }}>{Math.round(value)}</span>
        </div>
      </div>
      <div style={{ height:6, background:'#e2e8f0', borderRadius:4, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${pct}%`, background:color, borderRadius:4, transition:'width 0.8s ease' }} />
      </div>
    </div>
  );
}

/* ── Dimension mini-bar ──────────────────────────────────────── */

function DimBar({ dimKey, value }) {
  const max   = DIM_MAX[dimKey] || 10;
  const pct   = Math.min(100, Math.max(0, (value / max) * 100));
  const color = pct >= 70 ? '#16a34a' : pct >= 40 ? '#d97706' : '#dc2626';
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:2, minWidth:50 }}>
      <div style={{ display:'flex', justifyContent:'space-between' }}>
        <span style={{ fontSize:10, color:'#94a3b8', fontWeight:600 }}>{DIM_LABELS[dimKey] || dimKey}</span>
        <span style={{ fontSize:10, fontWeight:700, color }}>{value}/{max}</span>
      </div>
      <div style={{ height:4, background:'#e2e8f0', borderRadius:3, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${pct}%`, background:color, borderRadius:3 }} />
      </div>
    </div>
  );
}

/* ── Dot indicator ───────────────────────────────────────────── */

function DotIndicator({ count, max = 3, color = '#3d5198', label }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:3 }}>
      <div style={{ display:'flex', gap:3 }}>
        {Array.from({ length:max }).map((_, i) => (
          <div key={i} style={{ width:7, height:7, borderRadius:'50%', background: i < count ? color : '#e2e8f0' }} />
        ))}
      </div>
      {label && <span style={{ fontSize:10, color:'#94a3b8', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.4px' }}>{label}</span>}
    </div>
  );
}

/* ── Per-page card ───────────────────────────────────────────── */

function PageCard({ page, rank }) {
  const [open, setOpen] = useState(false);
  const { url, pageScore = 0, dimensions = {}, issues = [], scoreBand } = page;
  const color = scoreColor(pageScore);
  const slug  = url.replace(/^https?:\/\/[^/]+/, '') || '/';

  return (
    <div style={{
      background:'#fff', border:'1px solid #e2e8f0',
      borderLeft:`4px solid ${color}`,
      borderRadius:10, marginBottom:10, overflow:'hidden',
    }}>
      {/* Header row — always visible */}
      <div style={{ padding:'14px 16px', cursor:'pointer', display:'flex', alignItems:'center', gap:14 }}
           onClick={() => setOpen(o => !o)}>
        <ScoreRing value={pageScore} size={64} />
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontSize:13, fontWeight:700, color:'#0f172a', marginBottom:3 }}
               title={url}>
            <span style={{ color:'#94a3b8', fontWeight:500, fontSize:12 }}>#{rank} </span>
            <span style={{ wordBreak:'break-all' }}>{slug}</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span style={{ fontSize:11, fontWeight:700, color, background:`${color}15`, padding:'2px 8px', borderRadius:20 }}>
              {scoreGrade(pageScore)}
            </span>
            {issues.length > 0 && (
              <span style={{ fontSize:11, color:'#94a3b8' }}>
                {issues.length} issue{issues.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>
        </div>
        <span style={{ fontSize:12, color:'#3d5198', fontWeight:600, flexShrink:0 }}>
          <span style={{ fontSize:10, marginRight:3, display:'inline-block', transition:'transform 0.2s', transform: open ? 'rotate(90deg)' : 'none' }}>▶</span>
          {open ? 'Less' : 'Details'}
        </span>
      </div>

      {/* Expanded detail */}
      {open && (
        <div style={{ background:'#f8f9fc', borderTop:'1px solid #e2e8f0', padding:'16px' }}>
          {/* Full URL */}
          <div style={{ fontSize:11, color:'#94a3b8', marginBottom:14, wordBreak:'break-all' }}>{url}</div>

          {/* Dimension scores */}
          {Object.keys(dimensions).length > 0 && (
            <div style={{ marginBottom:16 }}>
              <div style={{ fontSize:11, fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:10 }}>
                Score Breakdown
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(110px, 1fr))', gap:10 }}>
                {Object.entries(dimensions).map(([k, v]) => <DimBar key={k} dimKey={k} value={v} />)}
              </div>
            </div>
          )}

          {/* Issues */}
          {issues.length > 0 && (
            <div>
              <div style={{ fontSize:11, fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:8 }}>
                Issues to Fix
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                {issues.map((issue, i) => {
                  const sev   = ISSUE_SEVERITY[issue] || 'low';
                  const col   = SEVERITY_COLOR[sev] || '#94a3b8';
                  const label = ISSUE_LABELS[issue] || cleanLabel(issue);
                  return (
                    <div key={i} style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <span style={{ width:6, height:6, borderRadius:'50%', background:col, flexShrink:0 }} />
                      <span style={{ fontSize:12, color:'#334155' }}>{label}</span>
                      <span style={{ fontSize:10, color:col, fontWeight:700, marginLeft:'auto',
                                     background:`${col}15`, padding:'1px 7px', borderRadius:20 }}>{sev}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {issues.length === 0 && (
            <div style={{ fontSize:13, color:'#16a34a', fontWeight:600 }}>✓ No issues detected on this page</div>
          )}
        </div>
      )}
    </div>
  );
}

/* ── Insight card ────────────────────────────────────────────── */

function InsightCard({ insight, idx }) {
  const [open, setOpen] = useState(false);

  const rawEvidence = insight.evidence || insight.evidenceItems || [];
  const evidencePairs = Array.isArray(rawEvidence)
    ? rawEvidence
    : Object.entries(rawEvidence).map(([k, v]) => ({ key: cleanLabel(k), value: v }));

  // Detect comma-separated URL strings and split them
  const renderEvidenceValue = (val) => {
    if (typeof val !== 'string') return JSON.stringify(val);
    // If it looks like multiple URLs
    if (val.includes('http') && val.includes(',')) {
      return val.split(',').map(u => u.trim()).filter(Boolean);
    }
    return val;
  };

  const title    = cleanTitle(insight.title || insight.insightTitle || '')
    || (insight.type ? cleanLabel(insight.type) : '')
    || `Finding ${idx + 1}`;
  const body     = insight.explanation || insight.detail
    || (insight.summary && insight.summary !== insight.type ? insight.summary : '');
  const sev      = (insight.priority || insight.urgency || insight.severity || '').toLowerCase();
  const sevColor = SEVERITY_COLOR[sev] || '#94a3b8';
  const sevLabel = sev ? sev.charAt(0).toUpperCase() + sev.slice(1) + ' priority' : '';

  return (
    <div style={{
      background:'#fff', border:'1px solid #e2e8f0', borderLeft:`4px solid ${sevColor}`,
      borderRadius:10, marginBottom:10, overflow:'hidden',
    }}>
      <div style={{ padding:'14px 16px', cursor: evidencePairs.length > 0 ? 'pointer' : 'default' }}
           onClick={() => evidencePairs.length > 0 && setOpen(o => !o)}>
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:12 }}>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:14, fontWeight:700, color:'#0f172a', marginBottom: body ? 5 : 0 }}>{title}</div>
            {body && <div style={{ fontSize:13, color:'#475569', lineHeight:1.55 }}>{body}</div>}
          </div>
          {sevLabel && (
            <span style={{ fontSize:10, fontWeight:700, padding:'3px 9px', borderRadius:20, flexShrink:0,
                           background:`${sevColor}18`, color:sevColor, textTransform:'uppercase', letterSpacing:'0.3px' }}>
              {sevLabel}
            </span>
          )}
        </div>
        {evidencePairs.length > 0 && (
          <div style={{ marginTop:10, fontSize:12, color:'#3d5198', fontWeight:600, display:'flex', alignItems:'center', gap:4 }}>
            <span style={{ fontSize:10, display:'inline-block', transition:'transform 0.2s', transform: open ? 'rotate(90deg)' : 'none' }}>▶</span>
            {open ? 'Hide' : 'Show'} {evidencePairs.length} supporting data point{evidencePairs.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>
      {open && evidencePairs.length > 0 && (
        <div style={{ background:'#f8f9fc', borderTop:'1px solid #e2e8f0', padding:'12px 16px' }}>
          {evidencePairs.slice(0, 10).map((e, i) => {
            const key = typeof e === 'object' && e.key ? e.key : null;
            const val = typeof e === 'object' && e.value !== undefined ? e.value : (typeof e === 'string' ? e : JSON.stringify(e));
            const urls = typeof val === 'string' && val.includes('http') && val.includes(',')
              ? val.split(',').map(u => u.trim()).filter(Boolean) : null;
            return (
              <div key={i} style={{ padding:'6px 0', borderBottom: i < evidencePairs.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                {key && <span style={{ fontSize:11, fontWeight:700, color:'#94a3b8', marginRight:6 }}>{key}:</span>}
                {urls ? (
                  <div style={{ display:'flex', flexDirection:'column', gap:3, marginTop:4 }}>
                    {urls.map((u, j) => (
                      <span key={j} style={{ fontSize:11, color:'#3d5198', wordBreak:'break-all' }}>
                        › {u}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span style={{ fontSize:12, color:'#475569' }}>
                    {typeof val === 'boolean' ? (val ? 'Yes' : 'No') : String(val)}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ── Action card ─────────────────────────────────────────────── */

function ActionItem({ action, idx }) {
  const [open, setOpen] = useState(false);
  const title    = cleanTitle(action.title || action.actionTitle || `Action ${idx + 1}`);
  const desc     = action.action || action.description || action.detail || '';
  const pri      = (action.priority || action.urgency || '').toLowerCase();
  const priColor = PRIORITY_COLOR[pri] || '#94a3b8';
  const effortDots = EFFORT_DOTS[(action.effortLabel || action.effort || '').toLowerCase()] ?? 2;
  const impactDots = IMPACT_DOTS[(action.typicalImpact || action.impact || '').toLowerCase()] ?? 1;

  return (
    <div style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:10, marginBottom:10, overflow:'hidden' }}>
      <div style={{ padding:'14px 16px', cursor: desc ? 'pointer' : 'default' }}
           onClick={() => desc && setOpen(o => !o)}>
        <div style={{ display:'flex', alignItems:'flex-start', gap:12 }}>
          <div style={{ width:26, height:26, borderRadius:'50%', flexShrink:0, marginTop:1,
                        background:`${priColor}18`, color:priColor,
                        fontSize:12, fontWeight:800, display:'flex', alignItems:'center', justifyContent:'center' }}>
            {idx + 1}
          </div>
          <div style={{ flex:1 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8, flexWrap:'wrap' }}>
              <span style={{ fontSize:14, fontWeight:700, color:'#0f172a' }}>{title}</span>
              {pri && (
                <span style={{ fontSize:10, fontWeight:700, padding:'2px 8px', borderRadius:20,
                               background:`${priColor}18`, color:priColor,
                               textTransform:'uppercase', letterSpacing:'0.3px' }}>{pri}</span>
              )}
            </div>
            <div style={{ display:'flex', gap:20, alignItems:'center' }}>
              <DotIndicator count={effortDots} color="#64748b" label="Effort" />
              <DotIndicator count={impactDots} color="#3d5198" label="Impact" />
              {desc && (
                <span style={{ fontSize:12, color:'#3d5198', fontWeight:600, marginLeft:'auto' }}>
                  <span style={{ fontSize:10, marginRight:3, display:'inline-block', transition:'transform 0.2s', transform: open ? 'rotate(90deg)' : 'none' }}>▶</span>
                  {open ? 'Less' : 'How to do it'}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
      {open && desc && (
        <div style={{ background:'#f8f9fc', borderTop:'1px solid #e2e8f0', padding:'12px 16px 14px 54px' }}>
          <p style={{ fontSize:13, color:'#334155', lineHeight:1.6, margin:0 }}>{desc}</p>
        </div>
      )}
    </div>
  );
}

/* ── Analysis summary ────────────────────────────────────────── */

function AnalysisSummary({ overallScore, dimScores, enumFields, pageResults }) {
  const lines = [];
  const score = overallScore.value;
  const tier  = enumFields.find(([k]) => k.toLowerCase().includes('tier'))?.[1];
  const sev   = enumFields.find(([k]) => k.toLowerCase().includes('severity'))?.[1];

  if (score !== null) {
    const grade = score >= 70 ? 'strong' : score >= 40 ? 'moderate' : 'weak';
    lines.push(`Overall score is ${Math.round(score)}/100 — ${tier || grade} level.`);
  }
  if (dimScores.length > 0) {
    const sorted = [...dimScores].sort((a, b) => b.value - a.value);
    const best  = sorted[0];
    const worst = sorted[sorted.length - 1];
    if (best?.value >= 60)  lines.push(`${best.label} is your strongest signal at ${Math.round(best.value)}/100.`);
    if (worst?.value < 40)  lines.push(`${worst.label} needs the most attention — currently ${Math.round(worst.value)}/100.`);
  }
  if (pageResults?.length > 0) {
    const critical = pageResults.filter(p => p.pageScore < 40).length;
    const poor     = pageResults.filter(p => p.pageScore < 60).length;
    if (critical > 0) lines.push(`${critical} page${critical !== 1 ? 's are' : ' is'} critically under-optimised (score below 40) and need immediate attention.`);
    else if (poor > 0) lines.push(`${poor} of ${pageResults.length} pages need on-page work.`);
  }
  if (sev === 'high' || sev === 'critical') lines.push('Urgent issues detected — address the pages below first.');
  else if (sev === 'medium') lines.push('Some improvements needed — see the action plan and page breakdowns below.');

  if (lines.length === 0) return null;
  return (
    <div style={{ background:'linear-gradient(135deg,#f0f4ff 0%,#f8f9fc 100%)', border:'1px solid #d4daf5',
                  borderRadius:10, padding:'16px 20px', marginBottom:20 }}>
      <div style={{ fontSize:11, fontWeight:700, color:'#3d5198', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:8 }}>
        Analysis Summary
      </div>
      {lines.map((line, i) => (
        <p key={i} style={{ fontSize:13, color:'#334155', lineHeight:1.6, margin:0, marginBottom: i < lines.length - 1 ? 4 : 0 }}>{line}</p>
      ))}
    </div>
  );
}

/* ── Score panel ─────────────────────────────────────────────── */

function ScorePanel({ overallScore, dimScores, statCells }) {
  if (overallScore.value === null && dimScores.length === 0) return null;
  return (
    <div style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:12, padding:'20px 22px', marginBottom:20 }}>
      <div style={{ fontSize:11, fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:16 }}>Scores</div>
      <div style={{ display:'flex', gap:28, alignItems:'flex-start', flexWrap:'wrap' }}>
        {overallScore.value !== null && <ScoreRing value={overallScore.value} label="Overall" size={100} />}
        {dimScores.length > 0 && (
          <div style={{ flex:1, minWidth:220 }}>
            {dimScores.slice(0, 8).map(({ label, value }) => <ScoreBar key={label} label={label} value={value} />)}
          </div>
        )}
      </div>
      {statCells.length > 0 && (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(130px,1fr))', gap:10, marginTop:16, paddingTop:16, borderTop:'1px solid #f1f5f9' }}>
          {statCells.slice(0, 8).map(({ label, value }) => (
            <div key={label} style={{ background:'#f8f9fc', borderRadius:8, padding:'10px 12px' }}>
              <div style={{ fontSize:10, fontWeight:600, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.4px', marginBottom:3 }}>{label}</div>
              <div style={{ fontSize:18, fontWeight:800, color:'#0f172a' }}>{typeof value === 'number' && value % 1 !== 0 ? value.toFixed(1) : value}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Trust signals ───────────────────────────────────────────── */

function TrustPanel({ signals }) {
  if (!signals?.length) return null;
  return (
    <div style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:12, padding:'16px 20px', marginBottom:20 }}>
      <div style={{ fontSize:11, fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:12 }}>Trust Signals</div>
      <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
        {signals.map((sig, i) => {
          const label = sig.type ? cleanLabel(sig.type) : String(sig);
          const ok    = sig.value === true || sig.value === 'true';
          return (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:6,
                                  background: ok ? '#f0fdf4' : '#fef2f2',
                                  border:`1px solid ${ok ? '#bbf7d0' : '#fecaca'}`,
                                  borderRadius:8, padding:'6px 12px' }}>
              <span style={{ fontSize:14 }}>{ok ? '✓' : '✗'}</span>
              <span style={{ fontSize:12, fontWeight:600, color: ok ? '#16a34a' : '#dc2626' }}>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Section header ──────────────────────────────────────────── */

function SectionHead({ title, count, subtitle }) {
  return (
    <div style={{ marginBottom:12 }}>
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        <span style={{ fontSize:14, fontWeight:700, color:'#0f172a' }}>{title}</span>
        {count !== undefined && (
          <span style={{ fontSize:11, fontWeight:700, color:'#3d5198', background:'#eef0f9', borderRadius:20, padding:'2px 8px' }}>{count}</span>
        )}
      </div>
      {subtitle && <p style={{ fontSize:12, color:'#94a3b8', margin:'4px 0 0' }}>{subtitle}</p>}
    </div>
  );
}

/* ── Tag ─────────────────────────────────────────────────────── */

function Tag({ label, value }) {
  return (
    <span style={{ fontSize:11, background:'#f1f5f9', color:'#475569', borderRadius:6, padding:'2px 8px', fontWeight:500 }}>
      <span style={{ color:'#94a3b8' }}>{label}: </span>{value}
    </span>
  );
}

/* ── Data normalization ──────────────────────────────────────── */

function normalizeResult(result) {
  const ar = result.actionResult  || {};
  const ir = result.insightResult || {};
  const ap = result.analysisResult?.analysisPayload || {};

  const insights = ar.insightsPayload || ir.insightsPayload || result.insights || [];
  const actions  = ar.actionsPayload  || result.actions  || [];

  // pageResults is the key for on_page_seo_scorer — fall back to pages array
  const pageResults = ap.pageResults || ap.pages || result.pages || [];

  const overallScore = { key:null, value:null, label:null };
  const dimScores    = [];
  const statCells    = [];

  for (const [k, v] of Object.entries(ap)) {
    if (k === 'pageResults' || k === 'pages' || k === 'normalizedInput') continue;
    const kl = k.toLowerCase();
    if (typeof v === 'number') {
      if (kl.includes('overall') && kl.includes('score')) {
        overallScore.key = k; overallScore.value = v; overallScore.label = cleanLabel(k);
      } else if ((kl.includes('average') && kl.includes('score')) || kl === 'siteaveragescore') {
        overallScore.key = k; overallScore.value = v; overallScore.label = 'Site Average Score';
      } else if (kl.includes('score') || kl.includes('rate')) {
        dimScores.push({ label:cleanLabel(k), value:v });
      } else if (!kl.includes('ratio') || v > 1) {
        statCells.push({ label:cleanLabel(k), value:v });
      }
    } else if (v && typeof v === 'object' && !Array.isArray(v)) {
      const scoreEntry = Object.entries(v).find(([sk]) => sk.toLowerCase().endsWith('score'));
      if (scoreEntry && typeof scoreEntry[1] === 'number') {
        dimScores.push({ label:cleanLabel(k), value:scoreEntry[1] });
      }
      for (const [sk, sv] of Object.entries(v)) {
        if (typeof sv === 'number' && !sk.toLowerCase().endsWith('score') && !sk.toLowerCase().includes('ratio') && sv > 1) {
          statCells.push({ label:cleanLabel(sk), value:sv });
        }
      }
    }
  }

  const enumFields = Object.entries(ap).filter(([k, v]) =>
    typeof v === 'string' && !['moduleKey','niche','siteScoreBand','scoreBand','scoreSeverity'].includes(k)
  );

  // Enum fields that are worth showing as status pills
  const statusEnums = Object.entries(ap).filter(([k, v]) =>
    typeof v === 'string' && ['siteScoreBand','scoreBand','scoreSeverity'].includes(k)
  );

  const trustSignals = ap.trustSignals
    ? (Array.isArray(ap.trustSignals)
        ? ap.trustSignals
        : Object.entries(ap.trustSignals).map(([k, v]) => ({ type:k, value:v })))
    : null;

  const keywords     = ap.keywords     || result.keywords     || [];
  const competitors  = ap.competitors  || result.competitors  || [];
  const sections     = ap.sections     || result.sections     || [];
  const targetTopics = ap.targetTopics || result.targetTopics || [];

  return { insights, actions, pageResults, keywords, competitors, sections,
           targetTopics, trustSignals, overallScore, dimScores, statCells,
           enumFields, statusEnums, ap };
}

/* ── Main renderer ───────────────────────────────────────────── */

export default function ResultRenderer({ moduleKey, result }) {
  if (!result || Object.keys(result).length === 0) return null;

  const { status } = result;
  const { insights, actions, pageResults, keywords, competitors, sections,
          targetTopics, trustSignals, overallScore, dimScores, statCells,
          enumFields, statusEnums, ap } = normalizeResult(result);

  // Sort pages worst-first for maximum signal
  const sortedPages = [...pageResults].sort((a, b) => (a.pageScore ?? 100) - (b.pageScore ?? 100));

  const hasData = overallScore.value !== null || dimScores.length > 0 ||
                  insights.length > 0 || actions.length > 0 || pageResults.length > 0;

  return (
    <div>
      {/* Status pills */}
      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:20, flexWrap:'wrap' }}>
        {status && (
          <span style={{ fontSize:10, fontWeight:700, padding:'3px 10px', borderRadius:20,
                         background:'#f0fdf4', color:'#16a34a', textTransform:'uppercase', letterSpacing:'0.4px' }}>
            {status.replace(/_/g,' ')}
          </span>
        )}
        {statusEnums.map(([k, v]) => (
          <span key={k} style={{ fontSize:11, padding:'3px 9px', borderRadius:20, background:'#f1f5f9', color:'#475569', fontWeight:600 }}>
            {cleanLabel(k)}: <strong style={{ color:'#0f172a' }}>{v}</strong>
          </span>
        ))}
        {enumFields.slice(0, 3).map(([k, v]) => (
          <span key={k} style={{ fontSize:11, padding:'3px 9px', borderRadius:20, background:'#f1f5f9', color:'#475569', fontWeight:500 }}>
            {cleanLabel(k)}: <strong style={{ color:'#0f172a' }}>{v}</strong>
          </span>
        ))}
      </div>

      {/* Scores */}
      <ScorePanel overallScore={overallScore} dimScores={dimScores} statCells={statCells} />

      {/* Analysis summary */}
      <AnalysisSummary overallScore={overallScore} dimScores={dimScores}
                       enumFields={enumFields} pageResults={pageResults} />

      {/* Trust signals */}
      <TrustPanel signals={trustSignals} />

      {/* Key Findings */}
      {insights.length > 0 && (
        <div style={{ marginBottom:24 }}>
          <SectionHead title="Key Findings" count={insights.length} />
          {insights.map((ins, i) => <InsightCard key={i} insight={ins} idx={i} />)}
        </div>
      )}

      {/* Per-page breakdown */}
      {sortedPages.length > 0 && (
        <div style={{ marginBottom:24 }}>
          <SectionHead
            title="Page-by-Page Breakdown"
            count={sortedPages.length}
            subtitle="Sorted worst-first. Tap any page to see its score breakdown and specific issues."
          />
          {sortedPages.map((page, i) => (
            <PageCard key={page.url || i} page={page} rank={i + 1} />
          ))}
        </div>
      )}

      {/* Action Plan */}
      {actions.length > 0 && (
        <div style={{ marginBottom:24 }}>
          <SectionHead title="Action Plan" count={actions.length}
                       subtitle="Tap any action to expand the step-by-step guide." />
          {actions.map((act, i) => <ActionItem key={i} action={act} idx={i} />)}
        </div>
      )}

      {/* Keywords */}
      {keywords.length > 0 && (
        <div style={{ marginBottom:24 }}>
          <SectionHead title="Keywords" count={keywords.length} />
          {keywords.slice(0, 30).map((kw, i) => (
            <div key={i} style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:8,
                                  padding:'10px 14px', marginBottom:7, display:'flex', alignItems:'center', gap:10 }}>
              <span style={{ flex:1, fontSize:13, fontWeight:600, color:'#0f172a' }}>
                {kw.keyword || kw.query || kw.term}
              </span>
              {kw.position   !== undefined && <Tag label="Pos"    value={typeof kw.position === 'number' ? kw.position.toFixed(1) : kw.position} />}
              {kw.volume     !== undefined && <Tag label="Vol"    value={kw.volume} />}
              {kw.difficulty !== undefined && <Tag label="Diff"   value={kw.difficulty} />}
              {kw.clicks     !== undefined && <Tag label="Clicks" value={kw.clicks} />}
            </div>
          ))}
          {keywords.length > 30 && <div style={{ fontSize:12, color:'#94a3b8', textAlign:'center', padding:'8px 0' }}>+{keywords.length - 30} more</div>}
        </div>
      )}

      {/* Competitors */}
      {competitors.length > 0 && (
        <div style={{ marginBottom:24 }}>
          <SectionHead title="Competitors" count={competitors.length} />
          {competitors.map((c, i) => (
            <div key={i} style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:8,
                                  padding:'12px 14px', marginBottom:7, display:'flex', alignItems:'center', gap:10 }}>
              <span style={{ flex:1, fontSize:13, fontWeight:600, color:'#0f172a' }}>{c.competitorRef || c.domain}</span>
              {c.keywordCoverageScore !== undefined && <Tag label="KW Coverage" value={c.keywordCoverageScore} />}
              {c.rankVisibilityScore  !== undefined && <Tag label="Visibility"  value={c.rankVisibilityScore} />}
              {c.domainAuthority > 0  && <Tag label="DA" value={c.domainAuthority} />}
            </div>
          ))}
        </div>
      )}

      {/* Topics */}
      {targetTopics.length > 0 && (
        <div style={{ marginBottom:24 }}>
          <SectionHead title="Target Topics" count={targetTopics.length} />
          <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
            {targetTopics.slice(0, 20).map((t, i) => (
              <div key={i} style={{ background:'#eef0f9', borderRadius:8, padding:'6px 12px', fontSize:13, fontWeight:600, color:'#3d5198' }}>
                {t.topicKey}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sections */}
      {sections.length > 0 && (
        <div style={{ marginBottom:24 }}>
          <SectionHead title="Content Sections" count={sections.length} />
          {sections.slice(0, 8).map((s, i) => (
            <div key={i} style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:8, padding:'12px 14px', marginBottom:7 }}>
              <div style={{ fontSize:13, fontWeight:700, color:'#0f172a', marginBottom:3 }}>{s.title || s.sectionRef}</div>
              {s.content && <div style={{ fontSize:12, color:'#475569', lineHeight:1.5, maxHeight:56, overflow:'hidden' }}>{s.content.slice(0,200)}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Fallback */}
      {!hasData && (
        <details>
          <summary style={{ fontSize:12, color:'#94a3b8', cursor:'pointer', padding:'8px 0' }}>View raw data</summary>
          <pre style={{ background:'#0f172a', color:'#94a3b8', padding:16, borderRadius:8,
                        fontSize:11, lineHeight:1.6, overflow:'auto', maxHeight:400, marginTop:8, whiteSpace:'pre-wrap' }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        </details>
      )}
    </div>
  );
}
