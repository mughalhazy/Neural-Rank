const MODULE_KEY = "unified_workflow_layer";
const { normalizeProductTarget } = require("../../core/targeting");
const {
  getPriorityScore,
  normalizePriority,
  orderPriorityEntries,
} = require("../../core/prioritization");
const { calculateConfidence } = require("../../core/confidenceScore");

const MODULE_WEIGHTS = Object.freeze({
  technical_seo_audit:      1.5,
  backlink_intelligence:    1.4,
  analytics_integration:    1.3,
  search_intent_classifier: 1.2,
  eeat_signals:             1.1,
  on_page_seo_scorer:       1.1,
  review_analysis:          1.0,
  content_listing_insights: 1.0,
  keyword_analysis:         1.0,
  rank_tracking:            1.0,
  competitor_analysis:      1.0,
  optimization_layer:       1.0,
  creative_messaging_layer: 1.0,
  serp_feature_analyzer:    1.0,
  topical_authority:        1.0,
  site_architecture:        1.0,
  local_seo:                1.0,
});

const QUICK_WIN_ACTION_TYPES = new Set([
  "push_page2_keywords",
  "push_page2_rankings",
  "push_page2_to_page1",
]);

function normalizeText(value) {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value).trim();
}

function normalizeModuleResult(result, index) {
  const moduleKey =
    normalizeText(result?.moduleKey) ||
    normalizeText(result?.module) ||
    `module_${index + 1}`;

  const insights = Array.isArray(result?.flow?.insight)
    ? result.flow.insight
    : Array.isArray(result?.insights)
      ? result.insights
      : [];
  const priorities = Array.isArray(result?.flow?.priority)
    ? result.flow.priority
    : Array.isArray(result?.priorities)
      ? result.priorities
      : [];
  const actions = Array.isArray(result?.flow?.action)
    ? result.flow.action
    : Array.isArray(result?.actions)
      ? result.actions
      : [];

  return {
    moduleKey,
    status: normalizeText(result?.status) || "completed",
    insights,
    priorities,
    actions,
  };
}

function normalizeInput(moduleInput = {}, adapterResult = {}) {
  const sourceResults = Array.isArray(moduleInput.moduleResults)
    ? moduleInput.moduleResults
    : Array.isArray(moduleInput.orchestrationResults)
      ? moduleInput.orchestrationResults
      : Array.isArray(adapterResult.moduleResults)
        ? adapterResult.moduleResults
        : [];

  return {
    moduleKey: MODULE_KEY,
    productTarget: normalizeProductTarget(moduleInput),
    moduleResults: sourceResults.map(normalizeModuleResult),
  };
}

function priorityWeight(priority) {
  return getPriorityScore(normalizePriority(priority));
}

function summarizeModule(moduleResult) {
  const highestPriority = orderPriorityEntries(
    moduleResult.priorities.map((entry) => ({
      moduleKey: moduleResult.moduleKey,
      type: entry?.type || "priority_item",
      priority: entry?.priority || "low",
      reference:
        entry?.clusterKey ||
        entry?.sectionRef ||
        entry?.assetRef ||
        entry?.competitorRef ||
        entry?.keyword ||
        null,
    })),
  )
    .map((entry) => entry.priority)
    .sort((left, right) => priorityWeight(right) - priorityWeight(left))[0] || "low";

  return {
    moduleKey: moduleResult.moduleKey,
    insightCount: moduleResult.insights.length,
    priorityCount: moduleResult.priorities.length,
    actionCount: moduleResult.actions.length,
    highestPriority,
  };
}

function applyModuleWeight(priority, moduleKey) {
  const weight = MODULE_WEIGHTS[moduleKey] || 1.0;
  const baseScore = getPriorityScore(normalizePriority(priority));
  return Math.round(baseScore * weight);
}

