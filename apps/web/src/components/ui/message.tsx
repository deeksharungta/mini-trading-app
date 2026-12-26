'use client';

import { catchError } from 'next/error';
import Link from 'next/link';
import { useEffect, type ReactNode } from 'react';
import { reportError } from '@/lib/analytics';
import { Button, buttonStyle } from './button';

interface MessageProps {
  title: string;
  text?: string;
  button?: { label?: string } & ({ onPress: () => void } | { href: string });
  picture?: ReactNode;
}

// Every error and empty state. Without its own text, it is a failed request.
export function Message({
  title,
  text = 'Check your connection, then try again.',
  button,
  picture,
}: MessageProps) {
  return (
    <div
      role="status"
      className="flex h-full flex-col justify-center px-8 py-14 text-center text-sm text-balance wrap-anywhere text-muted"
    >
      {/* Only the inside moves. Moving the full height would flash a scrollbar. */}
      <div className="flex animate-enter flex-col items-center">
        {picture}
        <h2 className="mb-1.5 text-base font-semibold text-ink">{title}</h2>
        <p>{text}</p>
        {button && <MessageButton {...button} />}
      </div>
    </div>
  );
}

function MessageButton({ label = 'Try again', ...action }: NonNullable<MessageProps['button']>) {
  if ('onPress' in action) return <Button onClick={action.onPress}>{label}</Button>;
  return (
    <Link href={action.href} className={buttonStyle}>
      {label}
    </Link>
  );
}

interface CrashMessageProps {
  error: unknown;
  retry: () => void;
}

export function CrashMessage({ error, retry }: CrashMessageProps) {
  useEffect(() => reportError(error), [error]);
  return (
    <Message
      title="Something went wrong"
      text="This part of the page stopped working. Trying again usually helps."
      button={{ onPress: retry }}
    />
  );
}

// For the parts of a page that error.tsx doesn't cover, such as the ones in a layout.
export const CrashGuard = catchError((_: object, { error, retry }) => (
  <CrashMessage error={error} retry={retry} />
));
