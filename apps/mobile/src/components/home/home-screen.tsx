import { useStocks } from '@mini-trading/shared/client';
import { StockList } from '@/components/shared/stock-list';
import { SectionTitle } from './section-title';
import { WatchlistCards } from './watchlist-cards';

export function HomeScreen() {
  const { stocks } = useStocks();
  return (
    <StockList
      stocks={stocks}
      header={
        <>
          <WatchlistCards />
          <SectionTitle title="All stocks" />
        </>
      }
    />
  );
}
