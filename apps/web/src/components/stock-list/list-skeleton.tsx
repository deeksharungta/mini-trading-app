import { Skeleton } from '@/components/shared/skeleton';
import { ROW_LAYOUT } from './row-layout';

export function ListSkeleton() {
  return (
    <div role="status" aria-label="Loading stocks">
      {Array.from({ length: 12 }, (_, index) => (
        <div key={index} className={ROW_LAYOUT}>
          <Skeleton className="size-10 rounded-full" />
          <div className="flex h-11 flex-col justify-center gap-2">
            <Skeleton className="h-3.5 w-24 rounded" />
            <Skeleton className="h-3 w-12 rounded" />
          </div>
          <Skeleton className="h-5 rounded max-phone:hidden" />
          <div className="space-y-2 justify-self-end">
            <Skeleton className="h-3.5 w-16 rounded" />
            <Skeleton className="ml-auto h-3 w-12 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
