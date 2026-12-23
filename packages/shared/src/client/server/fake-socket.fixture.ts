import type { PriceSourceName } from '../../stocks';
import type { PriceUpdate } from './price-socket';

// Stands in for the browser's WebSocket, so a test decides when it opens, answers or drops.
export class FakeSocket {
  static all: FakeSocket[] = [];
  static get latest() {
    return FakeSocket.all.at(-1)!;
  }

  onopen: (() => void) | null = null;
  onmessage: ((event: { data: string }) => void) | null = null;
  onclose: (() => void) | null = null;
  sent: unknown[] = [];
  isClosed = false;

  constructor(readonly url: string) {
    FakeSocket.all.push(this);
  }

  send(text: string) {
    this.sent.push(JSON.parse(text));
  }

  close() {
    this.isClosed = true;
  }

  open() {
    this.onopen?.();
  }

  drop() {
    this.onclose?.();
  }

  receive(message: unknown) {
    this.onmessage?.({ data: typeof message === 'string' ? message : JSON.stringify(message) });
  }
}

export const prices = (price = 100, source: PriceSourceName = 'simulated'): PriceUpdate => ({
  type: 'prices',
  source,
  quotes: [{ symbol: 'AAPL', price, previousClose: 90, high: 200, low: 80 }],
});
