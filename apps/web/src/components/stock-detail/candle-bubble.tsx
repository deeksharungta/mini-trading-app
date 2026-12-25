import type { Period } from '@mini-trading/shared';
import {
  bubbleLeft,
  CANDLE_BUBBLE_WIDTH,
  candleLevel,
  candleText,
  formatTime,
  PERIOD_INFO,
  type CandleSet,
} from '@mini-trading/shared/client';
import { PADDING } from '@/lib/chart-scale';

interface CandleBubbleProps {
  x: number;
  set: CandleSet;
  index: number;
  period: Period;
}

export function CandleBubble({ x, set, index, period }: CandleBubbleProps) {
  const candle = set.candles[index]!;
  const level = candleLevel(set, candle);
  return (
    <div
      className="pointer-events-none absolute flex flex-col"
      style={{
        top: PADDING.top,
        bottom: PADDING.bottom,
        left: bubbleLeft(x),
        width: CANDLE_BUBBLE_WIDTH,
      }}
    >
      {/* The space above and below keeps the box beside its candle and inside the chart. */}
      <div style={{ flexGrow: level }} />
      <div className="rounded-2xl border border-line bg-card px-3.5 py-2 text-xs shadow-lg shadow-brand/10">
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
  );
}
