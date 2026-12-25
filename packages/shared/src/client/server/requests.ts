import type { ZodType } from 'zod';
import { detailsResponseSchema } from '../../details';
import { historyResponseSchema, type HistoryResponse, type Period } from '../../history';
import { stocksResponseSchema, type PriceSourceName } from '../../stocks';
import { addressOf } from './address';

const TIMEOUT_MS = 10_000;

export const stocksUrl = (serverUrl: string) => addressOf(serverUrl, '/stocks');

export const historyUrl = (serverUrl: string, symbol: string, period: Period) =>
  addressOf(serverUrl, `/stocks/${symbol}/history?period=${period}`);

export const fetchStocks = (serverUrl: string, timeoutMs?: number) =>
  get(stocksUrl(serverUrl), stocksResponseSchema, timeoutMs);

export async function fetchHistory(
  serverUrl: string,
  source: PriceSourceName,
  symbol: string,
  period: Period,
): Promise<HistoryResponse> {
  const url = historyUrl(serverUrl, symbol, period);
  const history = await get(url, historyResponseSchema);
  // The server can switch just before the app hears about it.
  if (history.source !== source) throw new Error(`Expected ${source} prices from ${url}`);
  return history;
}

export const fetchDetails = (serverUrl: string, symbol: string, timeoutMs?: number) =>
  get(addressOf(serverUrl, `/stocks/${symbol}/details`), detailsResponseSchema, timeoutMs);

async function get<T>(url: string, schema: ZodType<T>, timeoutMs = TIMEOUT_MS): Promise<T> {
  const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok) throw new Error(`${response.status} from ${url}`);
  return schema.parse(await response.json());
}
