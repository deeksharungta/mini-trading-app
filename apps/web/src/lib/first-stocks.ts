import { fetchStocks } from '@mini-trading/shared/client';
import { connection } from 'next/server';
import { cache } from 'react';
import { SERVER_URL } from './server-url';

// The browser asks for the stocks too, so a slow server shouldn't hold up the page.
const LONGEST_WAIT_MS = 1500;

// Asked for on every visit, so nobody is sent an old price. One visit asks once.
export const getFirstStocks = cache(async () => {
  await connection();
  return fetchStocks(SERVER_URL, LONGEST_WAIT_MS).catch(() => undefined);
});
