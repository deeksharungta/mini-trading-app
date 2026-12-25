import type { Period } from '@mini-trading/shared';
import { formatPrice, formatTime, PERIOD_INFO } from '@mini-trading/shared/client';

// Half of the widest bubble. It grows with the text, and never past the chart.
const HALF_WIDTH = 'min(7rem, 50%)';

interface ChartBubbleProps {
  x: number;
  y: number;
  price: number;
  time: number;
  period: Period;
}

export function ChartBubble({ x, y, price, time, period }: ChartBubbleProps) {
  return (
    <div className="pointer-events-none absolute left-0 w-full" style={{ top: y - 14 }}>
      <p
        className="absolute bottom-0 flex -translate-x-1/2 justify-center"
        style={{
          width: `calc(2 * ${HALF_WIDTH})`,
          left: `clamp(${HALF_WIDTH}, ${x}px, 100% - ${HALF_WIDTH})`,
        }}
      >
        <span className="flex flex-wrap items-baseline justify-center gap-x-2 rounded-3xl border border-line bg-card px-3 py-1 whitespace-nowrap shadow-lg shadow-brand/10">
          <span className="text-sm font-semibold text-ink">{formatPrice(price)}</span>
          <span className="text-xs text-muted">
            {formatTime(time, PERIOD_INFO[period].pointTime)}
          </span>
        </span>
      </p>
    </div>
  );
}