function consolidatePriorities(moduleResults) {
  const entries = moduleResults.flatMap((moduleResult) =>
    moduleResult.priorities.map((priorityEntry) => ({
      moduleKey: moduleResult.moduleKey,
      type: priorityEntry?.type || "priority_item",
      priority: priorityEntry?.priority || "low",
      businessValue: applyModuleWeight(priorityEntry?.priority || "low", moduleResult.moduleKey),
      reference:
        priorityEntry?.clusterKey ||
        priorityEntry?.sectionRef ||
        priorityEntry?.assetRef ||
        priorityEntry?.competitorRef ||
        priorityEntry?.keyword ||
        null,
    })),
  );
  return orderPriorityEntries(entries);
}

function detectFoundationIssue(moduleResults) {
  const techAudit = moduleResults.find((r) => r.moduleKey === "technical_seo_audit");
  if (!techAudit) return null;

  const analysisPayload = techAudit.flow?.analysis?.analysisPayload ?? techAudit.analysisPayload ?? null;
  const healthScore = analysisPayload?.overallHealthScore ?? null;

  if (healthScore !== null && healthScore < 50) {
    return {
      type: "fix_technical_foundation_first",
      priority: "high",
      moduleKey: "technical_seo_audit",
      action: `Technical SEO health score is ${healthScore}/100 — the technical foundation must be stabilised before other optimisation work will have full impact. Resolve Core Web Vitals, crawlability, and indexation issues first.`,
      technicalHealthScore: healthScore,
    };
  }
  return null;
}

function buildQuickWinCluster(moduleResults) {
  const quickWinActions = [];

  for (const result of moduleResults) {
    for (const action of result.actions) {
      if (QUICK_WIN_ACTION_TYPES.has(action?.type)) {
        quickWinActions.push({
          moduleKey: result.moduleKey,
          type: action.type,
          keywords: action.keywords || [],
          action: action.action || "",
        });
      }
    }
  }

  if (quickWinActions.length === 0) return null;

  const allKeywords = [...new Set(quickWinActions.flatMap((a) => a.keywords))];
  return {
    type: "quick_win_cluster",
    priority: "high",
    keywordCount: allKeywords.length,
    keywords: allKeywords.slice(0, 10),
    sources: quickWinActions.map((a) => a.moduleKey),
    action: `${allKeywords.length} page-2 keyword(s) identified across ${quickWinActions.length} module(s). These represent the highest-ROI ranking opportunity — a small push in authority or content can move them to page 1.`,
  };
}

function consolidateActions(moduleResults) {
  return moduleResults.flatMap((moduleResult) =>
    moduleResult.actions.map((actionEntry) => ({
      moduleKey: moduleResult.moduleKey,
      type: actionEntry?.type || "action_item",
      priority: actionEntry?.priority || "low",
      action: normalizeText(actionEntry?.action) || "No action text provided.",
      reference:
        actionEntry?.clusterKey ||
        actionEntry?.sectionRef ||
        actionEntry?.assetRef ||
        actionEntry?.competitorRef ||
        actionEntry?.keyword ||
        null,
    })),
  );
}

const CONFLICT_PAIRS = [
  {
    actionA: 'add_content',
    actionB: 'consolidate_content',
    description: 'One module suggests adding content while another suggests consolidation.',
    recommendation: 'Audit content depth vs. duplication first — prioritise the highest-traffic page.',
  },
  {
    actionA: 'increase_keyword_density',
    actionB: 'reduce_keyword_density',
    description: 'Keyword density recommendations conflict between modules.',
    recommendation: 'Target 1–2% density on the primary keyword; use LSI terms for supporting context.',
  },
];

function detectConflicts(moduleResults) {
  const actionTypeMap = new Map();
  for (const result of moduleResults) {
    for (const action of result.actions) {
      const t = action?.type;
      if (!t) continue;
      if (!actionTypeMap.has(t)) actionTypeMap.set(t, []);
      if (!actionTypeMap.get(t).includes(result.moduleKey)) {
        actionTypeMap.get(t).push(result.moduleKey);
      }
    }
  }
  const conflicts = [];
  for (const pair of CONFLICT_PAIRS) {
    if (actionTypeMap.has(pair.actionA) && actionTypeMap.has(pair.actionB)) {
      conflicts.push({
        modules: [...new Set([...actionTypeMap.get(pair.actionA), ...actionTypeMap.get(pair.actionB)])],
        description: pair.description,
        recommendation: pair.recommendation,
      });
    }
  }
  return conflicts;
}

