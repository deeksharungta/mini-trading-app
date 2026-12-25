import { fetchDetails, fetchStocks } from '@mini-trading/shared/client';
import { connection } from 'next/server';
import { cache } from 'react';
import { SERVER_URL } from './constants';

// The browser asks for anything that is missing, so a slow server shouldn't hold up the page.
const LONGEST_WAIT_MS = 1500;

// Asked for on every visit, so nobody is sent an old price. One visit asks once.
export const getFirstStocks = cache(async () => {
  await connection();
  return fetchStocks(SERVER_URL, LONGEST_WAIT_MS).catch(() => undefined);
});

export const getFirstDetails = async (symbol: string) => {
  await connection();
  return fetchDetails(SERVER_URL, symbol, LONGEST_WAIT_MS).catch(() => undefined);
};
