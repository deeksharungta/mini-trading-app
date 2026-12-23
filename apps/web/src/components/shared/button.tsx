import type { ReactNode } from 'react';

export function Button({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="mt-5 h-11 rounded-lg bg-brand px-5 text-sm font-semibold text-card transition-transform active:scale-97"
    >
      {children}
    </button>
  );
}
