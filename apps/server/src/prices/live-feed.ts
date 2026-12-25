import { AlpacaRequests, type AlpacaKeys } from '../alpaca/requests';
import { openTradeStream } from '../alpaca/trade-stream';
import { SYMBOLS } from '../stocks/catalog';
import { LiveSource } from './live-source';

const CHECK_MS = 60_000;
const RETRY_MS = 5_000;
const KEEP_LAST_PRICES_MS = 30_000;

// Stays connected to Alpaca while the market is open.
export class LiveFeed {
  readonly source: LiveSource;
  onLive?: () => void;
  private closeStream?: () => void;
  // Infinity while connected, 30 seconds after a drop, and 0 when the market is closed.
  private liveUntil = 0;
  private timer?: NodeJS.Timeout;
  private lastProblem?: string;

  constructor(
    private readonly keys: AlpacaKeys,
    private readonly log: (problem: string) => void,
    private readonly alpaca = new AlpacaRequests(keys),
  ) {
    this.source = new LiveSource(alpaca);
  }

  get isLive() {
    return Date.now() < this.liveUntil;
  }

  // Simulated prices need the last real ones to start from, even when the market is closed.
  async start() {
    await this.loadQuotes().catch((error: Error) => this.report(error.message));
    await this.check();
  }

  private async check() {
    this.checkIn(CHECK_MS);
    try {
      const isOpen = await this.alpaca.isMarketOpen();
      if (isOpen && !this.closeStream) this.connect();
      if (!isOpen) this.disconnect();
      // The first trade of the day starts a new high and low, which trades alone can't show.
      else if (this.liveUntil === Infinity) await this.loadQuotes();
    } catch (error) {
      this.report((error as Error).message);
    }
  }

  private async loadQuotes() {
    const missing = await this.source.loadQuotes();
    if (missing.length > 0) this.report(`Alpaca has no price for ${missing.join(', ')}`);
  }

  private checkIn(ms: number) {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.check(), ms);
  }

  private connect() {
    const close = openTradeStream({
      keys: this.keys,
      symbols: SYMBOLS,
      onTrade: (symbol, price) => this.source.addTrade(symbol, price),
      onReady: async () => {
        try {
          await this.loadQuotes();
          // The stream may have closed while the prices were loading.
          if (this.closeStream !== close) return;
          this.liveUntil = Infinity;
          this.lastProblem = undefined;
          this.onLive?.();
        } catch (error) {
          if (this.closeStream === close) this.lose((error as Error).message);
        }
      },
      onLost: (code) => this.lose(`Lost the connection to Alpaca (${code ?? 'no reason given'})`),
    });
    this.closeStream = close;
  }

  private lose(problem: string) {
    if (this.liveUntil === Infinity) this.liveUntil = Date.now() + KEEP_LAST_PRICES_MS;
    this.report(problem);
    this.closeStream?.();
    this.closeStream = undefined;
    this.checkIn(RETRY_MS);
  }

  private disconnect() {
    this.closeStream?.();
    this.closeStream = undefined;
    this.liveUntil = 0;
  }

  // Retrying can fail the same way every few seconds, so a problem is logged once.
  private report(problem: string) {
    if (problem !== this.lastProblem) this.log(problem);
    this.lastProblem = problem;
  }
}