function detectConvergentSignals(moduleResults) {
  const insightTypeMap = new Map();
  for (const result of moduleResults) {
    for (const insight of result.insights) {
      const type = insight?.type || insight?.signal || null;
      if (!type) continue;
      if (!insightTypeMap.has(type)) insightTypeMap.set(type, []);
      if (!insightTypeMap.get(type).includes(result.moduleKey)) {
        insightTypeMap.get(type).push(result.moduleKey);
      }
    }
  }
  return Array.from(insightTypeMap.entries())
    .filter(([, modules]) => modules.length >= 2)
    .map(([issue, flaggedBy]) => ({
      issue,
      flaggedBy,
      combinedSeverity: flaggedBy.length >= 3 ? 'high' : 'medium',
    }))
    .sort((a, b) => b.flaggedBy.length - a.flaggedBy.length);
}

function buildTopIssues(consolidatedPriorities, convergentSignals, foundationIssue) {
  const top = [];
  if (foundationIssue) {
    top.push({ issue: foundationIssue.type, source: 'technical_seo_audit', severity: 'high' });
  }
  for (const p of consolidatedPriorities.filter(p => p.priority === 'high').slice(0, 5)) {
    if (top.length < 8) top.push({ issue: p.type, source: p.moduleKey, severity: 'high' });
  }
  for (const s of convergentSignals.slice(0, 3)) {
    if (top.length < 8) top.push({ issue: s.issue, source: s.flaggedBy.join(', '), severity: s.combinedSeverity });
  }
  return top.slice(0, 8);
}

function analyzeUnifiedWorkflowLayer(moduleInput = {}, adapterResult = {}) {
  const normalizedInput = normalizeInput(moduleInput, adapterResult);
  const moduleSummaries = normalizedInput.moduleResults.map(summarizeModule);
  const consolidatedPriorities = consolidatePriorities(normalizedInput.moduleResults);
  const consolidatedActions = consolidateActions(normalizedInput.moduleResults);
  const foundationIssue = detectFoundationIssue(normalizedInput.moduleResults);
  const quickWinCluster = buildQuickWinCluster(normalizedInput.moduleResults);
  const conflicts = detectConflicts(normalizedInput.moduleResults);
  const convergentSignals = detectConvergentSignals(normalizedInput.moduleResults);
  const topIssues = buildTopIssues(consolidatedPriorities, convergentSignals, foundationIssue);

  const confidence = calculateConfidence({
    fields: ['moduleSummaries', 'consolidatedPriorities', 'consolidatedActions', normalizedInput.moduleResults.length ? 'moduleResults' : null].filter(Boolean),
    required: ['moduleSummaries', 'consolidatedPriorities', 'consolidatedActions', 'moduleResults'],
    sampleSize: normalizedInput.moduleResults.length,
    sampleTarget: 8,
  });

  return {
    normalizedInput,
    moduleSummaries,
    consolidatedPriorities,
    consolidatedActions,
    foundationIssue,
    quickWinCluster,
    conflicts,
    convergentSignals,
    topIssues,
    confidence,
    summary: {
      moduleCount: normalizedInput.moduleResults.length,
      modulesWithActions: moduleSummaries.filter((item) => item.actionCount > 0).length,
      totalInsights: moduleSummaries.reduce((total, item) => total + item.insightCount, 0),
      totalActions: moduleSummaries.reduce((total, item) => total + item.actionCount, 0),
      highestPriorityCount: consolidatedPriorities.filter(
        (item) => item.priority === "high",
      ).length,
      hasFoundationIssue: Boolean(foundationIssue),
      hasQuickWins: Boolean(quickWinCluster),
      conflictCount: conflicts.length,
      convergentSignalCount: convergentSignals.length,
    },
  };
}

module.exports = {
  MODULE_KEY,
  analyzeUnifiedWorkflowLayer,
};
