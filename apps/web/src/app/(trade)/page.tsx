import { StockDetail } from '@/components/stock-detail/stock-detail';
import { DEFAULT_SYMBOL } from '@/lib/constants';

export default function HomePage() {
  return (
    <div data-home className="hidden h-full split:block">
      <StockDetail symbol={DEFAULT_SYMBOL} />
    </div>
  );
}
