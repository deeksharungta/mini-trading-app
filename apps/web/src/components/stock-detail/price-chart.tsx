import {
  chartSummary,
  COLORS,
  priceLabels,
  priceRange,
  realTimeAt,
  timeLabels,
  type PriceChartProps,
} from '@mini-trading/shared/client';
import { Liveline, type HoverPoint } from 'liveline';
import { useRef, useState, type PointerEvent, type TouchEvent } from 'react';
import { useChartData } from '@/hooks/use-chart-data';
import { labelRoom, PADDING, WINDOW } from '@/lib/chart-scale';
import { ChartBubble } from './chart-bubble';
import { LivePriceLabel } from './live-price-label';
import { PriceLabels } from './price-labels';
import { TimeLabels } from './time-labels';

export function PriceChart({ name, quote, chart, change }: PriceChartProps) {
  const { period, labelPeriod, isZooming, line, labelLine, labelSeconds } = chart;
  const [hovered, setHovered] = useState<HoverPoint | null>(null);
  const touchStart = useRef({ clientX: 0, clientY: 0 });
  const room = labelRoom(quote.price);
  const { data, value, toPrice, toTime } = useChartData(chart, quote.price);

  // Liveline doesn't say when the pointer moves from the line to the price labels.
  function hideOverLabels({ clientX, currentTarget }: PointerEvent) {
    if (clientX > currentTarget.getBoundingClientRect().right - room) setHovered(null);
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
      className="relative h-full"
    >
      <Liveline
        data={data}
        value={value}
        // At its normal speed, the live dot falls behind the line during a zoom.
        lerpSpeed={isZooming ? 0.8 : undefined}
        window={WINDOW}
        color={change.direction === 'down' ? COLORS.loss : COLORS.gain}
        theme="light"
        badge={false}
        // Keeps Liveline's own room above and below small, because the line already has some.
        exaggerate
        momentum={false}
        grid={false}
        padding={{ ...PADDING, right: room }}
        // TimeLabels draws these.
        formatTime={() => ''}
        onHover={setHovered}
        // Moves Liveline's own tooltip out of view, because ChartBubble replaces it.
        tooltipY={-80}
      />
      <div
        className="pointer-events-none absolute right-0"
        style={{ top: PADDING.top, bottom: PADDING.bottom, width: room - 16 }}
      >
        <PriceLabels
          labels={priceLabels(priceRange(labelLine, quote.price, labelSeconds), quote.price)}
          isHidden={isZooming}
        />
        <LivePriceLabel price={quote.price} position={1 - value} isZooming={isZooming} />
      </div>
      <TimeLabels
        labels={timeLabels({ line: labelLine, seconds: labelSeconds }, labelPeriod)}
        period={labelPeriod}
        isHidden={isZooming}
        room={room}
      />
      {hovered && !isZooming && (
        <ChartBubble
          {...hovered}
          price={toPrice(hovered.value)}
          time={realTimeAt(line, toTime(hovered.time))}
          period={period}
        />
      )}
    </div>
  );
}
