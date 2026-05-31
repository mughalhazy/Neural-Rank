import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Semantic color for a 0-100 score
export function scoreColor(score) {
  if (score >= 70) return 'var(--chart-success)';
  if (score >= 40) return 'var(--chart-warning)';
  return 'var(--chart-danger)';
}

// Semantic color for a status string
export function statusColor(status) {
  const map = {
    strong:    'var(--status-strong)',
    moderate:  'var(--status-moderate)',
    weak:      'var(--status-weak)',
    locked:    'var(--status-locked)',
    connected: 'var(--status-connected)',
    error:     'var(--status-error)',
    high:      'var(--status-weak)',
    medium:    'var(--status-moderate)',
    low:       'var(--status-strong)',
  };
  return map[status?.toLowerCase()] || 'var(--text-3)';
}

// Canonical chart color array — always use in this order
export const CHART_COLORS = [
  'var(--chart-primary)',
  'var(--chart-accent)',
  'var(--chart-success)',
  'var(--chart-purple)',
  'var(--chart-warning)',
  'var(--chart-danger)',
  'var(--chart-muted)',
];

// Format a number compactly: 14200 → "14.2K"
export function fmt(n) {
  if (n === null || n === undefined) return '—';
  if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (Math.abs(n) >= 1_000)     return `${(n / 1_000).toFixed(1)}K`;
  if (typeof n === 'number' && !Number.isInteger(n)) return n.toFixed(1);
  return String(n);
}

// Clamp a score to 0-100
export function clampScore(n) {
  return Math.min(100, Math.max(0, Math.round(n ?? 0)));
}
