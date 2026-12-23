import { useStocks } from '@mini-trading/shared/client';
import { StockList } from '@/components/shared/stock-list';
import { SectionTitle } from './section-title';

export function HomeScreen() {
  const { stocks } = useStocks();
  return <StockList stocks={stocks} header={<SectionTitle title="All stocks" />} />;
}
