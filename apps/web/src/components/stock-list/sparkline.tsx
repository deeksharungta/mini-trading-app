import { sparklinePath, useDayHistory, type Change } from '@mini-trading/shared/client';
import type { Quote } from '@mini-trading/shared';
import { useId } from 'react';
import { Skeleton } from '@/components/shared/skeleton';
import { DIRECTION_COLORS } from '@/lib/direction-colors';

const WIDTH = 68;
const HEIGHT = 28;
const LINE_HEIGHT = 22;

export function Sparkline({ quote, change }: { quote: Quote; change: Change }) {
  const gradientId = useId();
  const { data: points, isPending } = useDayHistory(quote.symbol);
  if (isPending) return <Skeleton className="h-5 rounded" />;
  if (!points?.length) return <span />;
  const prices = [...points.map((point) => point.price), quote.price];
  const line = sparklinePath(prices, WIDTH, LINE_HEIGHT);
  return (
    <svg
      viewBox={`0 -1 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
      className={`h-7 w-full ${DIRECTION_COLORS[change.direction]}`}
    >
      <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="currentColor" stopOpacity={0.22} />
        <stop offset="1" stopColor="currentColor" stopOpacity={0} />
      </linearGradient>
      <path d={`${line}L${WIDTH} ${HEIGHT}L0 ${HEIGHT}Z`} fill={`url(#${gradientId})`} />
      <path d={line} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  );
}
