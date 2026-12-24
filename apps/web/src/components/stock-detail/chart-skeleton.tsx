import { DRAWINGS } from '@mini-trading/shared/client';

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
