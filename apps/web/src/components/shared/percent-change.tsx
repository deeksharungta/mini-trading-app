import { formatPercent, type Change } from '@mini-trading/shared/client';
import { DIRECTION_COLORS } from '@/lib/direction-colors';

const ARROWS = { up: 'M4 0 8 7H0Z', down: 'M4 7 0 0h8Z' };

export function PercentChange({ change }: { change: Change }) {
  const { direction, percent } = change;
  return (
    <span className={`inline-flex items-center gap-1 ${DIRECTION_COLORS[direction]}`}>
      {direction !== 'flat' && (
        <svg
          viewBox="0 0 8 7"
          role="img"
          aria-label={direction}
          className="h-[7px] w-2 fill-current"
        >
          <path d={ARROWS[direction]} />
        </svg>
      )}
      {formatPercent(percent)}
    </span>
  );
}
