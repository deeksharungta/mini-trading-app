import type { Direction } from '../lib/format';

export const COLORS = {
  brand: '#07351a',
  ink: '#0a140a',
  muted: '#5f665f',
  page: '#f8f9f9',
  card: '#ffffff',
  tint: '#edf2ee',
  line: '#e6e7e6',
  gain: '#0faa55',
  loss: '#d9323b',
  chartUp: '#0cc25e',
  chartDown: '#f63841',
  star: '#ffb932',
  starEdge: '#e5a01f',
  starTint: '#fff7e6',
} as const;

export const CHART_COLORS: Record<Direction, string> = {
  up: COLORS.chartUp,
  down: COLORS.chartDown,
  flat: COLORS.muted,
};

export const chartColor = (isUp: boolean) => (isUp ? COLORS.chartUp : COLORS.chartDown);
