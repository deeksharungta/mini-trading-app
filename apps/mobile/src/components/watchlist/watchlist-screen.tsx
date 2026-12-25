import { useWatchedStocks } from '@mini-trading/shared/client';
import { StockList } from '@/components/shared/stock-list';
import { StockRow } from '@/components/shared/stock-row';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { EmptyWatchlist } from './empty-watchlist';

export function WatchlistScreen() {
  const navigation = useAppNavigation();
  return (
    <StockList
      stocks={useWatchedStocks()}
      renderRow={(stock) => <StockRow stock={stock} hasChart />}
      empty={<EmptyWatchlist onBrowse={() => navigation.navigate('Home')} />}
    />
  );
}
