import {
  clientMessageSchema,
  type PriceSourceName,
  type Quote,
  type ServerMessage,
} from '@mini-trading/shared';
import type WebSocket from 'ws';
import type { PriceSource } from '../prices/price-source';
import { isKnownSymbol } from '../stocks/catalog';

const MAX_WAITING_BYTES = 64 * 1024;
const MAX_MESSAGES = 20;
const MESSAGE_WINDOW_MS = 10_000;
const POLICY_VIOLATION = 1008;

export class PriceClient {
  private symbols: string[] = [];
  private lastSent = new Map<string, Quote>();
  private lastSource?: PriceSourceName;
  private messageTimes: number[] = [];
  private isAlive = true;

  constructor(
    private readonly socket: WebSocket,
    private readonly prices: PriceSource,
  ) {
    socket.on('pong', () => (this.isAlive = true));
    socket.on('message', (data) => this.receive(data.toString()));
  }

  sendChanges() {
    if (!this.isOpen || this.symbols.length === 0 || this.socket.bufferedAmount > MAX_WAITING_BYTES)
      return;
    const { source, quotes } = this.prices.getQuotes(this.symbols);
    const changed =
      source === this.lastSource ? quotes.filter((quote) => this.hasChanged(quote)) : quotes;
    if (changed.length === 0) return;
    this.lastSource = source;
    changed.forEach((quote) => this.lastSent.set(quote.symbol, quote));
    this.send({ type: 'prices', source, quotes: changed });
  }

  checkAlive() {
    if (!this.isAlive) return this.socket.terminate();
    this.isAlive = false;
    this.socket.ping();
  }

  private get isOpen() {
    return this.socket.readyState === this.socket.OPEN;
  }

  private hasChanged(quote: Quote) {
    const last = this.lastSent.get(quote.symbol);
    return last?.price !== quote.price || last.previousClose !== quote.previousClose;
  }

  private receive(text: string) {
    if (!this.isOpen) return;
    if (this.isSendingTooMuch()) {
      return this.socket.close(POLICY_VIOLATION, 'Too many messages');
    }
    const message = clientMessageSchema.safeParse(parseJson(text));
    if (!message.success) return this.send({ type: 'error', message: 'Invalid message' });
    const unknown = message.data.symbols.find((symbol) => !isKnownSymbol(symbol));
    if (unknown !== undefined) {
      return this.send({ type: 'error', message: `Unknown stock: ${unknown}` });
    }
    this.symbols = [...new Set(message.data.symbols)];
    this.lastSent.clear();
    this.sendChanges();
  }

  private isSendingTooMuch() {
    const now = Date.now();
    this.messageTimes = this.messageTimes.filter((time) => now - time < MESSAGE_WINDOW_MS);
    this.messageTimes.push(now);
    return this.messageTimes.length > MAX_MESSAGES;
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
