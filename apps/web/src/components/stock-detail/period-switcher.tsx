import { PERIODS } from '@mini-trading/shared';
import { usePeriod, type Direction } from '@mini-trading/shared/client';
import { DIRECTION_COLORS } from '@/lib/direction-colors';

export function PeriodSwitcher({ direction }: { direction: Direction }) {
  const { period, setPeriod } = usePeriod();
  return (
    <div
      role="group"
      aria-label="Chart period"
      className={`relative mx-3 flex p-1 lg:mx-auto lg:w-105 ${DIRECTION_COLORS[direction]}`}
    >
      <span
        style={{
          width: `calc((100% - var(--spacing) * 2) / ${PERIODS.length})`,
          transform: `translateX(${PERIODS.indexOf(period) * 100}%)`,
        }}
        className="absolute inset-y-1 left-1 transition-transform duration-350"
      >
        <span className="mx-auto block h-full w-12 rounded-lg bg-current transition-colors duration-350" />
      </span>
      {PERIODS.map((option) => (
        <button
          key={option}
          onClick={() => setPeriod(option)}
          aria-pressed={option === period}
          className="relative h-9 flex-1 rounded-lg text-label font-semibold transition-colors duration-350 hover:text-brand aria-pressed:text-card pointer-coarse:h-11"
        >
          {option}
        </button>
      ))}
    </div>
  );
}
