import type { ZodType } from 'zod';
import { historyResponseSchema, type HistoryResponse, type Period } from '../../history';
import { stocksResponseSchema, type PriceSourceName } from '../../stocks';
import { addressOf } from './address';

const TIMEOUT_MS = 10_000;

export const fetchStocks = (serverUrl: string) =>
  get(addressOf(serverUrl, '/stocks'), stocksResponseSchema);

export async function fetchHistory(
  serverUrl: string,
  source: PriceSourceName,
  symbol: string,
  period: Period,
): Promise<HistoryResponse> {
  const url = addressOf(serverUrl, `/stocks/${symbol}/history?period=${period}`);
  const history = await get(url, historyResponseSchema);
  // The server can switch just before the app hears about it.
  if (history.source !== source) throw new Error(`Expected ${source} prices from ${url}`);
  return history;
}

async function get<T>(url: string, schema: ZodType<T>): Promise<T> {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`${response.status} from ${url}`);
  return schema.parse(await response.json());
}
