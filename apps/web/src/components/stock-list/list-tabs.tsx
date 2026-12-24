export type ListTab = 'all' | 'watchlist';

interface ListTabsProps {
  selected: ListTab;
  onSelect: (tab: ListTab) => void;
  watchlistCount?: number;
}

export function ListTabs({ selected, onSelect, watchlistCount }: ListTabsProps) {
  const tabs = [
    { id: 'all', label: 'All stocks' },
    { id: 'watchlist', label: `Watchlist ${watchlistCount ?? ''}` },
  ] as const;
  return (
    <div className="flex shrink-0 flex-wrap gap-1 px-4 py-3 lg:px-5">
      {tabs.map(({ id, label }) => (
        <button
          key={id}
          data-tab={id}
          onClick={() => onSelect(id)}
          aria-pressed={id === selected}
          className="min-h-9 rounded-full px-3.5 text-sm font-medium whitespace-nowrap text-muted transition-colors hover:bg-tint aria-pressed:bg-brand aria-pressed:text-card pointer-coarse:min-h-11"
        >
          {label}
        </button>
      ))}
    </div>
  );
}
