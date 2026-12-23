import { Message } from './message';

export function LoadError({ title, onRetry }: { title: string; onRetry: () => void }) {
  return (
    <Message
      title={title}
      text="Check your connection, then try again."
      buttonLabel="Try again"
      onPress={onRetry}
    />
  );
}
