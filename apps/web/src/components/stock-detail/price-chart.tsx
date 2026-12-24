import {
  chartSummary,
  COLORS,
  formatNumber,
  formatTime,
  PERIOD_INFO,
  priceLabels,
  priceRange,
  windowSeconds,
  type PriceChartProps,
} from '@mini-trading/shared/client';
import { Liveline, type HoverPoint } from 'liveline';
import { useRef, useState, type PointerEvent, type TouchEvent } from 'react';
import { CUT_OFF, useChartData } from '@/hooks/use-chart-data';
import { ChartBubble } from './chart-bubble';
import { PriceLabels } from './price-labels';

const PADDING = { top: 24, right: 80, bottom: 28, left: 12 };

export function PriceChart({ name, quote, chart, change }: PriceChartProps) {
  const { period, labelPeriod, isZooming, labelLine } = chart;
  const [hovered, setHovered] = useState<HoverPoint | null>(null);
  const touchStart = useRef({ clientX: 0, clientY: 0 });
  const { axisTime } = PERIOD_INFO[labelPeriod];
  const { pointTime } = PERIOD_INFO[period];
  const { data, value } = useChartData(chart, quote.price);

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
        value={value}
        // At its normal speed, the live dot falls behind the line during a zoom.
        lerpSpeed={isZooming ? 0.8 : undefined}
        window={windowSeconds(period, CUT_OFF)}
        color={change.direction === 'down' ? COLORS.loss : COLORS.gain}
        theme="light"
        badgeVariant="minimal"
        momentum={false}
        grid={false}
        padding={PADDING}
        formatValue={(price) => formatNumber(isZooming ? quote.price : price)}
        formatTime={(seconds) => formatTime(seconds * 1000, axisTime)}
        onHover={setHovered}
        // Moves Liveline's own tooltip out of view, because ChartBubble replaces it.
        tooltipY={-80}
      />
      <div
        className="pointer-events-none absolute right-0 w-18"
        style={{ top: PADDING.top, bottom: PADDING.bottom }}
      >
        <PriceLabels
          labels={priceLabels(
            priceRange(labelLine, quote.price, labelPeriod, CUT_OFF),
            quote.price,
          )}
          isHidden={isZooming}
        />
      </div>
      {/* Liveline can't fade its time labels, so this covers them while a zoom moves them. */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-card transition-opacity duration-200 ${isZooming ? '' : 'opacity-0'}`}
      />
      {hovered && !isZooming && (
        <ChartBubble point={hovered} time={formatTime(hovered.time * 1000, pointTime)} />
      )}
    </div>
  );
}
