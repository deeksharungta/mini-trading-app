import type { ReactNode } from 'react';
import { Message } from './message';

interface LoadErrorProps {
  title: string;
  onRetry: () => void;
  picture?: ReactNode;
}

export function LoadError({ title, onRetry, picture }: LoadErrorProps) {
  return (
    <Message
      title={title}
      text="Check your connection, then try again."
      button={{ label: 'Try again', onPress: onRetry }}
      picture={picture}
    />
  );
}
