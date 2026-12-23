import { QueryClient, queryOptions, skipToken } from '@tanstack/react-query';
import type { Period } from '../../history';
import type { PriceSourceName } from '../../stocks';
import { fetchHistory } from './requests';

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
