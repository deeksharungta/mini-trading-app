import { PERIODS } from '@mini-trading/shared';
import { ICONS, useChartType, usePeriod, type Direction } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';
import { FadeFill } from '@/components/ui/fade-fill';
import { Icon } from '@/components/ui/icon';
import { DIRECTION_COLORS } from '@/lib/direction-colors';

interface PanelLayoutProps {
  price: ReactNode;
  stats: ReactNode;
  chart: ReactNode;
  direction?: Direction;
}

export function PanelLayout({ price, stats, chart, direction = 'flat' }: PanelLayoutProps) {
  return (
    <div className="flex flex-1 flex-col @container md:pt-5 md:pb-4 lg:pt-6 lg:pb-5">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4 px-4 lg:px-7">
        <div>{price}</div>
        {/* On a phone, the key numbers below already show these. */}
        <div className="hidden split:block">{stats}</div>
      </div>
      <div className="relative my-3.5 min-h-70 flex-1 split:min-h-50">
        <div className="absolute inset-y-0 right-3 left-1 lg:left-4">{chart}</div>
      </div>
      <div className="mx-3 flex items-center lg:mx-auto">
        <PeriodSwitcher direction={direction} />
        <ChartTypeButton />
      </div>
    </div>
  );
}

function PeriodSwitcher({ direction }: { direction: Direction }) {
  const { period, setPeriod } = usePeriod();
  return (
    <div
      role="group"
      aria-label="Chart period"
      className={`relative flex flex-5 lg:w-105 lg:flex-none ${DIRECTION_COLORS[direction]}`}
    >
      <span
        style={{
          width: `${100 / PERIODS.length}%`,
          transform: `translateX(${PERIODS.indexOf(period) * 100}%)`,
        }}
        className="absolute inset-y-0 left-0 flex items-center justify-center transition duration-350"
      >
        <span className="h-8 w-12 rounded-full bg-current/15" />
      </span>
      {PERIODS.map((option) => (
        <button
          key={option}
          onClick={() => setPeriod(option)}
          aria-pressed={option === period}
          className="relative h-9 flex-1 rounded-lg text-label font-semibold transition-colors duration-350 not-aria-pressed:text-muted not-aria-pressed:hover:text-brand pointer-coarse:h-11"
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function ChartTypeButton() {
  const { isCandles, toggleChartType } = useChartType();
  return (
    <button
      onClick={toggleChartType}
      aria-label={isCandles ? 'Show line chart' : 'Show candlestick chart'}
      className="grid h-9 flex-1 place-items-center rounded-lg transition duration-150 *:col-start-1 *:row-start-1 hover:opacity-70 active:scale-95 lg:w-21 lg:flex-none pointer-coarse:h-11"
    >
      {isCandles ? (
        <>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5.5 text-chart-up">
            <FadeFill shape={ICONS.chartArea} />
          </svg>
          <Icon name="chartLine" className="size-5.5 text-chart-up" />
        </>
      ) : (
        <>
          <Icon name="candleDown" className="size-5.5 fill-current text-chart-down" />
          <Icon name="candleUp" className="size-5.5 fill-current text-chart-up" />
        </>
      )}
    </button>
  );
}
