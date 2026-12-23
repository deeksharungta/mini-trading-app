import Link from 'next/link';
import { Message } from './message';

export function NotFound({ title, text }: { title: string; text: string }) {
  return (
    <Message title={title}>
      <p>{text}</p>
      <Link href="/" className="flex min-h-11 items-center font-semibold text-brand underline">
        See all stocks
      </Link>
    </Message>
  );
}
