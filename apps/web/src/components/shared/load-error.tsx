import { Button } from './button';
import { Message } from './message';

export function LoadError({ title, onRetry }: { title: string; onRetry: () => void }) {
  return (
    <Message title={title}>
      <p>Check your connection, then try again.</p>
      <Button onClick={onRetry}>Try again</Button>
    </Message>
  );
}
