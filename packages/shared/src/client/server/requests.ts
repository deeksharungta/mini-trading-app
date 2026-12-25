import type { ZodType } from 'zod';
import { detailsResponseSchema } from '../../details';
import { historiesResponseSchema, historyResponseSchema, type Period } from '../../history';
import { stocksResponseSchema, type PriceSourceName } from '../../stocks';

const TIMEOUT_MS = 10_000;

// An address copied from a hosting site can end in a slash.
export const addressOf = (serverUrl: string, path: string) => serverUrl.replace(/\/$/, '') + path;

export const stocksUrl = (serverUrl: string) => addressOf(serverUrl, '/stocks');

export const historyUrl = (serverUrl: string, symbol: string, period: Period) =>
  addressOf(serverUrl, `/stocks/${symbol}/history?period=${period}`);

export const historiesUrl = (serverUrl: string, period: Period) =>
  addressOf(serverUrl, `/stocks/history?period=${period}`);

export const fetchStocks = (serverUrl: string, timeoutMs?: number) =>
  get(stocksUrl(serverUrl), stocksResponseSchema, timeoutMs);

export const fetchHistory = (
  serverUrl: string,
  source: PriceSourceName,
  symbol: string,
  period: Period,
) => getFrom(source, historyUrl(serverUrl, symbol, period), historyResponseSchema);

export const fetchHistories = (serverUrl: string, source: PriceSourceName, period: Period) =>
  getFrom(source, historiesUrl(serverUrl, period), historiesResponseSchema);

export const fetchDetails = (serverUrl: string, symbol: string, timeoutMs?: number) =>
  get(addressOf(serverUrl, `/stocks/${symbol}/details`), detailsResponseSchema, timeoutMs);

// The server can switch between real and simulated just before the app hears about it.
async function getFrom<T extends { source: PriceSourceName }>(
  source: PriceSourceName,
  url: string,
  schema: ZodType<T>,
) {
  const answer = await get(url, schema);
  if (answer.source !== source) throw new Error(`Expected ${source} prices from ${url}`);
  return answer;
}

async function get<T>(url: string, schema: ZodType<T>, timeoutMs = TIMEOUT_MS): Promise<T> {
  const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok) throw new Error(`${response.status} from ${url}`);
  return schema.parse(await response.json());
}
