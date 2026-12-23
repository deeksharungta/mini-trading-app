export interface CatalogStock {
  symbol: string;
  name: string;
  exchange: 'Nasdaq' | 'NYSE';
  startPrice: number;
}

// Start prices are rough and only used for simulated prices.
export const CATALOG: readonly CatalogStock[] = [
  { symbol: 'AAPL', name: 'Apple', exchange: 'Nasdaq', startPrice: 232.14 },
  { symbol: 'MSFT', name: 'Microsoft', exchange: 'Nasdaq', startPrice: 441.58 },
  { symbol: 'NVDA', name: 'NVIDIA', exchange: 'Nasdaq', startPrice: 138.42 },
  { symbol: 'AMZN', name: 'Amazon', exchange: 'Nasdaq', startPrice: 219.73 },
  { symbol: 'GOOGL', name: 'Alphabet', exchange: 'Nasdaq', startPrice: 191.05 },
  { symbol: 'META', name: 'Meta', exchange: 'Nasdaq', startPrice: 612.37 },
  { symbol: 'TSLA', name: 'Tesla', exchange: 'Nasdaq', startPrice: 403.84 },
  { symbol: 'NFLX', name: 'Netflix', exchange: 'Nasdaq', startPrice: 91.72 },
  { symbol: 'AMD', name: 'AMD', exchange: 'Nasdaq', startPrice: 126.91 },
  { symbol: 'INTC', name: 'Intel', exchange: 'Nasdaq', startPrice: 36.45 },
  { symbol: 'COST', name: 'Costco', exchange: 'Nasdaq', startPrice: 954.07 },
  { symbol: 'PEP', name: 'PepsiCo', exchange: 'Nasdaq', startPrice: 153.28 },
  { symbol: 'JPM', name: 'JPMorgan Chase', exchange: 'NYSE', startPrice: 241.17 },
  { symbol: 'V', name: 'Visa', exchange: 'NYSE', startPrice: 317.71 },
  { symbol: 'KO', name: 'Coca-Cola', exchange: 'NYSE', startPrice: 62.76 },
  { symbol: 'DIS', name: 'Disney', exchange: 'NYSE', startPrice: 112.03 },
  { symbol: 'NKE', name: 'Nike', exchange: 'NYSE', startPrice: 76.94 },
  { symbol: 'MCD', name: "McDonald's", exchange: 'NYSE', startPrice: 292.68 },
  { symbol: 'BA', name: 'Boeing', exchange: 'NYSE', startPrice: 177.35 },
  { symbol: 'UBER', name: 'Uber', exchange: 'NYSE', startPrice: 60.85 },
];

const symbols = new Set(CATALOG.map((stock) => stock.symbol));

export const isKnownSymbol = (symbol: string) => symbols.has(symbol);
