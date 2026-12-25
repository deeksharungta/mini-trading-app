import type { Metadata } from 'next';
import { Message } from '@/components/ui/message';
import { LostDot } from '@/components/ui/pictures';
import TradeLayout from './(trade)/layout';

export const metadata: Metadata = { title: 'Page not found' };

// An address that matches no page only gets the root layout, so this adds the list and header.
export default function NotFoundPage() {
  return (
    <TradeLayout>
      <Message
        title="Page not found"
        text="This address doesn't lead anywhere."
        button={{ label: 'See all stocks', href: '/' }}
        picture={<LostDot />}
      />
    </TradeLayout>
  );
}
