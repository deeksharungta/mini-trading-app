import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import { MAX_SUBSCRIBED_SYMBOLS, SYMBOLS } from '@mini-trading/shared';
import { afterEach, expect, onTestFinished, test, vi } from 'vitest';
import { WebSocketServer, type WebSocket as ServerSocket } from 'ws';
import { MAX_LIVE_STOCKS, openTradeStream } from './trade-stream';

const keys = { id: 'my-id', secret: 'my-secret' };

async function connect() {
  const server = new WebSocketServer({ port: 0 });
  onTestFinished(() => void server.close());
  const callbacks = { onReady: vi.fn(), onTrade: vi.fn(), onLost: vi.fn() };
  const { port } = server.address() as AddressInfo;
  const close = openTradeStream(
    { keys, symbols: ['AAPL'], ...callbacks },
    `ws://localhost:${port}`,
  );
  onTestFinished(close);
  const [alpaca] = (await once(server, 'connection')) as [ServerSocket];
  const answer = (...messages: object[]) => alpaca.send(JSON.stringify(messages));
  const nextMessage = async () => JSON.parse(String((await once(alpaca, 'message'))[0]));
  return { ...callbacks, alpaca, answer, nextMessage, close };
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

test('signs in, asks for trades and passes them on', async () => {
  const { alpaca, answer, nextMessage, onReady, onTrade, onLost } = await connect();
  answer({ T: 'success', msg: 'connected' });
  expect(await nextMessage()).toEqual({ action: 'auth', key: 'my-id', secret: 'my-secret' });
  answer({ T: 'success', msg: 'authenticated' });
  expect(await nextMessage()).toEqual({ action: 'subscribe', trades: ['AAPL'] });
  answer({ T: 'subscription', trades: ['AAPL'] });
  alpaca.send('not json');
  answer({ T: 't', S: 'AAPL', p: 0 }, { T: 'x', S: 'AAPL', p: 1 }, { T: 't', S: 'AAPL', p: 232.5 });
  await vi.waitFor(() => expect(onTrade).toHaveBeenCalled());
  expect(onTrade.mock.calls).toEqual([['AAPL', 232.5]]);
  expect(onReady).toHaveBeenCalledOnce();
  expect(onLost).not.toHaveBeenCalled();
});

test('says why Alpaca refused it', async () => {
  const { answer, onLost } = await connect();
  answer({ T: 'error', code: 402, msg: 'auth failed' });
  await vi.waitFor(() => expect(onLost).toHaveBeenCalledExactlyOnceWith(402));
});

test('says when the connection drops, but not when we close it', async () => {
  const dropped = await connect();
  dropped.alpaca.terminate();
  await vi.waitFor(() => expect(dropped.onLost).toHaveBeenCalledOnce());

  const closed = await connect();
  closed.close();
  await once(closed.alpaca, 'close');
  expect(closed.onLost).not.toHaveBeenCalled();
});

test('counts 30 seconds without a message as a lost connection', () => {
  vi.useFakeTimers();
  const socket = { close: vi.fn(), onmessage: (_event: { data: string }) => {} };
  vi.stubGlobal('WebSocket', function FakeWebSocket() {
    return socket;
  });
  const onLost = vi.fn();
  openTradeStream({ keys, symbols: [], onReady: vi.fn(), onTrade: vi.fn(), onLost });
  vi.advanceTimersByTime(20_000);
  socket.onmessage({ data: '[]' });
  vi.advanceTimersByTime(29_999);
  expect(onLost).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(onLost).toHaveBeenCalledOnce();
  expect(socket.close).toHaveBeenCalledOnce();
});

test('there are few enough stocks to get live prices for all of them', () => {
  expect(SYMBOLS.length).toBeLessThanOrEqual(MAX_LIVE_STOCKS);
  expect(SYMBOLS.length).toBeLessThanOrEqual(MAX_SUBSCRIBED_SYMBOLS);
});
