import type { ReactNode } from 'react';

interface MessageProps {
  title: string;
  picture?: ReactNode;
  children: ReactNode;
}

export function Message({ title, picture, children }: MessageProps) {
  return (
    <div
      role="status"
      className="flex h-full animate-enter flex-col items-center justify-center px-8 py-14 text-center text-sm text-balance wrap-anywhere text-muted"
    >
      {picture}
      <h2 className="mb-1.5 text-base font-semibold text-ink">{title}</h2>
      {children}
    </div>
  );
}
