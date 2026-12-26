import {
  serverMessageSchema,
  type PriceSourceName,
  type ServerMessage,
} from '@mini-trading/shared';
import { expect, onTestFinished, vi } from 'vitest';
import WebSocket, { type ClientOptions } from 'ws';
import { buildServer } from '../server';

// Long enough that a busy computer isn't taken for a lost connection.
export const PING_MS = 200;

export async function startTestServer() {
  const market = { price: 100, previousClose: 90, source: 'simulated' as PriceSourceName };
  const getQuotes = vi.fn((symbols: readonly string[]) => ({
    source: market.source,
    quotes: symbols.map((symbol) => ({
      symbol,
      price: market.price,
      previousClose: market.previousClose,
      high: 200,
      low: 80,
    })),
  }));
  const getHistory = async () => ({ source: market.source, points: [] });
  const server = buildServer({
    prices: { getQuotes, getHistory },
    socket: { updateMs: 10, pingMs: PING_MS },
  });
  onTestFinished(() => server.close());
  const address = await server.listen({ port: 0, host: '127.0.0.1' });
  const url = `${address.replace('http', 'ws')}/prices`;
  const connect = (options?: ClientOptions) => connectTo(url, options);
  const connectAndSubscribe = async (...symbols: string[]) => {
    const client = await connect();
    client.subscribe(...symbols);
    await vi.waitFor(() => expect(client.messages).toHaveLength(1));
    return client;
  };
  const health = async () => (await server.inject('/health')).json();
  return { market, getQuotes, health, connect, connectAndSubscribe, close: () => server.close() };
}

async function connectTo(url: string, options?: ClientOptions) {
  const messages: ServerMessage[] = [];
  const socket = new WebSocket(url, options);
  socket.on('message', (data) => {
    messages.push(serverMessageSchema.parse(JSON.parse(data.toString())));
  });
  await new Promise((resolve) => socket.once('open', resolve));
  const subscribe = (...symbols: string[]) =>
    socket.send(JSON.stringify({ type: 'subscribe', symbols }));
  return { socket, messages, subscribe };
}

export const symbolsIn = (message?: ServerMessage) =>
  message?.type === 'prices' ? message.quotes.map((quote) => quote.symbol) : [];

export const closed = (socket: WebSocket) =>
  new Promise<number>((resolve) => socket.once('close', (code) => resolve(code)));

export const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
