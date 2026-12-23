import { DRAWINGS } from '@mini-trading/shared/client';

export function ChartSkeleton() {
  return (
    <svg
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      role="status"
      aria-label="Loading chart"
      className="size-full animate-pulse px-3 py-6"
    >
      <path d={`${DRAWINGS.chartSkeleton}V40H0Z`} className="fill-tint" />
      <path
        d={DRAWINGS.chartSkeleton}
        fill="none"
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
        className="stroke-line"
      />
    </svg>
  );
}
