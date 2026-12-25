'use client';

import { DRAWINGS } from '@mini-trading/shared/client';
import { Skeleton } from '@/components/ui/skeleton';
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

export function ChartSkeleton() {
  return (
    <div role="status" aria-label="Loading chart" className="relative size-full overflow-hidden">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="size-full px-3 py-6">
        <path
          d={DRAWINGS.chartSkeleton}
          fill="none"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
          className="stroke-muted"
        />
      </svg>
      {/* Pales the line, except in the clear band that moves across. */}
      <span className="absolute inset-y-0 -inset-x-full animate-shimmer-line bg-linear-to-r from-card/75 from-40% via-transparent to-card/75 to-60%" />
    </div>
  );
}
