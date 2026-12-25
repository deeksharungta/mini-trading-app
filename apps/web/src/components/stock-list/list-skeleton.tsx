import { Shimmer, Skeleton } from '@/components/ui/skeleton';
import { LIST_LAYOUT, ROW_LAYOUT } from './row-layout';

export function ListSkeleton() {
  return (
    <div role="status" aria-label="Loading stocks" className="relative overflow-hidden">
      <div className={LIST_LAYOUT}>
        <Rows />
      </div>
      <Shimmer />
    </div>
  );
}

function Rows() {
  return Array.from({ length: 12 }, (_, index) => (
    <div key={index} className={ROW_LAYOUT}>
      <span className="block size-10 rounded-full bg-line" />
      <div className="flex h-11 flex-col justify-center gap-2">
        <span className="block h-3.5 w-24 rounded bg-line" />
        <span className="block h-3 w-12 rounded bg-line" />
      </div>
      <span className="block h-5 rounded bg-line @max-phone:hidden" />
      <div className="space-y-2 justify-self-end @max-tight:col-start-2 @max-tight:justify-self-start">
        <span className="block h-3.5 w-16 rounded bg-line" />
        <span className="ml-auto block h-3 w-12 rounded bg-line" />
      </div>
      <span className="block size-11 @max-tight:col-start-3 @max-tight:row-start-1" />
    </div>
  ));
}

// Takes the list's place in a stock page's first HTML, which is made before the symbol is known.
export function ListFallback() {
  return (
    <div className="hidden h-full flex-col pt-5 @container split:flex">
      <Skeleton className="mx-5 h-12 shrink-0 rounded-lg" />
      <Skeleton className="mx-5 my-3 h-9 w-24 shrink-0 rounded-full" />
      <div className="min-h-0 flex-1 overflow-hidden border-t border-line">
        <ListSkeleton />
      </div>
    </div>
  );
}
