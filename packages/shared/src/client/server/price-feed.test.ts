import { focusManager, QueryClient } from '@tanstack/react-query';
import { afterEach, beforeEach, expect, onTestFinished, test, vi } from 'vitest';
import { createStore } from '../store/store';
import { FakeSocket, prices } from './fake-socket.fixture';
import { startPriceFeed } from './price-feed';

const pricesAt = (price: number) => ({ ...prices, quotes: [{ ...prices.quotes[0], price }] });

function start() {
  const store = createStore();
  const queryClient = new QueryClient();
  const reload = vi.spyOn(queryClient, 'invalidateQueries');
  const stop = startPriceFeed({
    serverUrl: 'http://server.test',
    symbols: ['AAPL'],
    store,
    queryClient,
  });
  onTestFinished(stop);
  return { reload, stop, queryClient, state: () => store.getState().prices };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('WebSocket', FakeSocket);
  FakeSocket.all = [];
  focusManager.setFocused(true);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

test('puts live prices in the store', () => {
  const { state, reload } = start();
  FakeSocket.latest.open();
  expect(state().connection).toBe('connecting');
  FakeSocket.latest.receive(pricesAt(101));
  expect(state()).toMatchObject({ connection: 'connected', source: 'simulated' });
  expect(state().quotes.AAPL!.price).toBe(101);
  expect(reload).not.toHaveBeenCalled();
});

test('keeps the last prices while reconnecting, then reloads the charts once', () => {
  const { state, reload } = start();
  FakeSocket.latest.open();
  FakeSocket.latest.receive(pricesAt(101));
  FakeSocket.latest.drop();
  expect(state().connection).toBe('reconnecting');
  expect(state().quotes.AAPL!.price).toBe(101);

  vi.advanceTimersByTime(1000);
  FakeSocket.latest.receive(pricesAt(102));
  FakeSocket.latest.receive(pricesAt(103));
  expect(state().connection).toBe('connected');
  expect(reload).toHaveBeenCalledExactlyOnceWith({ queryKey: ['history'] }, expect.anything());
});

test('disconnects in the background and catches up on return', () => {
  const { state } = start();
  FakeSocket.latest.open();
  FakeSocket.latest.receive(pricesAt(101));
  focusManager.setFocused(false);
  expect(FakeSocket.latest.isClosed).toBe(true);
  vi.advanceTimersByTime(120_000);
  expect(FakeSocket.all).toHaveLength(1);

  focusManager.setFocused(true);
  expect(FakeSocket.all).toHaveLength(2);
  expect(state().connection).toBe('reconnecting');
  FakeSocket.latest.receive(pricesAt(105));
  expect(state()).toMatchObject({ connection: 'connected', quotes: { AAPL: { price: 105 } } });
});

test('a switch between real and simulated prices reloads the list once', () => {
  const { state, queryClient, reload } = start();
  queryClient.setQueryData(['stocks'], { source: 'simulated', stocks: [] });
  FakeSocket.latest.open();
  FakeSocket.latest.receive(prices);
  expect(reload).not.toHaveBeenCalled();
  FakeSocket.latest.receive({ ...prices, source: 'live' });
  FakeSocket.latest.receive({ ...prices, source: 'live' });
  expect(state().source).toBe('live');
  expect(reload).toHaveBeenCalledExactlyOnceWith({ queryKey: ['stocks'] });
});

test('stops when the app closes', () => {
  const { stop } = start();
  FakeSocket.latest.open();
  stop();
  focusManager.setFocused(false);
  focusManager.setFocused(true);
  expect(FakeSocket.all).toHaveLength(1);
  expect(FakeSocket.latest.isClosed).toBe(true);
});
