import type { DetailsResponse, Metrics, NewsItem } from '@mini-trading/shared';
import { remember } from '../remember';

const NEWS_MAX_AGE_MS = 10 * 60_000;
const METRICS_MAX_AGE_MS = 24 * 60 * 60_000;

export interface DetailSources {
  getNews?: (symbol: string) => Promise<NewsItem[]>;
  getMetrics?: (symbol: string) => Promise<Metrics>;
  log?: (problem: string) => void;
}

export type LoadDetails = (symbol: string) => Promise<DetailsResponse>;

// News and metrics come from different places, so one can fail and the other still shows.
export function detailsFrom({ getNews, getMetrics, log }: DetailSources = {}): LoadDetails {
  const loadNews = getNews && remember(getNews, NEWS_MAX_AGE_MS);
  const loadMetrics = getMetrics && remember(getMetrics, METRICS_MAX_AGE_MS);
  const report = (error: Error) => void log?.(error.message);
  return async (symbol) => {
    const [news, metrics] = await Promise.all([
      loadNews?.(symbol).catch(report),
      loadMetrics?.(symbol).catch(report),
    ]);
    return { symbol, news: news ?? [], metrics: metrics ?? undefined };
  };
}
