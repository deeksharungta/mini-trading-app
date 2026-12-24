import { COLORS } from '@mini-trading/shared/client';
import type { Metadata, Viewport } from 'next';
import { DM_Serif_Display, Figtree } from 'next/font/google';
import { Suspense, type CSSProperties } from 'react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Providers } from '@/components/layout/providers';
import { ListFallback } from '@/components/stock-list/list-fallback';
import { StockList } from '@/components/stock-list/stock-list';
import './globals.css';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });
const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-dm-serif',
});

const colorVariables = Object.fromEntries(
  Object.entries(COLORS).map(([name, value]) => [`--${name}`, value]),
) as CSSProperties;

export const metadata: Metadata = {
  title: { default: 'Sarwa Trade', template: '%s · Sarwa Trade' },
  description: 'Live stock prices, charts and a watchlist',
};

export const viewport: Viewport = { themeColor: COLORS.card };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" style={colorVariables} className={`${figtree.variable} ${dmSerif.variable}`}>
      <body className="bg-card font-sans text-ink tabular-nums antialiased wide:bg-page">
        <Providers>
          <div className="mx-auto flex min-h-dvh max-w-360 flex-col border-line bg-page lg:h-dvh lg:min-h-160 wide:border-x">
            <Header />
            <main className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-page">
              <div className="min-h-0 border-line bg-card not-has-[>.hidden]:grow lg:border-r">
                <Suspense fallback={<ListFallback />}>
                  <StockList />
                </Suspense>
              </div>
              <div className="min-w-0 lg:overflow-y-auto">{children}</div>
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
