import type { Period } from '@mini-trading/shared';
import {
  chartPriceLabels,
  formatNumber,
  formatTime,
  PERIOD_INFO,
  timeLabels,
  type PriceChartProps,
  type PriceLabel,
  type TimeLabel,
} from '@mini-trading/shared/client';
import { CUT_OFF, PADDING } from '@/lib/chart-scale';

interface ChartLabelsProps {
  chart: PriceChartProps['chart'];
  price: number;
  // How far down the chart the live price is, from 0 to 1.
  position: number;
  isMoving: boolean;
  // Kept free at the right for the price labels.
  room: number;
}

export function ChartLabels({ chart, price, position, isMoving, room }: ChartLabelsProps) {
  const { isZooming, labelLine, labelSeconds, labelPeriod } = chart;
  return (
    <>
      <div
        className="pointer-events-none absolute right-0"
        style={{ top: PADDING.top, bottom: PADDING.bottom, width: room - 16 }}
      >
        <PriceLabels labels={chartPriceLabels(chart.labelCandles, price)} isZooming={isZooming} />
        <LivePriceLabel price={price} position={position} isMoving={isMoving} />
      </div>
      <TimeLabels
        labels={timeLabels({ line: labelLine, seconds: labelSeconds }, labelPeriod)}
        period={labelPeriod}
        isZooming={isZooming}
        room={room}
      />
    </>
  );
}

interface PriceLabelsProps {
  labels: PriceLabel[];
  isZooming: boolean;
}

function PriceLabels({ labels, isZooming }: PriceLabelsProps) {
  return (
    <div
      className={`relative h-full text-axis text-ink/40 transition-opacity duration-200 ${isZooming ? 'opacity-0' : ''}`}
    >
      {labels.map(({ price, position, isShown }) => (
        <span
          key={price}
          aria-hidden={!isShown}
          className="absolute -translate-y-1/2 transition-opacity duration-200 aria-hidden:opacity-0"
          style={{ top: `${position * 100}%` }}
        >
          {formatNumber(price)}
        </span>
      ))}
    </div>
  );
}

interface LivePriceLabelProps {
  price: number;
  position: number;
  isMoving: boolean;
}

// Liveline's own label moves slower than its live dot, so the two drift apart during a zoom.
function LivePriceLabel({ price, position, isMoving }: LivePriceLabelProps) {
  return (
    <div
      className={`absolute inset-0 ${isMoving ? '' : 'transition-transform duration-300 ease-out'}`}
      // Moving it down would push it past the end of the page and add a scrollbar.
      style={{ transform: `translateY(${(position - 1) * 100}%)` }}
    >
      <span className="absolute top-full -left-2 flex -translate-y-1/2 items-center rounded-full bg-brand px-2.5 py-1 text-axis text-card before:absolute before:-left-0.5 before:size-2.5 before:rotate-45 before:rounded-xs before:bg-brand">
        <span className="relative">{formatNumber(price)}</span>
      </span>
    </div>
  );
}

interface TimeLabelsProps {
  labels: TimeLabel[];
  period: Period;
  isZooming: boolean;
  room: number;
}

// Its background covers the marks that Liveline draws for its own labels.
function TimeLabels({ labels, period, isZooming, room }: TimeLabelsProps) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 h-6.75 bg-card text-axis text-ink/40"
      style={{ paddingLeft: PADDING.left, paddingRight: room }}
    >
      <div
        className={`relative h-full transition-opacity duration-200 ${isZooming ? 'opacity-0' : ''}`}
      >
        {labels.map(({ time, position }) => (
          <span
            key={time}
            className="absolute bottom-1 -translate-x-1/2 whitespace-nowrap max-sm:even:hidden"
            style={{ left: `${position * (1 - CUT_OFF) * 100}%` }}
          >
            {formatTime(time, PERIOD_INFO[period].axisTime)}
          </span>
        ))}
      </div>
    </div>
  );
}
