import type { Stock } from '@mini-trading/shared';
import { useStockFacts } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';
import { KeyNumbers } from './key-numbers';
import { Performance } from './performance';

export function StockFacts({ stock }: { stock: Stock }) {
  const { description, numbers, isYearLoading, bars } = useStockFacts(stock);
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-14">
      {description && (
        <Section title="About" className="lg:col-span-2">
          <p className="max-w-prose text-muted">{description}</p>
        </Section>
      )}
      <Section title="Key numbers">
        <KeyNumbers numbers={numbers} isYearLoading={isYearLoading} />
      </Section>
      <Section title="Performance">
        <Performance bars={bars} />
      </Section>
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
