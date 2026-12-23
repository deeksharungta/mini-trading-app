import { isDeepStrictEqual } from 'node:util';
import type { WebSocket } from '@fastify/websocket';
import {
  clientMessageSchema,
  type PriceSourceName,
  type Quote,
  type ServerMessage,
} from '@mini-trading/shared';
import type { PriceSource } from '../prices/price-source';
import { findStock } from '../stocks/catalog';

const MAX_MESSAGES = 20;
const MESSAGE_WINDOW_MS = 10_000;

export class PriceClient {
  private symbols: string[] = [];
  private lastQuotes = new Map<string, Quote>();
  private lastSource?: PriceSourceName;
  private messageTimes: number[] = [];
  private isAlive = true;
  private hasArrived = true;

  constructor(
    private readonly socket: WebSocket,
    private readonly prices: PriceSource,
  ) {
    socket.on('pong', () => {
      this.isAlive = true;
      this.hasArrived = true;
    });
    socket.on('message', (data) => this.receive(data.toString()));
  }

  sendChanges() {
    // A pong can be faked, so unsent data stops new prices too.
    if (!this.hasArrived || this.socket.bufferedAmount > 0) return;
    const { source, quotes } = this.prices.getQuotes(this.symbols);
    // After a change of source, every price is sent again with the new label.
    if (source !== this.lastSource) this.lastQuotes.clear();
    const changed = quotes.filter(
      (quote) => !isDeepStrictEqual(this.lastQuotes.get(quote.symbol), quote),
    );
    if (changed.length === 0) return;
    this.lastSource = source;
    changed.forEach((quote) => this.lastQuotes.set(quote.symbol, quote));
    this.send({ type: 'prices', source, quotes: changed });
    // The answer to this ping means the prices arrived. Until then a slow connection gets no more.
    this.hasArrived = false;
    this.socket.ping();
  }

  checkAlive() {
    if (!this.isAlive) return this.socket.terminate();
    this.isAlive = false;
    this.socket.ping();
  }

  private receive(text: string) {
    if (this.isSendingTooMuch()) return this.socket.terminate();
    const message = clientMessageSchema.safeParse(parseJson(text));
    if (!message.success) return this.send({ type: 'error', message: 'Invalid message' });
    const unknown = message.data.symbols.find((symbol) => !findStock(symbol));
    if (unknown !== undefined) {
      return this.send({ type: 'error', message: `Unknown stock: ${unknown}` });
    }
    this.symbols = [...new Set(message.data.symbols)];
    this.lastQuotes.clear();
    this.sendChanges();
  }

  private isSendingTooMuch() {
    const now = Date.now();
    this.messageTimes = this.messageTimes.filter((time) => now - time < MESSAGE_WINDOW_MS);
    if (this.messageTimes.length >= MAX_MESSAGES) return true;
    this.messageTimes.push(now);
    return false;
  }

  private send(message: ServerMessage) {
    this.socket.send(JSON.stringify(message));
  }
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}
