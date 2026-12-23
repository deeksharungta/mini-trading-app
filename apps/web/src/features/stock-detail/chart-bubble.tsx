import type { HoverPoint } from 'liveline';
import { formatPrice } from '@mini-trading/shared/client';

const HALF_WIDTH = 64;

// The bubble stops at the chart's edges, and its tip keeps pointing at the price.
export function ChartBubble({ point, time }: { point: HoverPoint; time: string }) {
  return (
    <div className="pointer-events-none absolute left-0 w-full" style={{ top: point.y - 14 }}>
      <span
        className="absolute -top-[5px] size-2.5 -translate-x-1/2 rotate-45 rounded-xs bg-brand"
        style={{ left: point.x }}
      />
      <p
        className="absolute bottom-0 w-32 -translate-x-1/2 rounded-lg bg-brand px-3 py-1.5 text-center text-card"
        style={{ left: `clamp(${HALF_WIDTH}px, ${point.x}px, calc(100% - ${HALF_WIDTH}px))` }}
      >
        <span className="block text-xs opacity-80">{time}</span>
        <span className="text-sm font-semibold">{formatPrice(point.value)}</span>
      </p>
    </div>
  );
}
