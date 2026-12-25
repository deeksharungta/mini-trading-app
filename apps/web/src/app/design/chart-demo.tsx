'use client';

import { useStocks } from '@mini-trading/shared/client';
import { LoadError } from '@/components/shared/load-error';
import { Skeleton } from '@/components/shared/skeleton';
import { StockPanel } from '@/components/stock-detail/stock-panel';

export function ChartDemo() {
  const { stocks, isError, refetch } = useStocks();
  const stock = stocks?.[0];
  if (isError && !stock) return <LoadError title="Couldn't load the chart" onRetry={refetch} />;
  return (
    <div className="flex min-w-0 flex-col rounded-card border border-line bg-card lg:h-150">
      {stock ? <StockPanel stock={stock} /> : <Skeleton className="h-120 rounded-card lg:h-full" />}
    </div>
  );
}
