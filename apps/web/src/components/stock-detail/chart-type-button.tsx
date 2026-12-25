import { ICONS, useChartType } from '@mini-trading/shared/client';
import { FadeFill } from '@/components/shared/fade-fill';
import { Icon } from '@/components/shared/icon';

export function ChartTypeButton() {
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
