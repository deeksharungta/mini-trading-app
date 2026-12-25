import { DESCRIPTIONS } from '@mini-trading/shared';
import { historyUrl } from '@mini-trading/shared/client';
import type { Metadata } from 'next';
import { preload } from 'react-dom';
import { StockDetail } from '@/components/stock-detail/stock-detail';
import { getFirstStocks } from '@/lib/first-stocks';
import { stockPath } from '@/lib/routes';
import { SERVER_URL } from '@/lib/server-url';

type StockPageProps = PageProps<'/stock/[symbol]'>;

const symbolFrom = async ({ params }: StockPageProps) => (await params).symbol.toUpperCase();

export async function generateMetadata(props: StockPageProps): Promise<Metadata> {
  const symbol = await symbolFrom(props);
  const description = DESCRIPTIONS[symbol];
  if (!description) return { title: 'Stock not found', robots: { index: false } };
  const stocks = (await getFirstStocks())?.stocks;
  const name = stocks?.find((stock) => stock.symbol === symbol)?.name;
  return {
    title: name ? `${name} (${symbol}) price and chart` : symbol,
    description,
    alternates: { canonical: stockPath(symbol) },
  };
}

export default async function StockPage(props: StockPageProps) {
  const symbol = await symbolFrom(props);
  if (DESCRIPTIONS[symbol]) {
    preload(historyUrl(SERVER_URL, symbol, '1D'), { as: 'fetch', crossOrigin: 'anonymous' });
  }
  return <StockDetail symbol={symbol} />;
}
