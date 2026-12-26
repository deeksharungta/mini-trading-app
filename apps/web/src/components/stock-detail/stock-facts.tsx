import type { DetailsResponse, Stock } from '@mini-trading/shared';
import { useStockFacts } from '@mini-trading/shared/client';
import { Suspense, use, type ReactNode } from 'react';
import { PercentChange } from '@/components/shared/price';
import { ReadMore } from '@/components/ui/read-more';
import { Skeleton } from '@/components/ui/skeleton';

interface StockFactsProps {
  stock: Stock;
  firstDetails?: Promise<DetailsResponse | undefined>;
}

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
  const { description, companyFacts, numbers, areNumbersLoading, bars } = useStockFacts(
    stock,
    details,
  );
  return (
    <div className="grid gap-8">
      {description && (
        <Section title="About">
          <ReadMore key={stock.symbol} text={description} />
          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {companyFacts.map(({ label, value }) => (
              <div key={label} className="flex gap-1">
                <dt className="text-muted">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}
      <Section title="Key numbers">
        <dl className="number-grid @2xl:grid-flow-col @2xl:grid-rows-2">
          {numbers.map(({ label, value }) => (
            <NumberItem key={label} label={label} isLoading={areNumbersLoading}>
              {value}
            </NumberItem>
          ))}
        </dl>
      </Section>
      <Section title="Performance">
        <dl className="number-grid">
          {bars.map(({ period, label, change, isPending }) => (
            <NumberItem key={period} label={label} isLoading={isPending}>
              {change && <PercentChange change={change} />}
            </NumberItem>
          ))}
        </dl>
      </Section>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="@container">
      <h2 className="mb-3 text-stat font-semibold">{title}</h2>
      {children}
    </section>
  );
}

interface NumberItemProps {
  label: string;
  isLoading: boolean;
  children?: ReactNode;
}

function NumberItem({ label, isLoading, children }: NumberItemProps) {
  return (
    <div>
      <dt className="text-label text-muted">{label}</dt>
      <dd className="mt-0.5 flex text-stat font-semibold">
        {!children && isLoading ? <Skeleton className="h-6 w-20 rounded" /> : (children ?? '–')}
      </dd>
    </div>
  );
}
