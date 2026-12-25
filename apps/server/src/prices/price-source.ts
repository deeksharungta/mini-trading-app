import type { HistoryPoint, Period, PriceSourceName, Quote } from '@mini-trading/shared';

export interface Quotes {
  source: PriceSourceName;
  quotes: Quote[];
}

export interface History {
  source: PriceSourceName;
  points: HistoryPoint[];
}

// The source name comes with the data, so a switch can never label simulated prices as live.
export interface PriceSource {
  readonly lastTradeAt?: Date;
  getQuotes(symbols: readonly string[]): Quotes;
  getHistory(symbol: string, period: Period): Promise<History>;
}
