import type { Period } from '@mini-trading/shared';
import {
  boxSide,
  candleLevel,
  candleText,
  formatPrice,
  formatTime,
  PERIOD_INFO,
  type CandleSet,
} from '@mini-trading/shared/client';
import { CUT_OFF, PADDING } from '@/lib/chart-scale';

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

const GAP = 8;

interface CandleBubbleProps {
  set: CandleSet;
  index: number;
  period: Period;
  room: number;
}

export function CandleBubble({ set, index, period, room }: CandleBubbleProps) {
  const candle = set.candles[index]!;
  const level = candleLevel(set, candle);
  const { isOnRight, reach } = boxSide(set, index);
  const width = `(100% - ${PADDING.left + room}px)`;
  const reached = reach * (1 - CUT_OFF);
  const space = isOnRight
    ? `${PADDING.left + GAP}px + ${width} * ${reached}`
    : `${room + GAP}px + ${width} * ${reached + CUT_OFF}`;
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 flex ${isOnRight ? '' : 'flex-row-reverse'}`}
      style={{ top: PADDING.top, bottom: PADDING.bottom }}
    >
      {/* It shrinks when the box needs its room, so a wide box stays on the screen. */}
      <div style={{ flexBasis: `calc(${space})` }} />
      <div className="flex shrink-0 flex-col whitespace-nowrap">
        {/* The space above and below keeps the box beside its candle and inside the chart. */}
        <div style={{ flexGrow: level }} />
        <div className="min-w-37 rounded-2xl border border-line bg-card px-3.5 py-2 text-xs shadow-lg shadow-brand/10">
          <p className="mb-1 text-muted">
            {formatTime(candle.realTime, PERIOD_INFO[period].pointTime)}
          </p>
          {candleText(candle).map(({ label, price }) => (
            <p key={label} className="flex justify-between gap-2">
              <span className="text-muted">{label}</span>
              <span className="font-semibold text-ink">{price}</span>
            </p>
          ))}
        </div>
        <div style={{ flexGrow: 1 - level }} />
      </div>
    </div>
  );
}
