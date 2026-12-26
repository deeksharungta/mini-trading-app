import { Icon } from '@/components/ui/icon';
import { LineSkeleton, Shimmer, Skeleton } from '@/components/ui/skeleton';

// Names have different lengths, so their bars do too.
const NAMES = ['w-14', 'w-20', 'w-16', 'w-18'];

export function ListSkeleton() {
  return (
    <div role="status" aria-label="Loading stocks" className="relative overflow-hidden">
      <div className="stock-list">
        <Rows />
      </div>
      <Shimmer />
    </div>
  );
}

function Rows() {
  return Array.from({ length: 12 }, (_, index) => (
    <div key={index} className="group stock-row">
      <span className="block size-10 rounded-full bg-line" />
      <div className="flex h-11 flex-col justify-center gap-2">
        <span className={`block h-3.5 rounded bg-line ${NAMES[index % NAMES.length]}`} />
        <span className="block h-3 w-10 rounded bg-line" />
      </div>
      <div className="@max-phone:hidden">
        <LineSkeleton className="h-7 w-full text-line group-even:-scale-x-100" />
      </div>
      <div className="space-y-2 justify-self-end @max-tight:col-start-2 @max-tight:justify-self-start">
        <span className="block h-3.5 w-16 rounded bg-line" />
        <span className="ml-auto block h-3 w-12 rounded bg-line" />
      </div>
      <span className="grid size-11 place-items-center text-line @max-tight:col-start-3 @max-tight:row-start-1 pointer-fine:opacity-0">
        <Icon name="star" className="size-4.5" />
      </span>
    </div>
  ));
}

// Takes the list's place in the first HTML, which is made before the address is known.
// On small screens, only the home page shows the list.
export function ListFallback() {
  return (
    <div className="hidden h-full flex-col pt-4 @container group-has-data-home/page:flex split:flex lg:pt-5">
      <div className="mx-4 h-12 shrink-0 rounded-lg border border-line bg-page lg:mx-5" />
      <Skeleton className="mx-4 my-3 h-9 w-24 shrink-0 rounded-full lg:mx-5 pointer-coarse:h-11" />
      <div className="min-h-0 flex-1 overflow-hidden border-t border-line">
        <ListSkeleton />
      </div>
    </div>
  );
}
