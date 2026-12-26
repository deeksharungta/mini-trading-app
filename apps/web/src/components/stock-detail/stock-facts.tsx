import type { DetailsResponse, Stock } from '@mini-trading/shared';
import { useStockFacts } from '@mini-trading/shared/client';
import { Suspense, use, type ReactNode } from 'react';
import { PercentChange } from '@/components/shared/price';
import { Skeleton } from '@/components/ui/skeleton';
import { DIRECTION_COLORS } from '@/lib/constants';

// Bigger moves get a stronger colour, kept pale so the text on it stays readable.
const tint = (share: number) => `color-mix(in srgb, currentColor ${4 + share * 8}%, transparent)`;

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
          <p className="text-muted">{description}</p>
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
        <dl className="grid grid-cols-2 gap-4 @2xl:grid-flow-col @2xl:grid-cols-5 @2xl:grid-rows-2 @max-tight:grid-cols-1">
          {numbers.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-label text-muted">{label}</dt>
              <Value isLoading={areNumbersLoading}>{value}</Value>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Performance">
        <dl className="grid grid-cols-2 gap-2 @2xl:grid-cols-5 @max-tight:grid-cols-1">
          {bars.map(({ period, label, change, share, isPending }) => (
            <div
              key={period}
              style={{ backgroundColor: tint(share) }}
              className={`rounded-xl px-4 py-3 first:col-span-full @2xl:first:col-span-1 ${DIRECTION_COLORS[change?.direction ?? 'flat']}`}
            >
              <dt className="text-label text-ink">{label}</dt>
              <Value isLoading={isPending}>{change && <PercentChange change={change} />}</Value>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="@container">
      <h2 className="mb-3 text-stat font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Value({ isLoading, children }: { isLoading: boolean; children?: ReactNode }) {
  return (
    <dd className="mt-0.5 flex text-stat font-semibold">
      {!children && isLoading ? <Skeleton className="h-6 w-20 rounded" /> : (children ?? '–')}
    </dd>
  );
}
