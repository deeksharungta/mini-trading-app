import { StockLogo } from '@/components/shared/stock-logo';

const STOCKS = [
  { symbol: 'AAPL', name: 'Apple', price: '342.23' },
  { symbol: 'MSFT', name: 'Microsoft', price: '461.20' },
  { symbol: 'NVDA', name: 'NVIDIA', price: '140.68' },
  { symbol: 'AMZN', name: 'Amazon', price: '273.03' },
  { symbol: 'GOOGL', name: 'Alphabet', price: '289.93' },
  { symbol: 'META', name: 'Meta', price: '730.55' },
];

export function ExampleRows({ count = STOCKS.length }: { count?: number }) {
  return (
    <ul>
      {STOCKS.slice(0, count).map(({ symbol, name, price }) => (
        <li
          key={symbol}
          className="flex h-16 animate-enter items-center gap-3 border-b border-line px-4"
        >
          <StockLogo symbol={symbol} className="size-9" />
          <div className="flex-1">
            <p className="text-sm font-semibold">{name}</p>
            <p className="text-xs text-muted">{symbol}</p>
          </div>
          <p className="text-sm font-semibold">{price}</p>
        </li>
      ))}
    </ul>
  );
}
