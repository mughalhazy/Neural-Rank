import React, { useState } from 'react';
import { findModule } from '../moduleConfig.js';

function priorityChip(p) {
  if (!p) return null;
  const cls = { critical: 'chip-critical', high: 'chip-high', medium: 'chip-medium', low: 'chip-low',
                 urgent: 'chip-urgent', watch: 'chip-watch' }[String(p).toLowerCase()] || 'chip-idle';
  return <span className={`chip ${cls}`}>{p}</span>;
}

function statusChip(status) {
  if (!status) return null;
  const map = {
    integration_connected:  'chip-connected',
    integration_not_connected: 'chip-incomplete',
    integration_incomplete: 'chip-stub',
    integration_error:      'chip-error',
    ok: 'chip-connected',
    error: 'chip-error',
  };
  const cls = map[status] || 'chip-idle';
  const label = status.replace(/^integration_/, '').replace(/_/g, ' ');
  return <span className={`chip ${cls}`}>{label}</span>;
}

function InsightCard({ insight, idx }) {
  const [open, setOpen] = useState(false);
  const evidence = insight.evidence || insight.evidenceItems || [];
  const title = insight.title || insight.insightTitle || insight.summary || `Insight ${idx + 1}`;
  const body = insight.explanation || insight.summary || insight.detail || '';
  const priority = insight.priority || insight.urgency || insight.priorityLevel;

  return (
    <div className="insight-card">
      <div className="insight-card-header">
        <div className="insight-card-title">{title}</div>
        {priorityChip(priority)}
      </div>
      {body && body !== title && <div className="insight-card-body">{body}</div>}
      {(insight.type || insight.category) && (
        <div className="insight-card-meta">
          {insight.type && <span className="meta-tag">{insight.type}</span>}
          {insight.category && <span className="meta-tag">{insight.category}</span>}
          {insight.score !== undefined && <span className="meta-tag">score: {insight.score}</span>}
          {insight.impact && <span className="meta-tag">impact: {insight.impact}</span>}
        </div>
      )}
      {evidence.length > 0 && (
        <details style={{ marginTop: 8 }}>
          <summary>{evidence.length} evidence item{evidence.length !== 1 ? 's' : ''}</summary>
          <div style={{ paddingTop: 8 }}>
            {evidence.slice(0, 6).map((e, i) => (
              <div key={i} style={{ fontSize: 12, color: 'var(--text-2)', padding: '4px 0', borderBottom: '1px solid var(--border-light)' }}>
                {typeof e === 'string' ? e : e.text || e.value || e.description || JSON.stringify(e)}
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}

function ActionItem({ action, idx }) {
  const title = action.title || action.actionTitle || action.action || `Action ${idx + 1}`;
  const desc = action.description || action.detail || action.explanation || '';
  const priority = action.priority || action.urgency;
  const effort = action.effort || action.estimatedEffort;

  return (
    <div className="action-item">
      <div className="action-number">{idx + 1}</div>
      <div className="action-body">
        <div className="action-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {title}
          {priorityChip(priority)}
        </div>
        {desc && <div className="action-desc">{desc}</div>}
        {(effort || action.impact) && (
          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            {effort && <span className="meta-tag">effort: {effort}</span>}
            {action.impact && <span className="meta-tag">impact: {action.impact}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

// Generic key-value renderer for flat objects
function KVBlock({ data, exclude = [] }) {
  const entries = Object.entries(data).filter(([k, v]) => {
    if (exclude.includes(k)) return false;
    if (Array.isArray(v) && v.length === 0) return false;
    if (v === null || v === undefined) return false;
    return true;
  });
  if (entries.length === 0) return null;

  const scalars = entries.filter(([, v]) => typeof v !== 'object');
  const objects = entries.filter(([, v]) => typeof v === 'object');

  return (
    <div>
      {scalars.length > 0 && (
        <div className="data-grid" style={{ marginBottom: objects.length > 0 ? 12 : 0 }}>
          {scalars.map(([k, v]) => (
            <div className="data-cell" key={k}>
              <div className="data-cell-label">{k.replace(/_/g, ' ')}</div>
              <div className="data-cell-value" style={{ fontSize: 15, wordBreak: 'break-all' }}>
                {String(v)}
              </div>
            </div>
          ))}
        </div>
      )}
      {objects.map(([k, v]) => (
        <details key={k} style={{ marginBottom: 8 }}>
          <summary>{k.replace(/_/g, ' ')} ({Array.isArray(v) ? `${v.length} items` : 'object'})</summary>
          <div className="json-viewer" style={{ marginTop: 8 }}>
            {JSON.stringify(v, null, 2)}
          </div>
        </details>
      ))}
    </div>
  );
}

export default function ResultRenderer({ moduleKey, result }) {
  if (!result) return null;

  const {
    status,
    moduleKey: _mk,
    insights = [],
    actions = [],
    priorityScore,
    normalizedPayload,
    reason,
    ...rest
  } = result;

  const topLevelExclude = ['status', 'moduleKey', 'insights', 'actions', 'priorityScore',
                           'normalizedPayload', 'reason', 'adapterStatus', '_raw'];

  const payload = normalizedPayload || {};
  const payloadExclude = [];

  // Extract well-known arrays from payload for nice display
  const pages = payload.pages || rest.pages || [];
  const keywords = payload.keywords || rest.keywords || [];
  const competitors = payload.competitors || rest.competitors || [];
  const sections = payload.sections || rest.sections || [];
  const targetTopics = payload.targetTopics || rest.targetTopics || [];
  const existingContent = payload.existingContent || rest.existingContent || [];
  const trustSignals = payload.trustSignals || rest.trustSignals || null;

  return (
    <div>
      {/* Status row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        {statusChip(status)}
        {priorityScore !== undefined && (
          <span className="chip chip-idle">priority score: {priorityScore}</span>
        )}
        {reason && <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{reason}</span>}
      </div>

      {/* Insights */}
      {insights.length > 0 && (
        <div className="result-section">
          <div className="result-section-title">Insights ({insights.length})</div>
          {insights.map((ins, i) => <InsightCard key={ins.insightRef || i} insight={ins} idx={i} />)}
        </div>
      )}

      {/* Actions */}
      {actions.length > 0 && (
        <div className="result-section">
          <div className="result-section-title">Actions ({actions.length})</div>
          {actions.map((act, i) => <ActionItem key={act.actionRef || i} action={act} idx={i} />)}
        </div>
      )}

      {/* Keywords */}
      {keywords.length > 0 && (
        <div className="result-section">
          <div className="result-section-title">Keywords ({keywords.length})</div>
          {keywords.slice(0, 30).map((kw, i) => (
            <div className="insight-card" key={i} style={{ padding: '10px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>
                  {kw.keyword || kw.query || kw.term}
                </span>
                {kw.position !== undefined && <span className="meta-tag">pos: {typeof kw.position === 'number' ? kw.position.toFixed(1) : kw.position}</span>}
                {kw.volume !== undefined && <span className="meta-tag">vol: {kw.volume}</span>}
                {kw.difficulty !== undefined && <span className="meta-tag">diff: {kw.difficulty}</span>}
                {kw.clicks !== undefined && <span className="meta-tag">clicks: {kw.clicks}</span>}
                {kw.impressions !== undefined && <span className="meta-tag">impr: {kw.impressions}</span>}
                {kw.existingContentType && <span className="meta-tag">{kw.existingContentType}</span>}
              </div>
              {kw.url && <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{kw.url}</div>}
            </div>
          ))}
          {keywords.length > 30 && (
            <div className="text-muted" style={{ textAlign: 'center', paddingTop: 8 }}>
              +{keywords.length - 30} more
            </div>
          )}
        </div>
      )}

      {/* Competitors */}
      {competitors.length > 0 && (
        <div className="result-section">
          <div className="result-section-title">Competitors ({competitors.length})</div>
          {competitors.map((c, i) => (
            <div className="insight-card" key={i} style={{ padding: '12px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{c.competitorRef || c.domain}</span>
                {c.keywordCoverageScore !== undefined && <span className="meta-tag">kw: {c.keywordCoverageScore}</span>}
                {c.rankVisibilityScore !== undefined && <span className="meta-tag">rank: {c.rankVisibilityScore}</span>}
                {c.serpOverlapScore !== undefined && <span className="meta-tag">serp: {c.serpOverlapScore}</span>}
                {c.domainAuthority > 0 && <span className="meta-tag">DA: {c.domainAuthority}</span>}
              </div>
              {c.notes?.length > 0 && (
                <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 4 }}>{c.notes[0]}</div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Pages (on-page SEO, site architecture) */}
      {pages.length > 0 && (
        <div className="result-section">
          <div className="result-section-title">Pages ({pages.length})</div>
          {pages.slice(0, 20).map((p, i) => (
            <div className="insight-card" key={i} style={{ padding: '10px 14px' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-1)', marginBottom: 3, wordBreak: 'break-all' }}>
                {p.url}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {p.title && <span className="meta-tag">{p.title.slice(0, 60)}</span>}
                {p.wordCount !== undefined && <span className="meta-tag">{p.wordCount} words</span>}
                {p.depth !== undefined && <span className="meta-tag">depth {p.depth}</span>}
                {p.inboundInternalLinks !== undefined && <span className="meta-tag">{p.inboundInternalLinks} inbound links</span>}
                {p.h1 && <span className="meta-tag">H1: {p.h1.slice(0, 40)}</span>}
                {p.hasSchema && <span className="meta-tag chip-connected">has schema</span>}
              </div>
            </div>
          ))}
          {pages.length > 20 && (
            <div className="text-muted" style={{ textAlign: 'center', paddingTop: 8 }}>+{pages.length - 20} more</div>
          )}
        </div>
      )}

      {/* Sections (optimization layer) */}
      {sections.length > 0 && (
        <div className="result-section">
          <div className="result-section-title">Content Sections ({sections.length})</div>
          {sections.slice(0, 10).map((s, i) => (
            <div className="insight-card" key={i}>
              <div className="insight-card-title">{s.title || s.sectionRef}</div>
              {s.content && (
                <div className="insight-card-body" style={{ marginTop: 6, maxHeight: 80, overflow: 'hidden' }}>
                  {s.content.slice(0, 200)}…
                </div>
              )}
              {s.relatedTerms?.length > 0 && (
                <div className="insight-card-meta">
                  {s.relatedTerms.map((t, j) => <span key={j} className="meta-tag">{t}</span>)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Topics (topical authority) */}
      {targetTopics.length > 0 && (
        <div className="result-section">
          <div className="result-section-title">Target Topics ({targetTopics.length})</div>
          {targetTopics.slice(0, 15).map((t, i) => (
            <div className="insight-card" key={i} style={{ padding: '10px 14px' }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{t.topicKey}</div>
              {t.subtopics?.length > 0 && (
                <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                  {t.subtopics.slice(0, 5).join(', ')}{t.subtopics.length > 5 ? ` +${t.subtopics.length - 5}` : ''}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Trust signals (E-E-A-T) */}
      {trustSignals && (
        <div className="result-section">
          <div className="result-section-title">Trust Signals</div>
          <div className="data-grid">
            {Object.entries(trustSignals).map(([k, v]) => (
              <div className="data-cell" key={k}>
                <div className="data-cell-label">{k.replace(/_/g, ' ')}</div>
                <div className="data-cell-value" style={{ fontSize: 15 }}>
                  {typeof v === 'boolean' ? (v ? '✓' : '✗') : String(v)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Remaining top-level scalars */}
      {(() => {
        const remaining = {};
        for (const [k, v] of Object.entries(rest)) {
          if (topLevelExclude.includes(k)) continue;
          if (['pages','keywords','competitors','sections','targetTopics','existingContent','trustSignals'].includes(k)) continue;
          remaining[k] = v;
        }
        const hasRemaining = Object.keys(remaining).length > 0;
        const hasPayloadExtra = Object.keys(payload).length > 0;
        if (!hasRemaining && !hasPayloadExtra) return null;
        return (
          <div className="result-section">
            <div className="result-section-title">Additional Data</div>
            {hasRemaining && <KVBlock data={remaining} exclude={topLevelExclude} />}
            {hasPayloadExtra && (
              <details style={{ marginTop: 8 }}>
                <summary>Raw normalizedPayload</summary>
                <div className="json-viewer" style={{ marginTop: 8 }}>
                  {JSON.stringify(payload, null, 2)}
                </div>
              </details>
            )}
          </div>
        );
      })()}
    </div>
  );
}
