import { ROW_LAYOUT } from './row-layout';

export function ListSkeleton() {
  return (
    <div role="status" aria-label="Loading stocks" className="overflow-hidden">
      <div className="relative animate-roll">
        <Rows />
        {/* A second copy, so there is no gap when the first rolls away. */}
        <div className="absolute inset-x-0 top-full">
          <Rows />
        </div>
      </div>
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
      <div className="space-y-2 justify-self-end">
        <span className="block h-3.5 w-16 rounded bg-line" />
        <span className="ml-auto block h-3 w-12 rounded bg-line" />
      </div>
    </div>
  ));
}
