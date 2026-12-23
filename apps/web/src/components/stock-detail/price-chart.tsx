import type { HistoryPoint, Period, Quote } from '@mini-trading/shared';
import {
  COLORS,
  formatPercent,
  formatPrice,
  formatTime,
  PERIOD_INFO,
  type Change,
} from '@mini-trading/shared/client';
import { Liveline, type HoverPoint } from 'liveline';
import { useMemo, useState, type PointerEvent } from 'react';
import { ChartBubble } from './chart-bubble';

const PADDING = { top: 24, right: 80, bottom: 28, left: 12 };

// Liveline leaves 5% of the width empty on the right, so longer periods are widened to fit.
// 1D and 1W stay exact, because anything longer changes their time labels.
const windowSeconds = (days: number) => (days * 86_400) / (days > 7 ? 0.95 : 1);

interface PriceChartProps {
  name: string;
  quote: Quote;
  period: Period;
  line: HistoryPoint[];
  change: Change;
}

export function PriceChart({ name, quote, period, line, change }: PriceChartProps) {
  const [hovered, setHovered] = useState<HoverPoint | null>(null);
  const { days, label, axisTime, pointTime } = PERIOD_INFO[period];
  // Liveline counts time in seconds.
  const data = useMemo(
    () => line.map(({ time, price }) => ({ time: time / 1000, value: price })),
    [line],
  );
  const summary = `${name} chart, ${label}: ${change.direction} ${formatPercent(change.percent)}, now ${formatPrice(quote.price)}`;

  // Liveline doesn't say when the pointer moves from the line to the price labels.
  function hideOverLabels({ clientX, currentTarget }: PointerEvent) {
    if (clientX > currentTarget.getBoundingClientRect().right - PADDING.right) setHovered(null);
  }

  return (
    <div role="img" aria-label={summary} onPointerMove={hideOverLabels} className="relative h-full">
      <Liveline
        data={data}
        value={quote.price}
        window={windowSeconds(days)}
        color={change.direction === 'down' ? COLORS.loss : COLORS.gain}
        theme="light"
        badgeVariant="minimal"
        momentum={false}
        padding={PADDING}
        formatValue={formatPrice}
        formatTime={(seconds) => formatTime(seconds * 1000, axisTime)}
        onHover={setHovered}
        // Moves Liveline's own tooltip out of view, because ChartBubble replaces it.
        tooltipY={-80}
      />
      {hovered && <ChartBubble point={hovered} time={formatTime(hovered.time * 1000, pointTime)} />}
    </div>
  );
}
