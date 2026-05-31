function calculateConfidence({ fields = [], required = [], sampleSize = 0, sampleTarget = 1, signalAgreement = null }) {
  const filledFields = required.filter(f => fields.includes(f)).length;
  const fieldCompleteness = required.length > 0 ? (filledFields / required.length) * 100 : 75;
  const sampleAdequacy = Math.min(sampleSize / Math.max(sampleTarget, 1), 1) * 100;
  const agreement = signalAgreement != null ? signalAgreement : 75;

  const score = Math.round((fieldCompleteness * 0.4) + (sampleAdequacy * 0.35) + (agreement * 0.25));
  const label = score >= 75 ? 'High' : score >= 50 ? 'Medium' : 'Low';
  const unit = sampleTarget === 1 ? 'URL' : 'items';

  let detail;
  if (label === 'High') {
    detail = `High confidence · ${sampleSize} ${unit} analysed · all key fields present`;
  } else if (label === 'Medium') {
    detail = `Medium confidence · ${sampleSize} of ${sampleTarget} ${unit} analysed · some fields incomplete`;
  } else {
    detail = 'Low confidence · limited data · results are indicative only';
  }

  return { score, label, detail };
}

function quickConfidence(filledCount, totalCount) {
  const keys = Array.from({ length: totalCount }, (_, i) => String(i));
  const filled = keys.slice(0, filledCount);
  return calculateConfidence({
    fields:      filled,
    required:    keys,
    sampleSize:  totalCount,
    sampleTarget: totalCount,
  });
}

module.exports = { calculateConfidence, quickConfidence };
