import type { ReactNode } from 'react';
import { Button } from './button';
import { Message } from './message';

interface LoadErrorProps {
  title: string;
  picture?: ReactNode;
  onRetry: () => void;
}

export function LoadError({ title, picture, onRetry }: LoadErrorProps) {
  return (
    <Message title={title} picture={picture}>
      <p>Check your connection, then try again.</p>
      <Button onClick={onRetry}>Try again</Button>
    </Message>
  );
}
