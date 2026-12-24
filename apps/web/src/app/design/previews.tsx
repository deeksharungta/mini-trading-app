import type { ReactNode } from 'react';

interface PreviewsProps {
  list: ReactNode;
  stock: ReactNode;
}

// The same two screens as the website shows them, and as the phone app does.
export function Previews({ list, stock }: PreviewsProps) {
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <div className="hidden w-full grid-cols-5 overflow-hidden rounded-card border border-line bg-card md:grid">
        <div className="col-span-2 border-r border-line">{list}</div>
        <div className="col-span-3">{stock}</div>
      </div>
      <Phone>{list}</Phone>
      <Phone>{stock}</Phone>
    </div>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="h-120 w-72 overflow-hidden rounded-4xl border-4 border-ink bg-card pt-8">
      {children}
    </div>
  );
}
