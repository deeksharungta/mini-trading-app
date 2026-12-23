import type { ReactNode } from 'react';

// A pile of stock cards, for the pictures on empty screens.
export function CardStack({ logo, children }: { logo: ReactNode; children: ReactNode }) {
  return (
    <div aria-hidden="true" className="relative mb-7 h-24 w-60">
      <div className="absolute inset-x-8 top-0 h-14 rounded-xl border border-line bg-card opacity-50" />
      <div className="absolute inset-x-4 top-3 h-14 rounded-xl border border-line bg-card opacity-80" />
      <div className="absolute inset-x-0 top-7 flex h-16 items-center gap-3 rounded-xl border border-line bg-card px-3.5 shadow-lg shadow-brand/5">
        {logo}
        <span className="space-y-2">
          <span className="block h-2.5 w-14 rounded-full bg-line" />
          <span className="block h-2 w-8 rounded-full bg-tint" />
        </span>
        {children}
      </div>
    </div>
  );
}
