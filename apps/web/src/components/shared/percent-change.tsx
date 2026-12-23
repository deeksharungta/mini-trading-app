import { ARROWS, formatPercent, type Change } from '@mini-trading/shared/client';
import { DIRECTION_COLORS } from '@/lib/direction-colors';

export function PercentChange({ change }: { change: Change }) {
  const { direction, percent } = change;
  return (
    <span className={`inline-flex items-center gap-1 ${DIRECTION_COLORS[direction]}`}>
      {direction !== 'flat' && (
        <svg
          viewBox="0 0 8 7"
          role="img"
          aria-label={direction}
          className="h-1.75 w-2 fill-current"
        >
          <path d={ARROWS[direction]} />
        </svg>
      )}
      {formatPercent(percent)}
    </span>
  );
}
