import { COMPANIES } from '@mini-trading/shared';
import { historyUrl } from '@mini-trading/shared/client';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { preload } from 'react-dom';
import { DetailSkeleton } from '@/components/stock-detail/skeletons';
import { StockFromAddress } from '@/components/stock-detail/stock-detail';
import { getFirstDetails, getFirstStocks } from '@/lib/first-data';
import { SERVER_URL, stockPath } from '@/lib/constants';

type StockPageProps = PageProps<'/stock/[symbol]'>;

const symbolFrom = async ({ params }: StockPageProps) => (await params).symbol.toUpperCase();

export async function generateMetadata(props: StockPageProps): Promise<Metadata> {
  const symbol = await symbolFrom(props);
  const description = COMPANIES[symbol]?.description;
  if (!description) return { title: 'Stock not found', robots: { index: false } };
  const stocks = (await getFirstStocks())?.stocks;
  const name = stocks?.find((stock) => stock.symbol === symbol)?.name;
  return {
    title: name ? `${name} (${symbol}) price and chart` : symbol,
    description,
    alternates: { canonical: stockPath(symbol) },
  };
}

async function loadFirst(props: StockPageProps) {
  const symbol = await symbolFrom(props);
  if (!COMPANIES[symbol]) return undefined;
  preload(historyUrl(SERVER_URL, symbol, '1D'), { as: 'fetch', crossOrigin: 'anonymous' });
  return getFirstDetails(symbol);
}

export default function StockPage(props: StockPageProps) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      {/* Not awaited, so the price and chart don't wait for the company numbers. */}
      <StockFromAddress firstDetails={loadFirst(props)} />
    </Suspense>
  );
}
