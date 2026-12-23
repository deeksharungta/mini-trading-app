import Image from 'next/image';
import Link from 'next/link';
import { PriceStatus } from './price-status';

export function Header() {
  return (
    <header className="flex min-h-16 shrink-0 flex-wrap items-center justify-between gap-3 border-b border-line bg-card px-4 lg:pr-8 lg:pl-5">
      <Link href="/" className="flex items-center gap-1.5 text-brand-size font-medium text-brand">
        <Image src="/sarwa-logo.svg" alt="Sarwa" width={91} height={18} preload />
        trade
      </Link>
      <PriceStatus />
    </header>
  );
}
