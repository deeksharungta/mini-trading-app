import { FirstStocks, historiesUrl, LOGO_SERVER, stocksUrl } from '@mini-trading/shared/client';
import { Suspense, type ReactNode } from 'react';
import { preconnect, preload } from 'react-dom';
import { Header } from '@/components/layout/header';
import { ListFallback } from '@/components/stock-list/list-skeleton';
import { StockList } from '@/components/stock-list/stock-list';
import { getFirstStocks } from '@/lib/first-data';
import { SERVER_URL } from '@/lib/constants';

export default function TradeLayout({ children }: { children: ReactNode }) {
  preload(stocksUrl(SERVER_URL), { as: 'fetch', crossOrigin: 'anonymous' });
  preload(historiesUrl(SERVER_URL, '1D'), { as: 'fetch', crossOrigin: 'anonymous' });
  // Connecting is most of the time a logo takes.
  preconnect(LOGO_SERVER);
  const main = (
    <main className="group/page flex min-h-0 flex-1 flex-col split:grid split:grid-cols-page split:grid-rows-1">
      <div className="min-h-0 border-line bg-card not-has-[>.hidden]:grow split:border-r">
        <Suspense fallback={<ListFallback />}>
          <StockList />
        </Suspense>
      </div>
      <div className="relative min-w-0 floating-scrollbar not-has-[>*>.hidden]:grow">
        <div className="split:h-full split:overflow-y-auto">{children}</div>
      </div>
    </main>
  );
  return (
    <div className="flex min-h-dvh flex-col bg-page split:h-dvh split:min-h-160">
      <Header />
      {/* Without any stocks, the same page shows its loading state. */}
      <Suspense fallback={main}>
        <WithFirstStocks>{main}</WithFirstStocks>
      </Suspense>
    </div>
  );
}

async function WithFirstStocks({ children }: { children: ReactNode }) {
  return <FirstStocks value={await getFirstStocks()}>{children}</FirstStocks>;
}
