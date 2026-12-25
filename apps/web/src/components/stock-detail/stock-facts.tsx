import type { DetailsResponse, Stock } from '@mini-trading/shared';
import {
  useStockFacts,
  type Change,
  type Fact,
  type StockFacts as StockFactsData,
} from '@mini-trading/shared/client';
import { Suspense, use, type ReactNode } from 'react';
import { PercentChange } from '@/components/shared/price';
import { Skeleton } from '@/components/ui/skeleton';
import { DIRECTION_COLORS } from '@/lib/constants';
import { StockNews } from './stock-news';

interface StockFactsProps {
  stock: Stock;
  firstDetails?: Promise<DetailsResponse | undefined>;
}

// Until the news and company numbers arrive, everything else is already there.
export function StockFacts({ stock, firstDetails }: StockFactsProps) {
  if (!firstDetails) return <Facts stock={stock} />;
  return (
    <Suspense fallback={<Facts stock={stock} />}>
      <FactsWithDetails stock={stock} firstDetails={firstDetails} />
    </Suspense>
  );
}

const FactsWithDetails = ({ stock, firstDetails }: Required<StockFactsProps>) => (
  <Facts stock={stock} details={use(firstDetails)} />
);

function Facts({ stock, details }: { stock: Stock; details?: DetailsResponse }) {
  const { description, companyFacts, numbers, areNumbersLoading, bars, news } = useStockFacts(
    stock,
    details,
  );
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-14">
      {description && (
        <Section title="About" className="lg:col-span-2">
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-x-14">
            <p className="max-w-prose text-muted">{description}</p>
            <FactGrid facts={companyFacts} />
          </div>
        </Section>
      )}
      <Section title="Key numbers">
        <FactGrid facts={numbers} isLoading={areNumbersLoading} />
      </Section>
      <Section title="Performance">
        <Performance bars={bars} />
      </Section>
      {news.length > 0 && (
        <Section title="News" className="lg:col-span-2">
          <StockNews symbol={stock.symbol} news={news} />
        </Section>
      )}
    </div>
  );
}

interface SectionProps {
  title: string;
  className?: string;
  children: ReactNode;
}

function Section({ title, className = '', children }: SectionProps) {
  return (
    <section className={`@container ${className}`}>
      <h2 className="mb-3 text-stat font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function FactGrid({ facts, isLoading }: { facts: Fact[]; isLoading?: boolean }) {
  return (
    <dl className="grid grid-cols-2 content-start gap-4 @max-tight:grid-cols-1">
      {facts.map(({ label, value, isWord }) => (
        <div key={label} className="min-w-0">
          <dt className="text-label text-muted">{label}</dt>
          {/* A word looks heavier than digits of the same weight, so it is thinner. */}
          <dd className={`mt-0.5 text-stat ${isWord ? 'truncate font-medium' : 'font-semibold'}`}>
            {!value && isLoading ? <Skeleton className="h-6 w-20 rounded" /> : (value ?? '–')}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Performance({ bars }: Pick<StockFactsData, 'bars'>) {
  return (
    <ul className="grid grid-cols-performance gap-x-3 gap-y-4 @max-tight:grid-cols-performance-tight">
      {bars.map(({ period, label, change, share, isPending }) => (
        <li key={period} className="col-span-full grid grid-cols-subgrid items-center text-sm">
          <span className="text-muted">{label}</span>
          <span className="relative h-2 rounded-full bg-line @max-tight:hidden">
            {change && <Bar change={change} share={share} />}
            <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-card" />
          </span>
          <span className="flex justify-end font-medium">
            {change && <PercentChange change={change} />}
            {!change && (isPending ? <Skeleton className="h-4 w-14 rounded" /> : '–')}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Rises go right from the middle and falls go left.
function Bar({ change, share }: { change: Change; share: number }) {
  const side = change.direction === 'down' ? 'right-1/2' : 'left-1/2';
  return (
    <span
      style={{ width: `${share * 50}%` }}
      className={`absolute inset-y-0 min-w-1 rounded-full bg-current ${side} ${DIRECTION_COLORS[change.direction]}`}
    />
  );
}
