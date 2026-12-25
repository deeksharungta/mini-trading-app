import { QueryClient, queryOptions, skipToken } from '@tanstack/react-query';
import type { Period } from '../../history';
import type { PriceSourceName } from '../../stocks';
import { fetchHistories, fetchHistory } from './requests';

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        // Without this, a request made while offline waits silently instead of showing an error.
        networkMode: 'always',
        // The line above turns this off.
        refetchOnReconnect: true,
        staleTime: 60_000,
        retry: 1,
      },
    },
  });

// The source is part of the key, so a chart never mixes real and simulated prices.
export const historyQuery = (
  serverUrl: string,
  source: PriceSourceName | undefined,
  symbol: string,
  period: Period,
) =>
  queryOptions({
    queryKey: ['history', source, symbol, period],
    queryFn: source ? () => fetchHistory(serverUrl, source, symbol, period) : skipToken,
    select: (response) => response.points,
  });

// One request for every stock. Each one is also saved for its own chart, which then opens at once.
export const historiesQuery = (
  serverUrl: string,
  source: PriceSourceName | undefined,
  period: Period,
) =>
  queryOptions({
    queryKey: ['history', source, period],
    queryFn: source
      ? async ({ client }) => {
          const { histories } = await fetchHistories(serverUrl, source, period);
          for (const [symbol, points] of Object.entries(histories)) {
            const { queryKey } = historyQuery(serverUrl, source, symbol, period);
            client.setQueryData(queryKey, { source, symbol, period, points });
          }
          return histories;
        }
      : skipToken,
  });
