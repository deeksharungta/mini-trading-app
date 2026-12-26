import { expect, test } from 'vitest';
import { buildServer } from '../server';
import { MAX_REQUESTS_PER_MINUTE } from './request-limit';

test('a visitor who asks too often has to wait, and nobody else does', async () => {
  const server = buildServer();
  const ask = (address: string, url = '/stocks') =>
    server.inject({ url, headers: { 'x-real-ip': address } });
  for (let count = 0; count < MAX_REQUESTS_PER_MINUTE; count++) {
    expect((await ask('203.0.113.1')).statusCode).toBe(200);
  }

  const refused = await ask('203.0.113.1');
  expect(refused.statusCode).toBe(429);
  expect(Number(refused.headers['retry-after'])).toBeGreaterThan(0);
  // Without this header, a browser hides the reason from the website.
  expect(refused.headers['access-control-allow-origin']).toBe('*');
  expect((await ask('203.0.113.2')).statusCode).toBe(200);
  expect((await ask('203.0.113.1', '/health')).statusCode).toBe(200);
});
