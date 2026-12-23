import type { NextConfig } from 'next';

// Without the address, the live website would look for the server on the visitor's own computer.
if (process.env.VERCEL && !process.env.NEXT_PUBLIC_SERVER_URL) {
  throw new Error('Set NEXT_PUBLIC_SERVER_URL to the address of the server');
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
