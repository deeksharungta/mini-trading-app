import { PERIODS } from '@mini-trading/shared';
import { ICONS, useChartType, usePeriod, type Direction } from '@mini-trading/shared/client';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { FadeFill } from '@/components/ui/fade-fill';
import { Icon } from '@/components/ui/icon';
import { DIRECTION_COLORS } from '@/lib/constants';

interface StockLayoutProps {
  header: ReactNode;
  panel: ReactNode;
  facts: ReactNode;
}

// The two halves of one card. The top half fills most of the screen, so the chart can be tall.
const CARD = '-mx-4 bg-card split:mx-0 split:border-x split:border-line';

export function StockLayout({ header, panel, facts }: StockLayoutProps) {
  return (
    <article className="h-full bg-card split:bg-page">
      {/* Leaves the top of the facts in view, so people know to scroll. */}
      <div className="flex flex-col gap-4 px-4 pt-4 split:min-h-5/6 lg:gap-5 lg:px-8 lg:pt-6">
        <div className="flex items-center gap-3 @container lg:gap-4">
          <Link
            href="/"
            scroll={false}
            aria-label="Back to all stocks"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-card text-brand transition-transform active:scale-90 split:hidden"
          >
            <Icon name="back" />
          </Link>
          {header}
        </div>
        <div className={`flex flex-1 flex-col split:rounded-t-card split:border-t ${CARD}`}>
          {panel}
        </div>
      </div>
      <div className="px-4 pb-8 lg:px-8">
        <div className={`px-4 pt-6 split:rounded-b-card split:border-b split:pb-7 lg:px-7 ${CARD}`}>
          {facts}
        </div>
      </div>
    </article>
  );
}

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
        {/* On a phone, today's high and low are in the key numbers below. */}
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
