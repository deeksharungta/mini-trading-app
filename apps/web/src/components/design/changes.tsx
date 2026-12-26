export interface Change {
  before: string;
  now: string;
  why: string;
}

export function Changes({ items }: { items: Change[] }) {
  return (
    <div>
      <h3 className="pb-3 text-lg font-semibold">What changed</h3>
      <ul className="overflow-hidden rounded-card border border-line bg-card">
        {items.map(({ before, now, why }) => (
          <li
            key={now}
            className="grid gap-x-8 gap-y-2 border-b border-line p-4 last:border-b-0 md:grid-cols-3 md:px-5"
          >
            <p className="text-muted">
              <span className="block text-xs font-semibold">Before</span>
              {before}
            </p>
            <p className="font-semibold">
              <span className="block text-xs text-brand">Now</span>
              {now}
            </p>
            <p className="text-sm text-muted">{why}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
