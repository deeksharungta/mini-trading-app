import { Suspense, type ReactNode } from 'react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { ListFallback } from '@/components/stock-list/list-fallback';
import { StockList } from '@/components/stock-list/stock-list';

export default function TradeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-360 flex-col border-line bg-page lg:h-dvh lg:min-h-160 wide:border-x">
      <Header />
      <main className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-page">
        <div className="min-h-0 border-line bg-card not-has-[>.hidden]:grow lg:border-r">
          <Suspense fallback={<ListFallback />}>
            <StockList />
          </Suspense>
        </div>
        <div className="min-w-0 lg:overflow-y-auto">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
