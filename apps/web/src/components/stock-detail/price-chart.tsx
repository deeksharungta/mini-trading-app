import type { HistoryPoint, Period, Quote } from '@mini-trading/shared';
import {
  chartSummary,
  COLORS,
  formatNumber,
  formatTime,
  PERIOD_INFO,
  windowSeconds,
  type Change,
} from '@mini-trading/shared/client';
import { Liveline, type HoverPoint } from 'liveline';
import { useMemo, useRef, useState, type PointerEvent, type TouchEvent } from 'react';
import { ChartBubble } from './chart-bubble';

const PADDING = { top: 24, right: 80, bottom: 28, left: 12 };

// Liveline hides this much of the start.
const CUT_OFF = 0.05;

interface PriceChartProps {
  name: string;
  quote: Quote;
  period: Period;
  line: HistoryPoint[];
  change: Change;
}

export function PriceChart({ name, quote, period, line, change }: PriceChartProps) {
  const [hovered, setHovered] = useState<HoverPoint | null>(null);
  const touchStart = useRef({ clientX: 0, clientY: 0 });
  const { axisTime, pointTime } = PERIOD_INFO[period];
  // Liveline counts time in seconds.
  const data = useMemo(
    () => line.map(({ time, price }) => ({ time: time / 1000, value: price })),
    [line],
  );

  // Liveline doesn't say when the pointer moves from the line to the price labels.
  function hideOverLabels({ clientX, currentTarget }: PointerEvent) {
    if (clientX > currentTarget.getBoundingClientRect().right - PADDING.right) setHovered(null);
  }

  function saveTouchStart({ touches }: TouchEvent) {
    const { clientX, clientY } = touches[0]!;
    touchStart.current = { clientX, clientY };
  }

  // Liveline blocks scrolling on every swipe it sees, so it never sees the ones that go up or down.
  function letPageScroll(event: TouchEvent) {
    const { clientX, clientY } = event.touches[0]!;
    const { current: start } = touchStart;
    if (Math.abs(clientY - start.clientY) > Math.abs(clientX - start.clientX)) {
      event.stopPropagation();
    }
  }

  return (
    <div
      role="img"
      aria-label={chartSummary(name, period, change, quote.price)}
      onPointerMove={hideOverLabels}
      onTouchStart={saveTouchStart}
      onTouchMoveCapture={letPageScroll}
      // Liveline has no option for the colors of its price label.
      className="relative h-full [&_path]:fill-brand [&_svg+span]:text-card!"
    >
      <Liveline
        data={data}
        value={quote.price}
        window={windowSeconds(period, CUT_OFF)}
        color={change.direction === 'down' ? COLORS.loss : COLORS.gain}
        theme="light"
        badgeVariant="minimal"
        momentum={false}
        padding={PADDING}
        formatValue={formatNumber}
        formatTime={(seconds) => formatTime(seconds * 1000, axisTime)}
        onHover={setHovered}
        // Moves Liveline's own tooltip out of view, because ChartBubble replaces it.
        tooltipY={-80}
      />
      {hovered && <ChartBubble point={hovered} time={formatTime(hovered.time * 1000, pointTime)} />}
    </div>
  );
}
