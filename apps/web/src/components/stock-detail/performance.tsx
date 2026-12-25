import type { Change, StockFacts } from '@mini-trading/shared/client';
import { PercentChange } from '@/components/shared/percent-change';
import { Skeleton } from '@/components/shared/skeleton';
import { DIRECTION_COLORS } from '@/lib/direction-colors';

export function Performance({ bars }: Pick<StockFacts, 'bars'>) {
  return (
    <ul className="space-y-4">
      {bars.map(({ period, label, change, share, isPending }) => (
        <li key={period} className="flex items-center gap-3 text-sm">
          <span className="w-24 shrink-0 text-muted">{label}</span>
          <span className="relative h-2 flex-1 rounded-full bg-line">
            {change && <Bar change={change} share={share} />}
            <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-card" />
          </span>
          <span className="flex w-18 shrink-0 justify-end font-medium">
            {change && <PercentChange change={change} />}
            {!change && (isPending ? <Skeleton className="h-4 w-14 rounded" /> : '–')}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Rises go right from the middle and falls go left.
function Bar({ change, share }: { change: Change; share: number }) {
  const side = change.direction === 'down' ? 'right-1/2' : 'left-1/2';
  return (
    <span
      style={{ width: `${share * 50}%` }}
      className={`absolute inset-y-0 min-w-1 rounded-full bg-current ${side} ${DIRECTION_COLORS[change.direction]}`}
    />
  );
}
