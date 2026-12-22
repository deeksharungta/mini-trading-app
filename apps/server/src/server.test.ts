import { expect, test } from 'vitest';
import { buildServer } from './server';

test('GET /health reports that the server is up', async () => {
  const response = await buildServer().inject('/health');

  expect(response.statusCode).toBe(200);
  expect(response.json()).toEqual({ status: 'ok' });
});
