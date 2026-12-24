import { Skeleton } from '@/components/shared/skeleton';
import { ListSkeleton } from './list-skeleton';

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
