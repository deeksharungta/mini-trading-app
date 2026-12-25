import { StockDetail } from '@/components/stock-detail/stock-detail';
import { DEFAULT_SYMBOL } from '@/lib/constants';

// Wide screens have room for a stock next to the list. Small screens show the list only.
export default function HomePage() {
  return (
    <div className="hidden h-full split:block">
      <StockDetail symbol={DEFAULT_SYMBOL} />
    </div>
  );
}
