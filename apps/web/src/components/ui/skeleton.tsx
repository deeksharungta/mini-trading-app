import { DRAWINGS } from '@mini-trading/shared/client';
import { FadeFill } from './fade-fill';

export function Skeleton({ className }: { className: string }) {
  return (
    <span className={`relative block overflow-hidden bg-line ${className}`}>
      <Shimmer />
    </span>
  );
}

export function Shimmer() {
  return (
    <span className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-card/70 to-transparent" />
  );
}

export function LineSkeleton({ className }: { className: string }) {
  return (
    <svg viewBox="0 10 100 24" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <FadeFill shape={`${DRAWINGS.chartSkeleton}V34H0Z`} />
      <path
        d={DRAWINGS.chartSkeleton}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
