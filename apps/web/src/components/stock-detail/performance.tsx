import type { Change, StockFacts } from '@mini-trading/shared/client';
import { PercentChange } from '@/components/shared/percent-change';
import { Skeleton } from '@/components/shared/skeleton';
import { DIRECTION_COLORS } from '@/lib/direction-colors';

export function Performance({ bars }: Pick<StockFacts, 'bars'>) {
  return (
    <ul className="grid grid-cols-performance gap-x-3 gap-y-4 @max-tight:grid-cols-performance-tight">
      {bars.map(({ period, label, change, share, isPending }) => (
        <li key={period} className="col-span-full grid grid-cols-subgrid items-center text-sm">
          <span className="text-muted">{label}</span>
          <span className="relative h-2 rounded-full bg-line @max-tight:hidden">
            {change && <Bar change={change} share={share} />}
            <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-card" />
          </span>
          <span className="flex justify-end font-medium">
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
