import { useWatchedStocks } from '@mini-trading/shared/client';
import { StockList } from '@/components/shared/stock-list';
import { useAppNavigation } from '@/hooks/use-app-navigation';
import { EmptyWatchlist } from './empty-watchlist';

export function WatchlistScreen() {
  const navigation = useAppNavigation();
  return (
    <StockList
      stocks={useWatchedStocks()}
      empty={<EmptyWatchlist onBrowse={() => navigation.navigate('Home')} />}
    />
  );
}
