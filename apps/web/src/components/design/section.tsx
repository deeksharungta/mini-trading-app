import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  text: ReactNode;
  children: ReactNode;
}

export function Section({ id, title, text, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-12 pt-16">
      <h2 id={`${id}-title`} className="font-heading text-3xl font-bold text-brand">
        {title}
      </h2>
      <p className="max-w-prose pt-1.5 pb-6 text-muted">{text}</p>
      <div className="grid gap-10">{children}</div>
    </section>
  );
}

const TAG = 'rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap';

export function InTheApp() {
  return <span className={`${TAG} bg-gain/10 text-brand`}>In the app</span>;
}

export function Dropped() {
  return <span className={`${TAG} bg-loss/10 text-loss`}>Dropped</span>;
}
