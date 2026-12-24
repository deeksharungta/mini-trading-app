import { Suspense, type ReactNode } from 'react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { ListFallback } from '@/components/stock-list/list-fallback';
import { StockList } from '@/components/stock-list/stock-list';

export default function TradeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-page split:h-dvh split:min-h-160">
      <Header />
      <main className="flex min-h-0 flex-1 flex-col split:grid split:grid-cols-page">
        <div className="min-h-0 border-line bg-card not-has-[>.hidden]:grow split:border-r">
          <Suspense fallback={<ListFallback />}>
            <StockList />
          </Suspense>
        </div>
        <div className="grid min-w-0 not-has-[>.hidden]:grow split:block split:overflow-y-auto">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
