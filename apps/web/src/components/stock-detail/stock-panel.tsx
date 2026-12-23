import type { Stock } from '@mini-trading/shared';
import {
  changeBetween,
  formatAmount,
  PERIOD_INFO,
  startPrice,
  useChart,
  useQuote,
} from '@mini-trading/shared/client';
import { LivePrice } from '@/components/shared/live-price';
import { LoadError } from '@/components/shared/load-error';
import { Message } from '@/components/shared/message';
import { PercentChange } from '@/components/shared/percent-change';
import { Skeleton } from '@/components/shared/skeleton';
import { ChartSkeleton } from './chart-skeleton';
import { DayStats } from './day-stats';
import { PanelLayout } from './panel-layout';
import { PriceChart } from './price-chart';

export function StockPanel({ stock }: { stock: Stock }) {
  const quote = useQuote(stock);
  const { period, points, line, hasFailed, retry } = useChart(stock.symbol);
  const change = points?.length
    ? changeBetween(startPrice(period, quote, points), quote.price)
    : undefined;

  function renderChart() {
    if (hasFailed) return <LoadError title="Couldn't load the chart" onRetry={retry} />;
    if (!points) return <ChartSkeleton />;
    if (!change) return <Message title="No prices for this period">Try another one.</Message>;
    return (
      <PriceChart name={stock.name} quote={quote} period={period} line={line} change={change} />
    );
  }

  return (
    <PanelLayout
      price={
        <>
          <LivePrice
            price={quote.price}
            className="text-price leading-none font-semibold tracking-tight lg:text-price-wide"
          />
          <p className="mt-2 flex h-6 items-center gap-2 font-semibold">
            {!points && !hasFailed && <Skeleton className="h-4 w-36 rounded" />}
            {change && (
              <>
                {formatAmount(change.amount)}
                <PercentChange change={change} />
                <span className="font-normal text-muted">{PERIOD_INFO[period].label}</span>
              </>
            )}
          </p>
        </>
      }
      stats={<DayStats quote={quote} />}
      chart={renderChart()}
    />
  );
}
