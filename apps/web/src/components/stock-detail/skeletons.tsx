'use client';

import { LineSkeleton, Skeleton } from '@/components/ui/skeleton';
import { PADDING } from '@/lib/chart-scale';
import { Section } from './stock-facts';
import { PanelLayout, StockLayout } from './stock-layout';

export function DetailSkeleton() {
  return (
    <StockLayout
      header={
        <>
          <Skeleton className="size-12 shrink-0 lg:size-14 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-32 rounded lg:h-7" />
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
              <Skeleton className="mt-3 mb-1 h-4 w-36 rounded" />
            </>
          }
          stats={<Skeleton className="h-11 w-72 rounded-lg" />}
          chart={<ChartSkeleton />}
        />
      }
      facts={
        <div className="grid gap-8">
          <Section title="About">
            <div className="flex flex-col gap-2.5 py-1.25 *:h-3.5 *:rounded">
              <Skeleton className="w-full" />
              <Skeleton className="@lg:hidden" />
              <Skeleton className="w-3/5" />
            </div>
            <div className="mt-4 flex flex-col gap-2.5 py-0.75 *:h-3.5 *:rounded">
              <Skeleton className="w-4/5 max-w-100" />
              <Skeleton className="w-24 @lg:hidden" />
            </div>
          </Section>
          <Section title="Key numbers">
            <NumbersSkeleton count={10} />
          </Section>
          <Section title="Performance">
            <NumbersSkeleton count={5} />
          </Section>
        </div>
      }
    />
  );
}

function NumbersSkeleton({ count }: { count: number }) {
  return (
    <div className="number-grid">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="space-y-2.25 py-0.75">
          <Skeleton className="h-3 w-16 rounded" />
          <Skeleton className="h-5 w-20 rounded" />
        </div>
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  const { top, right, bottom, left } = PADDING;
  return (
    <div role="status" aria-label="Loading chart" className="relative size-full">
      <div className="absolute" style={{ top, right, bottom, left }}>
        <LoadingLine />
      </div>
      <div
        className="absolute right-0 flex flex-col justify-around"
        style={{ top, bottom, width: right - 16 }}
      >
        <LabelsSkeleton count={4} />
      </div>
      <div className="absolute bottom-1.5 flex justify-around" style={{ left, right }}>
        <LabelsSkeleton count={3} />
      </div>
    </div>
  );
}

export function LoadingLine() {
  return (
    <div className="relative size-full overflow-hidden">
      <LineSkeleton className="size-full text-muted" />
      {/* Pales the line, except in the clear band that moves across. */}
      <span className="absolute inset-y-0 -inset-x-full animate-shimmer-line bg-linear-to-r from-card/75 from-40% via-transparent to-card/75 to-60%" />
    </div>
  );
}

function LabelsSkeleton({ count }: { count: number }) {
  return Array.from({ length: count }, (_, index) => (
    <Skeleton key={index} className="h-2.5 w-9 rounded" />
  ));
}
