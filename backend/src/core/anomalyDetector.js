function _mean(values) {
  return values.reduce((s, v) => s + v, 0) / values.length;
}

function _stdDev(values, avg) {
  const variance = values.reduce((s, v) => s + Math.pow(v - avg, 2), 0) / values.length;
  return Math.sqrt(variance);
}

function detectOutlier(values, threshold = 2.5) {
  if (!Array.isArray(values) || values.length < 3) return [];
  const avg = _mean(values);
  const sd = _stdDev(values, avg);
  if (sd === 0) return [];
  return values
    .map((v, i) => ({ i, z: Math.abs((v - avg) / sd) }))
    .filter(({ z }) => z > threshold)
    .map(({ i }) => i);
}

const HINTS = {
  internalLinks: 'review for silo imbalance',
  depth:         'page may be hard to crawl',
  coveragePct:   'topic cluster has a sharp coverage gap',
};

function flagPageAnomaly(pages, metric, threshold = 2.5) {
  if (!Array.isArray(pages) || pages.length < 3) return [];
  const values = pages.map(p => Number(p[metric] ?? 0));
  const avg = _mean(values);
  const sd = _stdDev(values, avg);
  if (sd === 0) return [];
  const hint = HINTS[metric] || 'investigate for root cause';
  return pages
    .map((page, i) => {
      const v = values[i];
      const z = (v - avg) / sd;
      if (Math.abs(z) <= threshold) return null;
      const dir = z > 0 ? 'high' : 'low';
      return {
        url:    page.url || page.id || String(i),
        value:  v,
        zscore: Math.round(z * 100) / 100,
        label:  `Unusually ${dir} ${metric} (${v} vs avg ${Math.round(avg)}) — ${hint}`,
      };
    })
    .filter(Boolean);
}

function detectDropoff(values, threshold = 0.5) {
  if (!Array.isArray(values) || values.length < 2) return [];
  return values
    .map((v, i) => {
      if (i === 0) return null;
      const prev = values[i - 1];
      return prev > 0 && v < (1 - threshold) * prev ? i : null;
    })
    .filter(i => i !== null);
}

module.exports = { detectOutlier, flagPageAnomaly, detectDropoff };
