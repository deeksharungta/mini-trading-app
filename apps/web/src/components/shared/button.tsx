import type { ReactNode } from 'react';

export const buttonStyle =
  'mt-5 inline-flex h-11 items-center rounded-lg bg-brand px-5 text-sm font-semibold text-card transition-transform active:scale-97';

export function Button({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} className={buttonStyle}>
      {children}
    </button>
  );
}
