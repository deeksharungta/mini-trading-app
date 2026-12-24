import type { HoverPoint } from 'liveline';
import { formatPrice } from '@mini-trading/shared/client';

// Half of the widest bubble (w-56), which keeps it inside the chart.
const HALF_WIDTH = 112;

export function ChartBubble({ point, time }: { point: HoverPoint; time: string }) {
  return (
    <div className="pointer-events-none absolute left-0 w-full" style={{ top: point.y - 14 }}>
      <p
        className="absolute bottom-0 flex w-56 -translate-x-1/2 justify-center"
        style={{ left: `clamp(${HALF_WIDTH}px, ${point.x}px, calc(100% - ${HALF_WIDTH}px))` }}
      >
        <span className="flex items-baseline gap-2 rounded-full border border-line bg-card px-3 py-1 whitespace-nowrap shadow-lg shadow-brand/10">
          <span className="text-sm font-semibold text-ink">{formatPrice(point.value)}</span>
          <span className="text-xs text-muted">{time}</span>
        </span>
      </p>
    </div>
  );
}
