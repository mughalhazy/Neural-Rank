import { clampScore, scoreColor } from '../../lib/utils';

export function NrScoreRing({ score, label, size = 80 }) {
  const s = clampScore(score);
  const r = (size - 10) / 2;
  const cx = size / 2;
  const circumference = 2 * Math.PI * r;
  const fill = (s / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1" style={{ width: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={cx} cy={cx} r={r} fill="none"
          stroke="var(--surface-2)" strokeWidth={6} />
        <circle cx={cx} cy={cx} r={r} fill="none"
          stroke={scoreColor(s)} strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={`${fill} ${circumference}`}
          style={{ transition: 'stroke-dasharray 0.6s ease' }} />
        <text x={cx} y={cx} textAnchor="middle" dominantBaseline="central"
          style={{ transform: 'rotate(90deg)', transformOrigin: `${cx}px ${cx}px`,
            fill: scoreColor(s), fontSize: size < 70 ? 14 : 18, fontWeight: 800,
            fontFamily: 'Raleway, sans-serif' }}>
          {s}
        </text>
      </svg>
      {label && (
        <span className="text-nr-xs text-center leading-tight"
          style={{ color: 'var(--text-3)', maxWidth: size }}>
          {label}
        </span>
      )}
    </div>
  );
}
