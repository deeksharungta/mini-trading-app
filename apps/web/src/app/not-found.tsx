import type { Metadata } from 'next';
import { NotFound } from '@/components/shared/not-found';
import TradeLayout from './(trade)/layout';

export const metadata: Metadata = { title: 'Page not found' };

// An address that matches no page only gets the root layout, so this adds the list and header.
export default function NotFoundPage() {
  return (
    <TradeLayout>
      <NotFound title="Page not found" text="This address doesn't lead anywhere." />
    </TradeLayout>
  );
}
