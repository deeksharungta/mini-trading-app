import { EventEmitter } from 'node:events';
import type { WebSocket } from '@fastify/websocket';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import type { PriceSource } from '../prices/price-source';
import { SimulatedSource } from '../prices/simulated-source';
import { PriceClient } from './price-client';

function connect(prices: PriceSource = new SimulatedSource()) {
  const socket = Object.assign(new EventEmitter(), {
    send: vi.fn(),
    ping: vi.fn(),
    terminate: vi.fn(),
    bufferedAmount: 0,
  });
  const client = new PriceClient(socket as unknown as WebSocket, prices);
  const subscribe = () => socket.emit('message', '{"type":"subscribe","symbols":["AAPL","MSFT"]}');
  return { client, socket, subscribe };
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

test('sends no more prices until the last ones have arrived', () => {
  const { client, socket, subscribe } = connect();
  subscribe();
  vi.advanceTimersByTime(60_000);
  client.sendChanges();
  expect(socket.send).toHaveBeenCalledOnce();

  socket.emit('pong');
  client.sendChanges();
  expect(socket.send).toHaveBeenCalledTimes(2);
});

test('sends no more prices to a connection that only pretends to read them', () => {
  const { client, socket, subscribe } = connect();
  subscribe();
  vi.advanceTimersByTime(60_000);
  socket.bufferedAmount = 1;
  socket.emit('pong');
  client.sendChanges();
  expect(socket.send).toHaveBeenCalledOnce();
});

test('counts only the messages of the last ten seconds', () => {
  const { socket, subscribe } = connect();
  for (let count = 0; count < 20; count++) subscribe();
  vi.advanceTimersByTime(10_000);
  for (let count = 0; count < 20; count++) subscribe();
  expect(socket.terminate).not.toHaveBeenCalled();
  subscribe();
  expect(socket.terminate).toHaveBeenCalledOnce();
});

test('sends the same prices again after 15 quiet seconds', () => {
  const closedAt = Date.now();
  const { client, socket, subscribe } = connect(new SimulatedSource(() => closedAt));
  subscribe();
  socket.emit('pong');
  vi.advanceTimersByTime(14_999);
  client.sendChanges();
  expect(socket.send).toHaveBeenCalledOnce();
  vi.advanceTimersByTime(1);
  client.sendChanges();
  expect(socket.send).toHaveBeenCalledTimes(2);
  expect(socket.send.mock.calls[1]).toEqual(socket.send.mock.calls[0]);
});
