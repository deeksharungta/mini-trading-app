import { PERIODS } from '@mini-trading/shared';
import { usePeriod, type Direction } from '@mini-trading/shared/client';
import { DIRECTION_COLORS } from '@/lib/direction-colors';

export function PeriodSwitcher({ direction }: { direction: Direction }) {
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
