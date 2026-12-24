import type { Metadata } from 'next';
import { StockDetail } from '@/components/stock-detail/stock-detail';

type StockPageProps = PageProps<'/stock/[symbol]'>;

const symbolFrom = async ({ params }: StockPageProps) => (await params).symbol.toUpperCase();

export async function generateMetadata(props: StockPageProps): Promise<Metadata> {
  return { title: await symbolFrom(props) };
}

export default async function StockPage(props: StockPageProps) {
  return <StockDetail symbol={await symbolFrom(props)} />;
}
