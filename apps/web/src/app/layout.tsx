import { COLORS } from '@mini-trading/shared/client';
import type { Metadata, Viewport } from 'next';
import { Figtree, Newsreader } from 'next/font/google';
import type { CSSProperties } from 'react';
import { Providers } from '@/components/layout/providers';
import { SITE_URL } from '@/lib/constants';
import './globals.css';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });
const newsreader = Newsreader({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-newsreader',
});

const colorVariables = Object.fromEntries(
  Object.entries(COLORS).map(([name, value]) => [`--${name}`, value]),
) as CSSProperties;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Sarwa Trade', template: '%s · Sarwa Trade' },
  description: 'Live stock prices, charts and a watchlist',
  openGraph: { siteName: 'Sarwa Trade', type: 'website' },
};

export const viewport: Viewport = { themeColor: COLORS.card };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" style={colorVariables} className={`${figtree.variable} ${newsreader.variable}`}>
      <body className="bg-card font-sans text-ink tabular-nums antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
