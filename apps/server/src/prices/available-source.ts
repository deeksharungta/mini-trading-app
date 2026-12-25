import type { Period } from '@mini-trading/shared';
import type { LiveFeed } from './live-feed';
import type { PriceSource } from './price-source';
import { SimulatedSource } from './simulated-source';

// Real prices when they are available, simulated ones otherwise.
export class AvailableSource implements PriceSource {
  private simulated?: SimulatedSource;

  constructor(private readonly feed: LiveFeed) {
    feed.onLive = () => (this.simulated = undefined);
  }

  get lastTradeAt() {
    return this.feed.source.lastTradeAt;
  }

  getQuotes(symbols: readonly string[]) {
    return this.current().getQuotes(symbols);
  }

  getHistory(symbol: string, period: Period) {
    return this.current().getHistory(symbol, period);
  }

  private current(): PriceSource {
    if (this.feed.isLive) return this.feed.source;
    this.simulated ??= new SimulatedSource(Date.now, this.feed.source.lastPrices());
    return this.simulated;
  }
}
