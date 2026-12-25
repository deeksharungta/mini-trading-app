import type { Metrics } from '@mini-trading/shared';
import { z } from 'zod';

const METRICS_URL = 'https://finnhub.io/api/v1/stock/metric';
const TIMEOUT_MS = 5_000;
const MILLION = 1_000_000;

// Finnhub sends null, or nothing, when a number doesn't exist, such as the dividend of Amazon.
const number = z.number().nullish();
const answerSchema = z.object({
  metric: z.object({
    marketCapitalization: number,
    peTTM: number,
    epsTTM: number,
    currentDividendYieldTTM: number,
    beta: number,
  }),
});

export const finnhubMetrics =
  (key: string) =>
  async (symbol: string): Promise<Metrics> => {
    const query = new URLSearchParams({ symbol, metric: 'all' });
    const response = await fetch(`${METRICS_URL}?${query}`, {
      headers: { 'X-Finnhub-Token': key },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`Finnhub answered with ${response.status}`);
    const { metric } = answerSchema.parse(await response.json());
    const marketCap = metric.marketCapitalization;
    return {
      marketCap: marketCap ? marketCap * MILLION : undefined,
      peRatio: metric.peTTM ?? undefined,
      earningsPerShare: metric.epsTTM ?? undefined,
      dividendYield: metric.currentDividendYieldTTM ?? undefined,
      beta: metric.beta ?? undefined,
    };
  };
