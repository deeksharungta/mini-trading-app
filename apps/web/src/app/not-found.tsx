import type { Metadata } from 'next';
import { NotFound } from '@/components/shared/not-found';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFoundPage() {
  return <NotFound title="Page not found" text="This address doesn't lead anywhere." />;
}
