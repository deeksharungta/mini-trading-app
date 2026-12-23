'use client';

import { Button } from '@/components/shared/button';
import { Message } from '@/components/shared/message';

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <Message title="Something went wrong">
      <p>This page stopped working. Trying again usually helps.</p>
      <Button onClick={retry}>Try again</Button>
    </Message>
  );
}
