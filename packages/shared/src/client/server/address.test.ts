import { expect, test } from 'vitest';
import { addressOf } from './address';

test('works with and without a slash at the end of the server address', () => {
  expect(addressOf('https://server.test', '/stocks')).toBe('https://server.test/stocks');
  expect(addressOf('https://server.test/', '/stocks')).toBe('https://server.test/stocks');
});
