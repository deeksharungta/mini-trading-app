import type { NextConfig } from 'next';
import { POSTHOG_PATH } from './src/lib/constants';

// Without the address, the live website would look for the server on the visitor's own computer.
if (process.env.VERCEL && !process.env.NEXT_PUBLIC_SERVER_URL) {
  throw new Error('Set NEXT_PUBLIC_SERVER_URL to the address of the server');
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // PostHog's addresses end with a slash, which Next.js would redirect.
  skipTrailingSlashRedirect: true,
  rewrites: async () => [
    { source: `${POSTHOG_PATH}/:path*`, destination: 'https://eu.i.posthog.com/:path*' },
  ],
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
