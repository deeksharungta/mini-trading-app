import { SYMBOLS } from '@mini-trading/shared';
import type { MetadataRoute } from 'next';
import { SITE_URL, stockPath } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...SYMBOLS.map(stockPath)];
  return paths.map((path) => ({ url: SITE_URL + path }));
}
