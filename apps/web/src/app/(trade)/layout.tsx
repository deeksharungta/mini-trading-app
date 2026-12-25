import { Suspense, type ReactNode } from 'react';
import { Header } from '@/components/layout/header';
import { ListFallback } from '@/components/stock-list/list-skeleton';
import { StockList } from '@/components/stock-list/stock-list';

export default function TradeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-page split:h-dvh split:min-h-160">
      <Header />
      <main className="flex min-h-0 flex-1 flex-col split:grid split:grid-cols-page split:grid-rows-1">
        <div className="min-h-0 border-line bg-card not-has-[>.hidden]:grow split:border-r">
          <Suspense fallback={<ListFallback />}>
            <StockList />
          </Suspense>
        </div>
        <div className="relative min-w-0 floating-scrollbar not-has-[>*>.hidden]:grow">
          <div className="split:h-full split:overflow-y-auto">{children}</div>
        </div>
      </main>
    </div>
  );
}
