'use client';

import { Skeleton } from '@/components/shared/skeleton';
import { ChartSkeleton } from './chart-skeleton';
import { PanelLayout } from './panel-layout';
import { StockLayout } from './stock-layout';

export function DetailSkeleton() {
  return (
    <StockLayout
      header={
        <>
          <Skeleton className="size-12 shrink-0 lg:size-14 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-6 w-36 rounded" />
            <Skeleton className="h-3.5 w-24 rounded" />
          </div>
          <Skeleton className="ml-auto size-11 rounded-lg lg:w-40" />
        </>
      }
      panel={
        <PanelLayout
          price={
            <>
              <Skeleton className="h-10 w-44 rounded-lg lg:h-13.5 lg:w-56" />
              <Skeleton className="mt-3 h-4 w-36 rounded" />
            </>
          }
          stats={<Skeleton className="h-11 w-72 rounded-lg" />}
          chart={<ChartSkeleton />}
        />
      }
      facts={<Skeleton className="h-70 rounded-lg" />}
    />
  );
}
