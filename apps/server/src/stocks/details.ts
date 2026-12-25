import type { DetailsResponse, Metrics, NewsItem, Volume } from '@mini-trading/shared';
import { remember } from '../remember';

const NEWS_MAX_AGE_MS = 30 * 60_000;
const VOLUME_MAX_AGE_MS = 10 * 60_000;
const DAY_MS = 24 * 60 * 60_000;

export interface DetailSources {
  getNews?: (symbol: string) => Promise<NewsItem[]>;
  getVolume?: (symbol: string) => Promise<Volume>;
  getBeta?: (symbol: string) => Promise<number | undefined>;
  getMetrics?: (symbol: string) => Promise<Metrics>;
  log?: (problem: string) => void;
}

export type LoadDetails = (symbol: string) => Promise<DetailsResponse>;

// Each part is asked for separately, so one can fail and the others still show.
export function detailsFrom(sources: DetailSources = {}): LoadDetails {
  const { getNews, getVolume, getBeta, getMetrics, log } = sources;
  const loadNews = getNews && remember(getNews, NEWS_MAX_AGE_MS);
  const loadVolume = getVolume && remember(getVolume, VOLUME_MAX_AGE_MS);
  const loadBeta = getBeta && remember(getBeta, DAY_MS);
  const loadMetrics = getMetrics && remember(getMetrics, DAY_MS);
  const report = (error: Error) => void log?.(error.message);
  return async (symbol) => {
    const [news, volume, beta, metrics] = await Promise.all([
      loadNews?.(symbol).catch(report),
      loadVolume?.(symbol).catch(report),
      loadBeta?.(symbol).catch(report),
      loadMetrics?.(symbol).catch(report),
    ]);
    return {
      symbol,
      news: news ?? [],
      volume: volume ?? undefined,
      beta: beta ?? undefined,
      metrics: metrics ?? undefined,
    };
  };
}
