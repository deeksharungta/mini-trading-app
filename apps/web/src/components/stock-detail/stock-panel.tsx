import type { Quote, Stock } from '@mini-trading/shared';
import {
  formatAmount,
  formatPrice,
  PERIOD_INFO,
  useChart,
  useQuote,
} from '@mini-trading/shared/client';
import { LivePrice } from '@/components/shared/live-price';
import { PercentChange } from '@/components/shared/percent-change';
import { LoadError } from '@/components/ui/load-error';
import { Message } from '@/components/ui/message';
import { Skeleton } from '@/components/ui/skeleton';
import { ChartSkeleton } from './chart-skeleton';
import { PanelLayout } from './panel-layout';
import { PriceChart } from './price-chart';

export function StockPanel({ stock }: { stock: Stock }) {
  const quote = useQuote(stock);
  const chart = useChart(quote);
  const { period, points, change, hasFailed, retry } = chart;

  function renderChart() {
    if (hasFailed) return <LoadError title="Couldn't load the chart" onRetry={retry} />;
    if (!points) return <ChartSkeleton />;
    if (!change) return <Message title="No prices for this period">Try another one.</Message>;
    return <PriceChart name={stock.name} quote={quote} chart={chart} change={change} />;
  }

  return (
    <PanelLayout
      price={
        <>
          <LivePrice
            price={quote.price}
            className="text-price leading-none font-semibold tracking-tight lg:text-price-wide"
          />
          <p className="mt-2 flex min-h-6 flex-wrap items-center gap-x-2 font-semibold">
            {!points && !hasFailed && <Skeleton className="h-4 w-36 rounded" />}
            {change && (
              <>
                {formatAmount(change.amount, quote.price)}
                <PercentChange change={change} />
                <span className="font-normal text-muted">{PERIOD_INFO[period].label}</span>
              </>
            )}
          </p>
        </>
      }
      stats={<DayStats quote={quote} />}
      chart={renderChart()}
      direction={change?.direction}
    />
  );
}

function DayStats({ quote }: { quote: Quote }) {
  const stats = [
    { label: 'Previous close', price: quote.previousClose },
    { label: 'High', price: quote.high },
    { label: 'Low', price: quote.low },
  ];
  return (
    // The first line in each row is moved out of view, however the numbers wrap.
    <div className="overflow-hidden">
      <dl className="-ml-4.25 flex flex-wrap gap-y-2 lg:-ml-6.25">
        {stats.map(({ label, price }) => (
          <div
            key={label}
            className="border-l border-line px-4 whitespace-nowrap last:pr-0 lg:px-6"
          >
            <dt className="text-label text-muted">{label}</dt>
            <dd className="mt-0.5 text-stat font-semibold">{formatPrice(price)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
