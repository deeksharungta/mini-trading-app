import type { StockFacts } from '@mini-trading/shared/client';
import { Skeleton } from '@/components/shared/skeleton';

type KeyNumbersProps = Pick<StockFacts, 'numbers' | 'isYearLoading'>;

export function KeyNumbers({ numbers, isYearLoading }: KeyNumbersProps) {
  return (
    <dl className="grid grid-cols-2 gap-4 @max-tight:grid-cols-1">
      {numbers.map(({ label, value, isWord }) => (
        <div key={label} className="min-w-0">
          <dt className="text-label text-muted">{label}</dt>
          {/* A word looks heavier than digits of the same weight, so it is thinner. */}
          <dd className={`mt-0.5 text-stat ${isWord ? 'truncate font-medium' : 'font-semibold'}`}>
            {!value && isYearLoading ? <Skeleton className="h-6 w-20 rounded" /> : (value ?? '–')}
          </dd>
        </div>
      ))}
    </dl>
  );
}
