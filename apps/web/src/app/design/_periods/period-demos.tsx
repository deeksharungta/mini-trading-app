'use client';

import { useStocks } from '@mini-trading/shared/client';
import { LoadError } from '@/components/shared/load-error';
import { Skeleton } from '@/components/shared/skeleton';
import { TabChoices } from './tab-choices';

export function PeriodDemos() {
  const { stocks, isError, refetch } = useStocks();
  const stock = stocks?.[0];
  if (stock) return <TabChoices stock={stock} />;
  if (isError) return <LoadError title="Couldn't load the chart" onRetry={refetch} />;
  return <Skeleton className="h-120 rounded-card" />;
}
