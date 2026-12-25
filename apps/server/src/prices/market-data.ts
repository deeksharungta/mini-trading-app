import type { HistoryPoint, Period, Quote } from '@mini-trading/shared';

export type Histories = Record<string, HistoryPoint[]>;

export interface FollowOptions {
  symbols: string[];
  onReady: () => void;
  onTrade: (symbol: string, price: number) => void;
  onLost: (errorCode?: number) => void;
}

// What a provider of real prices has to offer. Alpaca is the only one for now.
// The apps show the provider's name from `price-status.ts`.
export interface MarketData {
  isMarketOpen(): Promise<boolean>;
  // Leaves out a stock without a usable price.
  getQuotes(symbols: string[]): Promise<Quote[]>;
  getHistories(symbols: string[], period: Period): Promise<Histories>;
  // Returns a function that stops following.
  followTrades(options: FollowOptions): () => void;
}
