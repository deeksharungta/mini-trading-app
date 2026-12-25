import { CHART_COLORS, sparklinePath, useHistory, type Change } from '@mini-trading/shared/client';
import type { Quote } from '@mini-trading/shared';
import { FadeFill } from '@/components/shared/fade-fill';
import { Skeleton } from '@/components/shared/skeleton';

const WIDTH = 68;
const HEIGHT = 28;
const LINE_HEIGHT = 22;

export function Sparkline({ quote, change }: { quote: Quote; change: Change }) {
  const { data: points, isPending } = useHistory(quote.symbol, '1D');
  if (isPending) return <Skeleton className="h-5 rounded" />;
  if (!points?.length) return <span />;
  const prices = [...points.map((point) => point.price), quote.price];
  const line = sparklinePath(prices, WIDTH, LINE_HEIGHT);
  return (
    <svg
      viewBox={`0 -1 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
      className="h-7 w-full"
      style={{ color: CHART_COLORS[change.direction] }}
    >
      <FadeFill shape={`${line}L${WIDTH} ${HEIGHT}L0 ${HEIGHT}Z`} />
      <path d={line} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  );
}
