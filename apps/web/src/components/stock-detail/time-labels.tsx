import type { Period } from '@mini-trading/shared';
import { formatTime, PERIOD_INFO, type TimeLabel } from '@mini-trading/shared/client';
import { CUT_OFF, PADDING } from '@/lib/chart-scale';

interface TimeLabelsProps {
  labels: TimeLabel[];
  period: Period;
  isHidden: boolean;
  // Kept free for the price labels.
  room: number;
}

// Its background covers the marks that Liveline draws for its own labels.
export function TimeLabels({ labels, period, isHidden, room }: TimeLabelsProps) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 h-6.75 bg-card text-axis text-ink/40"
      style={{ paddingLeft: PADDING.left, paddingRight: room }}
    >
      <div
        className={`relative h-full transition-opacity duration-200 ${isHidden ? 'opacity-0' : ''}`}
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
