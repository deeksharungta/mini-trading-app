import { ICONS } from '@mini-trading/shared/client';
import type { CSSProperties, ReactNode } from 'react';

export const wait = (ms: number) => ({ '--wait': `${ms}ms` }) as CSSProperties;

export function Picture({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 240 96"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mb-6 h-24 w-60 overflow-visible"
    >
      {children}
    </svg>
  );
}

interface StarProps {
  x: number;
  y: number;
  size: number;
  isOutline?: boolean;
  className?: string;
  style?: CSSProperties;
}

// `x` and `y` are the star's center.
export function Star({ x, y, size, isOutline = false, className = '', style }: StarProps) {
  const scale = size / 24;
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${scale})`}>
      <path
        d={ICONS.star}
        pathLength={1}
        strokeWidth={2 / scale}
        style={style}
        className={`${isOutline ? 'fill-card stroke-muted/60' : 'fill-star stroke-star-edge'} ${className}`}
      />
    </g>
  );
}
