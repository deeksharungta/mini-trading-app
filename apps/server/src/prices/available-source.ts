import type { Period, PriceSourceName } from '@mini-trading/shared';
import type { LiveFeed } from './live-feed';
import type { PriceSource } from './price-source';
import { SimulatedSource } from './simulated-source';

export class AvailableSource implements PriceSource {
  private simulated?: SimulatedSource;
  private lastSource?: PriceSourceName;

  constructor(
    private readonly feed: LiveFeed,
    private readonly onSwitch?: (source: PriceSourceName) => void,
  ) {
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
    const source = this.feed.isLive ? 'live' : 'simulated';
    if (this.lastSource && source !== this.lastSource) this.onSwitch?.(source);
    this.lastSource = source;
    if (source === 'live') return this.feed.source;
    this.simulated ??= new SimulatedSource(Date.now, this.feed.source.lastPrices());
    return this.simulated;
  }
}
