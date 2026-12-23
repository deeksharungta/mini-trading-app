import { expect, test } from 'vitest';
import { priceStatus } from './price-status';

test('says where the prices come from', () => {
  expect(priceStatus('live', 'connected', false).label).toBe('Live from IEX');
  expect(priceStatus('simulated', 'connected', false).label).toBe('Simulated prices');
});

test('is connecting until the source is known', () => {
  expect(priceStatus(undefined, 'connecting', false).label).toBe('Connecting');
});

test('says so when nothing could be loaded', () => {
  expect(priceStatus(undefined, 'connecting', true).label).toBe('Not connected');
});

test('never calls prices live without a connection', () => {
  expect(priceStatus('live', 'connecting', false).label).toBe('Connecting');
  expect(priceStatus('live', 'reconnecting', false).label).toBe('Reconnecting');
});

test('simulated prices keep their label while the connection is down', () => {
  expect(priceStatus('simulated', 'reconnecting', false).label).toBe('Simulated, reconnecting');
});
