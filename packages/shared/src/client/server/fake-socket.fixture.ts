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
  isOpen = false;
  isClosed = false;

  constructor(readonly url: string) {
    FakeSocket.all.push(this);
  }

  send(text: string) {
    this.sent.push(JSON.parse(text));
  }

  // Like Android, this can't close a socket that is still connecting.
  close() {
    if (!this.isOpen) return;
    this.isClosed = true;
    this.onclose?.();
  }

  open() {
    this.isOpen = true;
    this.onopen?.();
  }

  drop() {
    this.onclose?.();
  }

  receive(message: unknown) {
    this.onmessage?.({ data: typeof message === 'string' ? message : JSON.stringify(message) });
  }
}

export const prices: PriceUpdate = {
  type: 'prices',
  source: 'simulated',
  quotes: [{ symbol: 'AAPL', price: 100, previousClose: 90, high: 200, low: 80 }],
};
