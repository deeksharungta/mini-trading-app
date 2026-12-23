'use client';

import { Button } from './button';
import { Message } from './message';

export function CrashMessage({ retry }: { retry: () => void }) {
  return (
    <Message title="Something went wrong">
      <p>This part of the page stopped working. Trying again usually helps.</p>
      <Button onClick={retry}>Try again</Button>
    </Message>
  );
}
