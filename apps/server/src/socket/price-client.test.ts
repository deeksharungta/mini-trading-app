import { EventEmitter } from 'node:events';
import type { WebSocket } from '@fastify/websocket';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { SimulatedSource } from '../prices/simulated-source';
import { PriceClient } from './price-client';

function connect() {
  const socket = Object.assign(new EventEmitter(), {
    send: vi.fn(),
    ping: vi.fn(),
    terminate: vi.fn(),
    bufferedAmount: 0,
  });
  const client = new PriceClient(socket as unknown as WebSocket, new SimulatedSource());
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
