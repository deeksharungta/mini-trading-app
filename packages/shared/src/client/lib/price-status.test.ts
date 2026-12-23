import { expect, test } from 'vitest';
import { priceStatus } from './price-status';

test('says where the prices come from', () => {
  expect(priceStatus('live', 'connected').label).toBe('Live from IEX');
  expect(priceStatus('simulated', 'connected').label).toBe('Simulated prices');
});

test('is connecting until the source is known', () => {
  expect(priceStatus(undefined, 'connecting').status).toBe('connecting');
});

test('never calls prices live while the connection is down', () => {
  expect(priceStatus('live', 'reconnecting')).toEqual({
    status: 'reconnecting',
    label: 'Reconnecting',
  });
});

test('simulated prices keep their label while the connection is down', () => {
  expect(priceStatus('simulated', 'reconnecting').label).toBe('Simulated, reconnecting');
});
