import { PERIODS } from '@mini-trading/shared';
import { usePeriod } from '@mini-trading/shared/client';

export function PeriodSwitcher() {
  const { period, setPeriod } = usePeriod();
  return (
    <div
      role="group"
      aria-label="Chart period"
      className="relative mx-3 flex rounded-xl bg-tint p-1 lg:mx-auto lg:w-105"
    >
      <span
        style={{
          width: `calc((100% - var(--spacing) * 2) / ${PERIODS.length})`,
          transform: `translateX(${PERIODS.indexOf(period) * 100}%)`,
        }}
        className="absolute inset-y-1 left-1 rounded-lg bg-brand transition-transform duration-300 ease-out"
      />
      {PERIODS.map((option) => (
        <button
          key={option}
          onClick={() => setPeriod(option)}
          aria-pressed={option === period}
          className="relative h-9 flex-1 rounded-lg text-label font-semibold text-muted transition-colors duration-300 hover:text-brand aria-pressed:text-card pointer-coarse:h-11"
        >
          {option}
        </button>
      ))}
    </div>
  );
}
