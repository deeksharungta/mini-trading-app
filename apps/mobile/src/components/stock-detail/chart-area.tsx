import type { Quote } from '@mini-trading/shared';
import type { useChart } from '@mini-trading/shared/client';
import { LoadError } from '@/components/shared/load-error';
import { Message } from '@/components/shared/message';
import { ChartSkeleton } from './chart-skeleton';
import { PriceChart } from './price-chart';

interface ChartAreaProps {
  name: string;
  quote: Quote;
  chart: ReturnType<typeof useChart>;
}

export function ChartArea({ name, quote, chart }: ChartAreaProps) {
  const { period, points, line, change, hasFailed, retry } = chart;
  if (hasFailed) return <LoadError title="Couldn't load the chart" onRetry={retry} />;
  if (!points) return <ChartSkeleton />;
  if (!change) return <Message title="No prices for this period" text="Try another one." />;
  return <PriceChart name={name} quote={quote} period={period} line={line} change={change} />;
}
